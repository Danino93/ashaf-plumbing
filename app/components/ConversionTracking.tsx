"use client";

import Script from "next/script";
import { useEffect } from "react";
import { DEFAULT_PHONE, setPhone } from "../lib/dynamicPhone";
import { leadSourceParams } from "../lib/leadSource";

const GADS_ID = process.env.NEXT_PUBLIC_GADS_ID || "AW-621305810";
const PHONE_LABEL = process.env.NEXT_PUBLIC_GADS_PHONE_LABEL || "sbemCMv01qocENK_oagC";
// לייבל ייעודי לשליחת טופס ליד - פעולת ההמרה "שליחת טופס לפרטי לידים" בחשבון Google Ads
const FORM_LABEL = process.env.NEXT_PUBLIC_GADS_FORM_LABEL || "Rm4NCMHow7gcENK_oagC";
// לייבל פעולת ההמרה "התקשרות (052-4516082)" - שיחה אמיתית שנענתה, מזוהה ע"י מספר מעקב (DNI)
const CALL_LABEL = process.env.NEXT_PUBLIC_GADS_CALL_LABEL || "Zv18CJyOs8cZENK_oagC";
const CONVERSION_VALUE = Number(process.env.NEXT_PUBLIC_GADS_CONVERSION_VALUE || 1);
const CONVERSION_CURRENCY = process.env.NEXT_PUBLIC_GADS_CONVERSION_CURRENCY || "ILS";
// ערך גבוה יותר לטופס - ליד מלא עם פרטים שווה יותר מקליק
const FORM_CONVERSION_VALUE = Number(process.env.NEXT_PUBLIC_GADS_FORM_VALUE || 3);

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    gtag: (...args: unknown[]) => void;
  }
}

/** מזהה ייחודי להמרה - מונע ספירה כפולה של אותה פעולה ומאפשר התאמה אופליין */
function newTransactionId(prefix = "click") {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

/** נרמול מספר טלפון ישראלי לפורמט E.164 (+972...) - נדרש להמרות משופרות */
export function normalizePhoneIL(raw: string): string | undefined {
  if (!raw) return undefined;
  let digits = raw.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) return digits;
  digits = digits.replace(/\D/g, "");
  if (digits.startsWith("972")) return `+${digits}`;
  if (digits.startsWith("0")) return `+972${digits.slice(1)}`;
  if (digits.length >= 8 && digits.length <= 9) return `+972${digits}`;
  return digits ? `+${digits}` : undefined;
}

type LeadUserData = {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
};

/**
 * ההמרה החשובה: שליחת טופס ליד עם מידע אישי (Enhanced Conversions).
 * gtag מנרמל ומצפין (SHA-256) בצד הלקוח אוטומטית כשהמרות משופרות פעילות בחשבון.
 * נקרא רק אחרי אישור שהליד נמסר (ראו app/lib/deliverLead.ts).
 */
export function fireLeadConversion(data: LeadUserData, leadId?: string, value?: number) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;

  const transaction_id = leadId || newTransactionId("lead");
  // ערך דינמי לפי סוג הליד (Value-Based) — נופל ל-ברירת מחדל אם לא הוזן
  const convValue = typeof value === "number" && value > 0 ? value : FORM_CONVERSION_VALUE;
  const nameParts = (data.name || "").trim().split(/\s+/).filter(Boolean);
  const first_name = nameParts[0];
  const last_name = nameParts.slice(1).join(" ") || undefined;
  const email = data.email?.trim().toLowerCase() || undefined;
  const phone_number = normalizePhoneIL(data.phone || "");

  // מזינים את המידע האישי לפני ירי ההמרה - זה מה שהופך אותה ל"משופרת"
  window.gtag("set", "user_data", {
    ...(email ? { email } : {}),
    ...(phone_number ? { phone_number } : {}),
    address: {
      ...(first_name ? { first_name } : {}),
      ...(last_name ? { last_name } : {}),
      country: "IL",
    },
  });

  const src = leadSourceParams();
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "lead_form_submit",
    lead_channel: "form",
    transaction_id,
    page_path: window.location.pathname,
    ...src,
  });

  if (GADS_ID && FORM_LABEL) {
    window.gtag("event", "conversion", {
      send_to: `${GADS_ID}/${FORM_LABEL}`,
      value: convValue,
      currency: CONVERSION_CURRENCY,
      transaction_id,
    });
  }

  window.gtag("event", "generate_lead", {
    method: "form",
    value: convValue,
    currency: CONVERSION_CURRENCY,
    transaction_id,
    page_path: window.location.pathname,
    ...src,
  });
}

/** טופס ליד שלא נמסר: אירוע למדידת תקלות בלבד, לא המרה ולא generate_lead */
export function trackLeadFormError() {
  if (typeof window === "undefined") return;
  const params = { page_path: window.location.pathname, ...leadSourceParams() };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "lead_form_error", ...params });
  if (typeof window.gtag === "function") window.gtag("event", "lead_form_error", params);
}

/**
 * צ'אט באתר: נספר כ"פנייה בצ'אט" בהודעה הראשונה שהגולש שולח (פעם אחת לסשן).
 * לא יורה המרת Google Ads — זה אות מעורבות, לא ליד מאומת.
 */
export function trackChatMessage() {
  if (typeof window === "undefined") return;
  try {
    if (sessionStorage.getItem("ashaf_chat_msg")) return;
    sessionStorage.setItem("ashaf_chat_msg", "1");
  } catch {}
  const src = leadSourceParams();
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "chat_message",
    lead_channel: "chat",
    page_path: window.location.pathname,
    ...src,
  });
  if (typeof window.gtag === "function") {
    window.gtag("event", "chat_message", {
      lead_channel: "chat",
      page_path: window.location.pathname,
      ...src,
    });
  }
}

export default function ConversionTracking() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        'a[href^="tel:"], a[href*="wa.me"], a[href*="whatsapp.com"]'
      ) as HTMLAnchorElement | null;
      if (!target) return;

      const href = target.getAttribute("href") || "";
      const isPhone = href.startsWith("tel:");
      const isWhatsApp = /wa\.me|whatsapp\.com/.test(href);
      const channel = isPhone ? "phone" : isWhatsApp ? "whatsapp" : "other";
      const transaction_id = newTransactionId(channel);
      const src = leadSourceParams();
      // מאיפה בעמוד נלחץ: כפתור צף בנייד / הדר / גוף העמוד
      const placement = target.closest("[data-cta]")?.getAttribute("data-cta") || "inline";

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "lead_click",
        lead_channel: channel,
        lead_target: href,
        lead_placement: placement,
        transaction_id,
        page_path: window.location.pathname,
        ...src,
      });

      if (typeof window.gtag === "function" && GADS_ID) {
        // וואטסאפ נמדד כבר ע"י גוגל אנליטיקס (GA4) אוטומטית, ומעולם לא הוגדר
        // לו label ייעודי משלו ב-Google Ads - PHONE_LABEL ו-WHATSAPP_LABEL
        // מצביעים בפועל על אותו label, כך שקליקי וואטסאפ נספרו בטעות
        // כהמרות "קליק לשיחה". לכן יורים המרת AW רק לטלפון.
        const label = isPhone ? PHONE_LABEL : "";

        // טלפון: אם מספר היעד מופיע ב-tel: - מזינים אותו כמידע אישי להמרה משופרת
        if (isPhone) {
          const phone_number = normalizePhoneIL(href.replace(/^tel:/, ""));
          if (phone_number) {
            window.gtag("set", "user_data", { phone_number });
          }
        }

        if (label) {
          window.gtag("event", "conversion", {
            send_to: `${GADS_ID}/${label}`,
            value: CONVERSION_VALUE,
            currency: CONVERSION_CURRENCY,
            transaction_id,
          });
        }
        window.gtag("event", "generate_lead", {
          method: channel,
          page_path: window.location.pathname,
          lead_placement: placement,
          transaction_id,
          ...src,
        });
      }
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () => document.removeEventListener("click", handleClick, { capture: true });
  }, []);

  /**
   * מספר מעקב דינמי (DNI) לשיחות אמיתיות: הסריקה האוטומטית של גוגל לא
   * מוצאת את המספר בפריסה הזו (אתר React עם עשרות ניסוחים שונים לאותו
   * מספר), אז במקום זה נרשמים ל-phone_conversion_callback - קולבק שגוגל
   * קורא לו ישירות ברגע שיש ביקור שהגיע ממודעה, עם המספר הייעודי להצגה.
   * אין כאן שום קליק/אירוע - זו רק החלפת התצוגה; המרת "התקשרות" עצמה
   * נספרת ע"י גוגל בצד השרת כשמתקבלת שיחה אמיתית למספר המעקב.
   */
  useEffect(() => {
    if (typeof window === "undefined" || !GADS_ID || !CALL_LABEL) return;

    let cancelled = false;
    let pollId: number | undefined;

    const register = () => {
      if (typeof window.gtag !== "function") return false;
      window.gtag("config", `${GADS_ID}/${CALL_LABEL}`, {
        phone_conversion_number: DEFAULT_PHONE.display,
        phone_conversion_callback: (formattedNumber: string, mobileNumber: string) => {
          if (cancelled || !formattedNumber) return;
          const tel = normalizePhoneIL(mobileNumber || formattedNumber) || DEFAULT_PHONE.tel;
          setPhone({ display: formattedNumber, tel });
        },
      });
      return true;
    };

    if (!register()) {
      pollId = window.setInterval(() => {
        if (register() && pollId) window.clearInterval(pollId);
      }, 200);
      window.setTimeout(() => {
        if (pollId) window.clearInterval(pollId);
      }, 8000);
    }

    return () => {
      cancelled = true;
      if (pollId) window.clearInterval(pollId);
    };
  }, []);

  if (!GADS_ID) return null;

  return (
    <>
      <Script
        id="gtag-base"
        src={`https://www.googletagmanager.com/gtag/js?id=${GADS_ID}`}
        strategy="afterInteractive"
      />
      <Script id="gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GADS_ID}', { 'allow_enhanced_conversions': true });
        `}
      </Script>
    </>
  );
}
