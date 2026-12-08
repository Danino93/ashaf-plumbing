"use client";

import type { FormEvent } from "react";
import { fireLeadConversion, trackLeadFormError } from "../components/ConversionTracking";
import { getStoredGclid } from "../components/AnalyticsEnhancements";
import { deliverLead, FAILED_LEAD_TEXT, FAILED_LEAD_WHATSAPP } from "./deliverLead";
import { getPhone } from "./dynamicPhone";
import { leadSourceText } from "./leadSource";

/**
 * טופס "השאירו פרטים" קצר בתוך עמודי שירות (שם / טלפון / הודעה).
 * שולח לאותו צינור של /contact. "תודה" והמרה רק אחרי אישור מסירה;
 * בכישלון הפרטים נשארים בטופס ומוצגים כפתורי חיוג ו-WhatsApp.
 *
 * הסטטוס מוצג באלמנט [data-lead-status] שבתוך הטופס.
 */
export async function handleInlineLeadSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const form = e.currentTarget;
  if (form.dataset.sending === "1" || form.dataset.sent === "1") return;

  const status = form.querySelector<HTMLElement>("[data-lead-status]");
  const say = (text: string) => {
    if (!status) return;
    status.className = "text-center font-bold";
    status.textContent = text;
    status.hidden = false;
  };
  const sayError = (text: string, withContact = false) => {
    if (!status) return;
    say(text);
    status.className = "text-center font-bold rounded-lg border border-red-200 bg-red-50 p-3 text-red-700";
    if (!withContact) return;
    const link = (href: string, label: string, color: string) => {
      const a = document.createElement("a");
      a.href = href;
      a.textContent = label;
      a.className = `rounded-lg px-5 py-3 font-bold text-white ${color}`;
      return a;
    };
    const wa = link(FAILED_LEAD_WHATSAPP, "WhatsApp", "bg-green-600");
    wa.target = "_blank";
    wa.rel = "noopener noreferrer";
    const row = document.createElement("span");
    row.className = "mt-3 flex flex-wrap justify-center gap-3";
    row.dataset.cta = "form_error";
    row.append(link(`tel:${getPhone().tel}`, "חייגו עכשיו", "bg-blue-600"), wa);
    status.append(row);
    status.scrollIntoView({ block: "center", behavior: "smooth" });
  };

  const name = (form.querySelector<HTMLInputElement>('input[type="text"]')?.value || "").trim();
  const phone = (form.querySelector<HTMLInputElement>('input[type="tel"]')?.value || "").trim();
  const message = (form.querySelector<HTMLTextAreaElement>("textarea")?.value || "").trim();

  if (phone.replace(/\D/g, "").length < 9) {
    sayError("נא להזין מספר טלפון תקין");
    form.querySelector<HTMLInputElement>('input[type="tel"]')?.focus();
    return;
  }

  form.dataset.sending = "1";
  say("שולח...");
  const leadId = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const page = window.location.pathname;

  const delivered = await deliverLead(
    {
      subject: `🔔 ליד חדש מהאתר: ${name || phone} (טופס קצר ${page})`,
      from_name: "אתר אשף האינסטלציה",
      name: name || "—",
      phone,
      "פרטי הפנייה": message || "—",
      "מקור הגעה": leadSourceText(),
      leadId,
      page,
      gclid: getStoredGclid() || "",
    },
    { name: name.length >= 2 ? name : "לא צוין", phone, message, page }
  );

  form.dataset.sending = "";

  if (!delivered) {
    trackLeadFormError();
    sayError(FAILED_LEAD_TEXT, true);
    return;
  }

  fireLeadConversion({ name, phone }, leadId);
  form.dataset.sent = "1";
  form.reset();
  say("תודה! קיבלנו את הפרטים ונחזור אליך בהקדם.");
}
