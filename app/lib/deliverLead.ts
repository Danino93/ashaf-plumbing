"use client";

// Web3Forms - מפתח ציבורי לשליחת לידים למייל (חייב לרוץ מצד הלקוח)
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "6122eaf5-46f9-4dbd-b577-66f040ce60ce";
const TIMEOUT_MS = 15000;

/** WhatsApp בלי פרטי הלקוח בכתובת, כי כתובת הקישור נרשמת באנליטיקס */
export const FAILED_LEAD_WHATSAPP =
  "https://wa.me/972524516082?text=" +
  encodeURIComponent("היי, ניסיתי לשלוח פנייה מהאתר והיא לא נשלחה. אשמח שתחזרו אליי");

export const FAILED_LEAD_TEXT =
  "הפנייה לא נשלחה. הפרטים נשארו בטופס. אפשר לנסות שוב, או לפנות אלינו ישירות:";

async function postJson(url: string, body: unknown): Promise<{ ok: boolean; data: Record<string, unknown> }> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, data: data ?? {} };
  } catch (err) {
    console.warn("lead delivery request failed:", url, err);
    return { ok: false, data: {} };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * שולח ליד ומחזיר true רק כשיש אישור שהוא נמסר:
 * Web3Forms החזיר success, או שהשרת אישר שליחה דרך Resend (delivered).
 * תשובת 200 של /api/leads לבדה אינה מסירה: בלי RESEND_API_KEY הוא רק כותב ללוג.
 */
export async function deliverLead(
  email: Record<string, unknown>,
  serverLead: Record<string, unknown>
): Promise<boolean> {
  const server = postJson("/api/leads", serverLead);
  const mail = await postJson("https://api.web3forms.com/submit", { access_key: WEB3FORMS_KEY, ...email });
  if (mail.ok && mail.data.success === true) return true;
  console.warn("web3forms delivery issue:", mail.data);
  const backup = await server;
  return backup.ok && backup.data.delivered === true;
}
