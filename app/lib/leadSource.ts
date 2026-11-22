"use client";

/**
 * מקור הפנייה (Lead Source) — מאיפה הגיע הגולש שהתקשר / שלח וואטסאפ / מילא טופס.
 *
 * נלכד בכניסה לאתר (AnalyticsEnhancements) ונשמר 90 יום לפי "המגע האחרון שאינו ישיר":
 * כניסה ישירה (הקלדת כתובת / סימנייה) לא דורסת מקור קודם ידוע.
 * מצורף לכל אירוע פנייה ב-dataLayer / GA4, ולמייל של הטופס — כך שגם בלי GA4
 * אפשר לספור פניות לפי ערוץ.
 *
 * ערוצים:
 *  google_ads — gclid / gbraid / wbraid או utm_medium=cpc עם google
 *  gbp        — פרופיל העסק בגוגל (הקישור בפרופיל: ?utm_source=google&utm_medium=organic&utm_campaign=gbp)
 *  organic    — חיפוש אורגני (גוגל / בינג / אחר) לפי referrer
 *  social     — פייסבוק / אינסטגרם / fbclid
 *  paid_other — msclkid או utm_medium בתשלום אחר
 *  referral   — אתר מפנה אחר
 *  direct     — ללא מקור ידוע
 */

export type LeadChannel =
  | "google_ads"
  | "gbp"
  | "organic"
  | "social"
  | "paid_other"
  | "referral"
  | "direct";

export type LeadSource = {
  channel: LeadChannel;
  source: string;
  medium: string;
  campaign?: string;
  landing: string;
  t: number;
};

const KEY = "ashaf_src";
const TTL = 90 * 24 * 60 * 60 * 1000;

export const CHANNEL_LABELS_HE: Record<LeadChannel, string> = {
  google_ads: "Google Ads (ממומן)",
  gbp: "פרופיל העסק בגוגל",
  organic: "חיפוש אורגני",
  social: "רשתות חברתיות",
  paid_other: "פרסום ממומן אחר",
  referral: "אתר מפנה",
  direct: "ישיר / לא ידוע",
};

const PAID_MEDIUMS = /^(cpc|ppc|paid|paidsearch|paid_search|display|cpm)$/i;

function classify(url: URL, referrer: string): Omit<LeadSource, "t" | "landing"> {
  const p = url.searchParams;
  const utmSource = (p.get("utm_source") || "").toLowerCase();
  const utmMedium = (p.get("utm_medium") || "").toLowerCase();
  const utmCampaign = p.get("utm_campaign") || undefined;

  if (p.get("gclid") || p.get("gbraid") || p.get("wbraid")) {
    return { channel: "google_ads", source: "google", medium: "cpc", campaign: utmCampaign };
  }
  if (utmCampaign && /^gbp/i.test(utmCampaign)) {
    return { channel: "gbp", source: utmSource || "google", medium: utmMedium || "organic", campaign: utmCampaign };
  }
  if (p.get("msclkid")) {
    return { channel: "paid_other", source: "bing", medium: "cpc", campaign: utmCampaign };
  }
  if (utmSource) {
    if (PAID_MEDIUMS.test(utmMedium)) {
      return {
        channel: utmSource.includes("google") ? "google_ads" : "paid_other",
        source: utmSource,
        medium: utmMedium,
        campaign: utmCampaign,
      };
    }
    if (/facebook|instagram|^fb$|^ig$/.test(utmSource) || utmMedium === "social") {
      return { channel: "social", source: utmSource, medium: utmMedium || "social", campaign: utmCampaign };
    }
    if (utmMedium === "organic") {
      return { channel: "organic", source: utmSource, medium: "organic", campaign: utmCampaign };
    }
    return { channel: "referral", source: utmSource, medium: utmMedium || "referral", campaign: utmCampaign };
  }
  if (p.get("fbclid")) {
    return { channel: "social", source: "facebook", medium: "social" };
  }

  let host = "";
  try {
    host = referrer ? new URL(referrer).hostname.replace(/^www\./, "") : "";
  } catch {}
  if (!host || host === url.hostname.replace(/^www\./, "")) {
    return { channel: "direct", source: "(direct)", medium: "(none)" };
  }
  if (/(^|\.)google\.[a-z.]+$/.test(host)) return { channel: "organic", source: "google", medium: "organic" };
  if (/(^|\.)bing\.com$|duckduckgo\.com$|yahoo\.com$|yandex\./.test(host)) {
    return { channel: "organic", source: host.split(".")[0], medium: "organic" };
  }
  if (/facebook\.com$|instagram\.com$|fb\.me$|t\.co$|linkedin\.com$|tiktok\.com$/.test(host)) {
    return { channel: "social", source: host, medium: "social" };
  }
  return { channel: "referral", source: host, medium: "referral" };
}

function read(): LeadSource | undefined {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return undefined;
    const v = JSON.parse(raw) as LeadSource;
    if (!v?.channel || Date.now() - v.t > TTL) return undefined;
    return v;
  } catch {
    return undefined;
  }
}

let sessionSource: LeadSource | undefined;

/** נקרא פעם אחת בכניסה לאתר. כניסה ישירה לא דורסת מקור קודם. */
export function captureLeadSource(): LeadSource | undefined {
  if (typeof window === "undefined") return undefined;
  if (sessionSource) return sessionSource;
  const url = new URL(window.location.href);
  const fresh: LeadSource = {
    ...classify(url, document.referrer),
    landing: url.pathname,
    t: Date.now(),
  };
  const stored = read();
  sessionSource = fresh.channel === "direct" && stored ? stored : fresh;
  try {
    if (fresh.channel !== "direct" || !stored) localStorage.setItem(KEY, JSON.stringify(sessionSource));
  } catch {}
  return sessionSource;
}

export function getLeadSource(): LeadSource | undefined {
  return sessionSource || captureLeadSource();
}

/** פרמטרים אחידים לאירועי פנייה (dataLayer / GA4). */
export function leadSourceParams(): Record<string, string> {
  const s = getLeadSource();
  if (!s) return {};
  return {
    lead_source_channel: s.channel,
    lead_source: s.source,
    lead_medium: s.medium,
    ...(s.campaign ? { lead_campaign: s.campaign } : {}),
    lead_landing_page: s.landing,
  };
}

/** תיאור קריא בעברית — לשדה "מקור הגעה" במייל הליד. */
export function leadSourceText(): string {
  const s = getLeadSource();
  if (!s) return "לא ידוע";
  const parts = [CHANNEL_LABELS_HE[s.channel], `${s.source} / ${s.medium}`];
  if (s.campaign) parts.push(`קמפיין: ${s.campaign}`);
  parts.push(`דף נחיתה: ${s.landing}`);
  return parts.join(" · ");
}
