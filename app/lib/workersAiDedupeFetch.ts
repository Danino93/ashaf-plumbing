/**
 * Cloudflare Workers AI שולח היום בכל אירוע SSE את אותו טקסט פעמיים:
 * גם בשדה `response` (פורמט native) וגם ב-`choices[0].delta.content` (פורמט OpenAI).
 * workers-ai-provider (כולל 4.0.1) מוציא text-delta על כל אחד מהם, ולכן כל מילה הוכפלה בצ'אט.
 *
 * ה-fetch הזה מסיר את `response` מאירוע שכבר מכיל טקסט ב-choices, כך שכל קטע נשלח פעם אחת.
 * אירועים בפורמט native בלבד (בלי choices) לא משתנים.
 */
export function dedupeWorkersAiChunk(data: string): string {
  if (!data || data === '[DONE]') return data;
  let chunk: Record<string, unknown>;
  try {
    chunk = JSON.parse(data);
  } catch {
    return data;
  }
  const choices = chunk.choices as Array<{ delta?: { content?: unknown } }> | undefined;
  const hasChoiceText = Array.isArray(choices) && typeof choices[0]?.delta?.content === 'string';
  if (hasChoiceText && 'response' in chunk) {
    delete chunk.response;
    return JSON.stringify(chunk);
  }
  return data;
}

export const workersAiDedupeFetch: typeof fetch = async (input, init) => {
  const res = await fetch(input, init);
  const type = res.headers.get('content-type') ?? '';
  if (!res.body || !type.includes('text/event-stream')) return res;

  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = '';
  const rewriteLine = (line: string) =>
    line.startsWith('data: ') ? `data: ${dedupeWorkersAiChunk(line.slice(6))}` : line;

  const body = res.body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(bytes, controller) {
        buffer += decoder.decode(bytes, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';
        if (lines.length) controller.enqueue(encoder.encode(lines.map(rewriteLine).join('\n') + '\n'));
      },
      flush(controller) {
        buffer += decoder.decode();
        if (buffer) controller.enqueue(encoder.encode(rewriteLine(buffer)));
      },
    }),
  );

  const headers = new Headers(res.headers);
  headers.delete('content-length');
  headers.delete('content-encoding');
  return new Response(body, { status: res.status, statusText: res.statusText, headers });
};
