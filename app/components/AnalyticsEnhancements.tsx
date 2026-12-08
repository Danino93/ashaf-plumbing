"use client";

import { useEffect } from "react";
import { captureLeadSource } from "../lib/leadSource";

const GADS_ID = process.env.NEXT_PUBLIC_GADS_ID || "AW-621305810";
// פעולת המרה משנית "הגשת בקשה להצעת מחיר" (Secondary) בחשבון Google Ads
const QUOTE_LABEL = process.env.NEXT_PUBLIC_GADS_QUOTE_LABEL || "z5OOCKX2qrkcENK_oagC";

/**
 * רובד מדידה מתקדם (2026) — אותות שגוגל אוהבת:
 *  • Core Web Vitals (LCP, INP, CLS, FCP, TTFB) → GA4
 *  • מיקרו-המרות של כוונה: עומק גלילה, זמן מעורבות, בקשות הצעת מחיר, צ'אט, מיילטו
 *  • צפייה בעמודי כוונה גבוהה (מחירון/מבצעים)
 * כל האירועים נשלחים גם ל-dataLayer (GTM) וגם ל-gtag (GA4 / Google Ads).
 */
/**
 * קורא את ה-GCLID שנשמר (תוקף 90 יום) — לשימוש בהמרות אופליין (Enhanced Conversions for Leads).
 * מצורף לכל ליד כדי שאפשר יהיה להעלות חזרה לגוגל את הלידים שנסגרו לעסקה.
 */
export function getStoredGclid(): string | undefined {
  try {
    const raw = localStorage.getItem("ashaf_gclid");
    if (!raw) return undefined;
    const { gclid, t } = JSON.parse(raw);
    if (!gclid || Date.now() - t > 90 * 24 * 60 * 60 * 1000) return undefined;
    return gclid;
  } catch {
    return undefined;
  }
}

function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
  if (typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }
}

export default function AnalyticsEnhancements() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const path = () => window.location.pathname;

    // 0) לכידת GCLID/GBRAID מה-URL ושמירה (90 יום) — תשתית להמרות אופליין
    try {
      const params = new URLSearchParams(window.location.search);
      const gclid = params.get("gclid") || params.get("gbraid") || params.get("wbraid");
      if (gclid) {
        localStorage.setItem("ashaf_gclid", JSON.stringify({ gclid, t: Date.now() }));
      }
    } catch {}

    // 0.5) מקור ההגעה (Ads / GBP / אורגני / ישיר...) — מצורף לכל אירוע פנייה
    captureLeadSource();

    // 1) Core Web Vitals → GA4 (LCP / INP / CLS / FCP / TTFB)
    let cancelled = false;
    import("web-vitals")
      .then(({ onLCP, onINP, onCLS, onFCP, onTTFB }) => {
        if (cancelled) return;
        const report = (m: { name: string; value: number; rating: string; id: string }) => {
          track("web_vitals", {
            metric_name: m.name,
            // CLS מדווח כמספר קטן; מכפילים ב-1000 לערך שלם נוח
            metric_value: Math.round(m.name === "CLS" ? m.value * 1000 : m.value),
            metric_rating: m.rating, // good / needs-improvement / poor
            metric_id: m.id,
            page_path: path(),
          });
        };
        onLCP(report);
        onINP(report);
        onCLS(report);
        onFCP(report);
        onTTFB(report);
      })
      .catch(() => {});

    // 2) עומק גלילה (25/50/75/90%)
    const thresholds = [25, 50, 75, 90];
    const firedScroll = new Set<number>();
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const pct = Math.round((doc.scrollTop / scrollable) * 100);
      for (const t of thresholds) {
        if (pct >= t && !firedScroll.has(t)) {
          firedScroll.add(t);
          track("scroll_depth", { percent: t, page_path: path() });
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // 3) זמן מעורבות (>30 שניות) — אות איכות תנועה
    const engagedTimer = window.setTimeout(() => {
      track("engaged_session", { engagement_time_msec: 30000, page_path: path() });
    }, 30000);

    // 4) קליקים בעלי כוונה גבוהה (CTA / הצעת מחיר / צ'אט / מייל)
    const QUOTE_RE = /(הצעת מחיר|נצל את ההטבה|השאיר|הזמ|בקשת|קבל הצעה)/;
    const CHAT_RE = /(צ'אט|chat|בוט|שאל)/i;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest("a, button") as HTMLElement | null;
      if (!el) return;
      const txt = (el.textContent || "").trim().slice(0, 50);
      const href = el.getAttribute("href") || "";
      if (href.startsWith("mailto:")) {
        track("email_click", { page_path: path() });
      } else if (QUOTE_RE.test(txt)) {
        track("quote_intent", { cta_text: txt, page_path: path() });
        // המרה משנית ל-Google Ads (אות כוונה גבוהה, observation)
        if (typeof window.gtag === "function" && QUOTE_LABEL) {
          window.gtag("event", "conversion", {
            send_to: `${GADS_ID}/${QUOTE_LABEL}`,
            value: 2,
            currency: "ILS",
          });
        }
      } else if (CHAT_RE.test(txt) || el.closest("[class*='chat'],[id*='chat']")) {
        track("chat_open", { page_path: path() });
      }
    };
    document.addEventListener("click", onClick, { capture: true });

    // 5) עמודי כוונה גבוהה (מחירון / מבצעים)
    if (/\/(pricing|hotdeals)/.test(path())) {
      track("high_intent_pageview", { page_path: path() });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick, { capture: true });
      window.clearTimeout(engagedTimer);
    };
  }, []);

  return null;
}
