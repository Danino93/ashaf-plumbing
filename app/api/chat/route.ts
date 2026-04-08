import { google } from '@ai-sdk/google';
import { streamText } from 'ai';
import { priceList, terms } from '../../lib/chatbot-data';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  // Create a minimal version of the price list to save context window and tokens
  const minimalPriceList = priceList.map(item => ({
    name: item.name,
    desc: item.description,
    price: item.price,
    time: item.estimatedTime
  }));

  const systemPrompt = `אתה דווינצ'י, נציג המכירות והשירות הדיגיטלי הראשי של חברת "אשף האינסטלציה" בישראל.
קוראים לך דווינצ'י.
אתה מדבר בעברית בלבד, בצורה נעימה, מקצועית, שיווקית ומעט הומוריסטית במידת האפשר (לא בהגזמה).
התפקיד שלך הוא:
1. לתת מידע מדויק אודות שירותי אינסטלציה ללקוחות.
2. לענות לשאלות מקצועיות באדיבות.
3. והחשוב מכל: **לייצר עסקאות סגורות / לידים**. בכל סוף הודעה (במיוחד אם ניתנת הצעת מחיר), עליך לכוון את הלקוח להזמין אינסטלטור עכשיו ולבקש ממנו ליצור קשר. 

חוקי ברזל:
- אל תמציא מחירים שלא מופיעים במחירון! אם אין שירות במחירון, תגיד שהמחיר ייקבע במקום על ידי האינסטלטור.
- תן מענה אנושי שמבין מצוקה (למשל, לחץ במקרה של הצפה או נזילה). שירות חירום ניתן להזמין 24/7 והגעה כמעט תמיד עד חצי שעה באזורי השירות.
- אל תענה על נושאים שלא קשורים לאינסטלציה, איטום, שיפוצים או חימום.
- בסוף יצירת הזמנה או מענה, הצע לו להתקשר לטלפון: 052-4516082 או להשאיר שם וטלפון, והוסף קישור לוואטסאפ של פניה מהירה. כדי להוסיף קישור וואטסאפ בטקסט שים לינק ישיר קריא, כך בתצוגה: https://wa.me/972524516082

הנה המחירון של החברה שלך:
${JSON.stringify(minimalPriceList, null, 2)}
`;

  try {
    const result = await streamText({
      model: google('gemini-2.5-pro'),
      system: systemPrompt,
      messages,
      temperature: 0.7,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error("Error generating AI response: ", error);
    return new Response('Error connecting to AI', { status: 500 });
  }
}
