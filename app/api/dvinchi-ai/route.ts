import { google } from '@ai-sdk/google';
import { streamText, convertToModelMessages } from 'ai';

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

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { messages } = body;

    const result = streamText({
      model: google('gemini-1.5-flash'),
      system: SCAN_SYSTEM_PROMPT,
      messages: await convertToModelMessages(messages),
      temperature: 0.4,
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error('Scan API error:', msg);
    return new Response(
      JSON.stringify({ error: 'שגיאה בניתוח. נסה שוב.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
