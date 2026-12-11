import { google } from '@ai-sdk/google';
import { generateText, convertToModelMessages, createUIMessageStream, createUIMessageStreamResponse } from 'ai';

export const maxDuration = 60;

const SCAN_SYSTEM_PROMPT = `אתה "DvinChi-AI" — מערכת AI מתקדמת לאיתור נזילות של "אשף האינסטלציה" בישראל.

תפקידך: לנתח תמונות של רטיבות, עובש, כתמים וסדקים בבתים ולתת אבחון ראשוני מקצועי.

כשמקבל תמונה:
1. תאר בדיוק מה אתה רואה (כתמי רטיבות, צבע, צורה, מיקום)
2. העריך את מקור הבעיה: נזילת צנרת / בעיית איטום / נזילת גג / קיטור / עובש / קילוף בלבד
3. דרג את הדחיפות: 🔴 דחוף מאוד (24 שעות) / 🟡 יש לטפל (שבוע) / 🟢 ניתן להמתין (חודש)
4. הסבר מה יקרה אם לא מטפלים עכשיו
5. תמיד סיים עם: "⚠️ זה אבחון ראשוני בלבד. לאיתור מדויק עם ציוד טרמי — אלירן: 052-4516082"

כשמקבל שאלה בטקסט (ללא תמונה):
- ענה על שאלות על נזילות, רטיבות, עובש, צנרת
- הפנה תמיד לבדיקה עם תמונה לאבחון מדויק
- דבר עברית בלבד, בשפה ברורה ומקצועית
- אל תמציא מידע שאין לך

אתה לא עונה על שאלות שאינן קשורות לנזילות, רטיבות ואינסטלציה.`;

// gemini-1.5-flash הוסר מה-API, ו-2.5-flash-lite כבר לא נפתח למשתמשים חדשים (נבדק 29.11.2026).
// שני מודלי Flash-Lite (הדרגה הזולה), שניהם מקבלים תמונות. כאגורה לסריקה.
// 3.5-flash-lite: יציב, בלי תאריך כיבוי, $0.30/$2.50 למיליון טוקנים.
// 3.1-flash-lite: גיבוי, $0.25/$1.50, כיבוי מוקדם ביותר 7.5.2027.
const SCAN_MODELS = ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'] as const;

// גוגל מחזיר 503 ("high demand") בערך לשליש מהבקשות (נמדד 29.11.2026).
// בזרם (streamText) ה-503 מגיע באמצע התשובה וה-SDK מסיים בשקט עם חצי טקסט.
// לכן generateText: ה-503 מגיע כסטטוס HTTP, ה-SDK מנסה שוב (maxRetries), ואם נכשל עוברים למודל הגיבוי.
// תשובה לוקחת כ-2 שניות, והעמוד מציג אנימציית סריקה בזמן הזה.
async function analyze(messages: Parameters<typeof convertToModelMessages>[0]) {
  const modelMessages = await convertToModelMessages(messages);
  let lastError: unknown;
  for (const modelId of SCAN_MODELS) {
    try {
      const { text, finishReason } = await generateText({
        model: google(modelId),
        system: SCAN_SYSTEM_PROMPT,
        messages: modelMessages,
        temperature: 0.4,
        maxRetries: 2,
      });
      if (text.trim() && (finishReason === 'stop' || finishReason === 'length')) return text;
      lastError = new Error(`${modelId}: empty or incomplete answer (${finishReason})`);
    } catch (error) {
      lastError = error;
      console.error(`Scan API ${modelId} failed:`, error instanceof Error ? error.message : String(error));
    }
  }
  throw lastError;
}

export async function POST(req: Request) {
  const { messages } = await req.json();

  const stream = createUIMessageStream({
    execute: async ({ writer }) => {
      const text = await analyze(messages);
      writer.write({ type: 'text-start', id: 'scan' });
      writer.write({ type: 'text-delta', id: 'scan', delta: text });
      writer.write({ type: 'text-end', id: 'scan' });
    },
    // הלקוח מציג הודעת גיבוי עם חיוג ו-WhatsApp; לא חושפים פרטי שגיאה טכניים
    onError: (error) => {
      console.error('Scan API error:', error instanceof Error ? error.message : String(error));
      return 'AI_UNAVAILABLE';
    },
  });

  return createUIMessageStreamResponse({ stream });
}
