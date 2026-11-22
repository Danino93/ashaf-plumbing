"use client";

import type { FormEvent } from "react";
import { fireLeadConversion } from "../components/ConversionTracking";
import { getStoredGclid } from "../components/AnalyticsEnhancements";
import { leadSourceText } from "./leadSource";

// אותו מפתח Web3Forms כמו בעמוד /contact — הלידים מגיעים לאותה תיבה
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "6122eaf5-46f9-4dbd-b577-66f040ce60ce";

/**
 * טופס "השאירו פרטים" קצר בתוך עמודי שירות (שם / טלפון / הודעה).
 * עד עכשיו לטפסים האלה לא היה onSubmit — לחיצה על "שליחה" רק רעננה את העמוד
 * והפנייה אבדה. ה-handler הזה שולח אותם לאותו צינור של /contact:
 * מייל דרך Web3Forms + לוג שרת + המרת ליד.
 *
 * הסטטוס מוצג באלמנט [data-lead-status] שבתוך הטופס.
 */
export async function handleInlineLeadSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const form = e.currentTarget;
  if (form.dataset.sending === "1" || form.dataset.sent === "1") return;

  const status = form.querySelector<HTMLElement>("[data-lead-status]");
  const say = (text: string, ok: boolean) => {
    if (!status) return;
    status.textContent = text;
    status.hidden = false;
    status.style.color = ok ? "" : "#fecaca";
  };

  const name = (form.querySelector<HTMLInputElement>('input[type="text"]')?.value || "").trim();
  const phone = (form.querySelector<HTMLInputElement>('input[type="tel"]')?.value || "").trim();
  const message = (form.querySelector<HTMLTextAreaElement>("textarea")?.value || "").trim();

  if (phone.replace(/\D/g, "").length < 9) {
    say("נא להזין מספר טלפון תקין", false);
    form.querySelector<HTMLInputElement>('input[type="tel"]')?.focus();
    return;
  }

  form.dataset.sending = "1";
  const leadId = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const page = window.location.pathname;

  try {
    await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: `🔔 ליד חדש מהאתר: ${name || phone} (טופס קצר ${page})`,
        from_name: "אתר אשף האינסטלציה",
        name: name || "—",
        phone,
        "פרטי הפנייה": message || "—",
        "מקור הגעה": leadSourceText(),
        leadId,
        page,
        gclid: getStoredGclid() || "",
      }),
    });
  } catch (err) {
    console.warn("inline lead delivery issue:", err);
  }

  fetch("/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: name || "לא צוין", phone, message, page }),
  }).catch(() => {});

  fireLeadConversion({ name, phone }, leadId);

  form.dataset.sending = "";
  form.dataset.sent = "1";
  form.reset();
  say("תודה! קיבלנו את הפרטים ונחזור אליך בהקדם.", true);
}
