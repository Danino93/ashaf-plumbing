import { createWorkersAI } from 'workers-ai-provider';
import { streamText, convertToModelMessages } from 'ai';
import { priceList } from '../../lib/chatbot-data';

export const maxDuration = 30;

const workersai = createWorkersAI({
  accountId: process.env.CF_ACCOUNT_ID!,
  apiKey: process.env.CF_API_TOKEN!,
});

export async function POST(req: Request) {
  const { messages } = await req.json();

  const compactPriceList = priceList
    .map(item => `${item.name}: ${item.price}`)
    .join('\n');

  const systemPrompt = `אתה דווינצ'י, נציג "אשף האינסטלציה" בישראל. דבר עברית בלבד, בצורה נעימה ומקצועית.
מטרתך: לתת מידע על שירותי אינסטלציה וליצור לידים/עסקאות.
חוקים: אל תמציא מחירים שלא במחירון. שירות חירום 24/7, הגעה עד חצי שעה. אל תענה על נושאים שאינם אינסטלציה/איטום/חימום.
בסוף כל תשובה: הצע להתקשר 052-4516082 או וואטסאפ: https://wa.me/972524516082

מחירון:
${compactPriceList}`;

  try {
    const result = streamText({
      model: workersai('@cf/meta/llama-3.1-8b-instruct'),
      system: systemPrompt,
      messages: await convertToModelMessages(messages),
      temperature: 0.7,
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error("Chat API error:", msg);
    return new Response(JSON.stringify({ error: msg }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}
