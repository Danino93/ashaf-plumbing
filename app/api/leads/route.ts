import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

export const runtime = "nodejs";

// יעד קבלת הלידים
const LEAD_TO_EMAIL = process.env.LEAD_TO_EMAIL || "ashafd93@gmail.com";
const LEAD_FROM_EMAIL = process.env.LEAD_FROM_EMAIL || "onboarding@resend.dev";

// סכמת ולידציה - השדות תואמים לטופס ב-/contact
const leadSchema = z.object({
  name: z.string().trim().min(2, "שם קצר מדי").max(120),
  phone: z
    .string()
    .trim()
    .min(7, "טלפון לא תקין")
    .max(20)
    .regex(/^[0-9+\-\s()]+$/, "טלפון לא תקין"),
  email: z.string().trim().email("אימייל לא תקין").max(160).optional().or(z.literal("")),
  address: z.string().trim().max(200).optional().or(z.literal("")),
  service: z.string().trim().max(60).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
  // עבור התאמה עתידית להמרות אופליין / מניעת ספירה כפולה
  page: z.string().trim().max(300).optional(),
});

const SERVICE_LABELS: Record<string, string> = {
  plumbing: "אינסטלציה כללית",
  leaks: "איתור נזילות",
  renovation: "שיפוצים",
  emergency: "קריאת חירום",
  maintenance: "תחזוקה שוטפת",
  consultation: "ייעוץ מקצועי",
};

type Lead = z.infer<typeof leadSchema>;

function buildEmail(lead: Lead, leadId: string) {
  const serviceHe = lead.service ? SERVICE_LABELS[lead.service] || lead.service : "—";
  const when = new Date().toLocaleString("he-IL", { timeZone: "Asia/Jerusalem" });

  const text = [
    "🔔 ליד חדש מהאתר - אשף האינסטלציה",
    "",
    `שם: ${lead.name}`,
    `טלפון: ${lead.phone}`,
    `אימייל: ${lead.email || "—"}`,
    `כתובת: ${lead.address || "—"}`,
    `סוג שירות: ${serviceHe}`,
    `פרטי הפנייה: ${lead.message || "—"}`,
    "",
    `מקור: ${lead.page || "—"}`,
    `זמן: ${when}`,
    `מזהה ליד: ${leadId}`,
  ].join("\n");

  const html = `
  <div dir="rtl" style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:auto;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden">
    <div style="background:linear-gradient(90deg,#2563eb,#4f46e5);color:#fff;padding:18px 22px">
      <h2 style="margin:0;font-size:18px">🔔 ליד חדש מהאתר</h2>
      <div style="opacity:.85;font-size:13px;margin-top:4px">אשף האינסטלציה</div>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:15px">
      <tr><td style="padding:10px 22px;color:#6b7280;width:120px">שם</td><td style="padding:10px 22px;font-weight:bold">${escapeHtml(lead.name)}</td></tr>
      <tr style="background:#f9fafb"><td style="padding:10px 22px;color:#6b7280">טלפון</td><td style="padding:10px 22px"><a href="tel:${escapeHtml(lead.phone)}">${escapeHtml(lead.phone)}</a></td></tr>
      <tr><td style="padding:10px 22px;color:#6b7280">אימייל</td><td style="padding:10px 22px">${escapeHtml(lead.email || "—")}</td></tr>
      <tr style="background:#f9fafb"><td style="padding:10px 22px;color:#6b7280">כתובת</td><td style="padding:10px 22px">${escapeHtml(lead.address || "—")}</td></tr>
      <tr><td style="padding:10px 22px;color:#6b7280">סוג שירות</td><td style="padding:10px 22px">${escapeHtml(serviceHe)}</td></tr>
      <tr style="background:#f9fafb"><td style="padding:10px 22px;color:#6b7280">פרטים</td><td style="padding:10px 22px">${escapeHtml(lead.message || "—")}</td></tr>
    </table>
    <div style="padding:12px 22px;color:#9ca3af;font-size:12px;border-top:1px solid #e5e7eb">
      ${escapeHtml(when)} · מקור: ${escapeHtml(lead.page || "—")} · מזהה: ${escapeHtml(leadId)}
    </div>
  </div>`;

  return { text, html, subject: `🔔 ליד חדש: ${lead.name} (${serviceHe})` };
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string)
  );
}

/**
 * שליחת המייל בצורה אגנוסטית לספק.
 * - אם מוגדר RESEND_API_KEY → שולח דרך Resend.
 * - אחרת אם מוגדר WEB3FORMS_KEY → שולח דרך Web3Forms (ללא דומיין מאומת).
 * - אחרת → רושם ללוג בלבד (סביבת פיתוח), כדי שההמרה עדיין תירה.
 */
async function deliverLead(lead: Lead, leadId: string): Promise<boolean> {
  const { text, html, subject } = buildEmail(lead, leadId);

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `אשף האינסטלציה <${LEAD_FROM_EMAIL}>`,
        to: [LEAD_TO_EMAIL],
        reply_to: lead.email || undefined,
        subject,
        html,
        text,
      }),
    });
    return res.ok;
  }

  // מפתח ציבורי של Web3Forms (מיועד לשימוש בצד לקוח) - שולח לידים למייל החשבון
  const web3Key = process.env.WEB3FORMS_KEY || "6122eaf5-46f9-4dbd-b577-66f040ce60ce";
  if (web3Key) {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: web3Key,
        subject,
        from_name: "אתר אשף האינסטלציה",
        // reply-to: כתובת הלקוח, כדי שאפשר יהיה להשיב לו ישירות
        email: lead.email || undefined,
        name: lead.name,
        phone: lead.phone,
        message: text,
      }),
    });
    return res.ok;
  }

  // Fallback: אין ספק מוגדר עדיין — לא חוסם את ההמרה
  console.warn("[leads] No email provider configured (RESEND_API_KEY / WEB3FORMS_KEY). Lead logged only:", {
    leadId,
    ...lead,
  });
  return false;
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "validation", issues: parsed.error.flatten() },
      { status: 422 }
    );
  }

  // מזהה ליד ייחודי — משמש גם כ-transaction_id בהמרה (מניעת ספירה כפולה + התאמה אופליין)
  const leadId = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  let delivered = false;
  try {
    delivered = await deliverLead(parsed.data, leadId);
  } catch (err) {
    console.error("[leads] delivery error:", err);
    // לא מפילים את הבקשה — הליד תקין, ההמרה צריכה לירות
  }

  return NextResponse.json({ ok: true, leadId, delivered });
}
