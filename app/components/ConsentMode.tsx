"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

/**
 * Google Consent Mode v2
 * --------------------------------------------------
 * חייב לרוץ לפני כל תג (gtag / GTM). מגדיר ברירת מחדל "denied"
 * ומעדכן ל"granted" כשהמשתמש מאשר בבאנר. משדר לגוגל אותות הסכמה
 * (ad_user_data, ad_personalization) שמשפרים מידול ואיכות נתונים.
 */
export function ConsentModeScript() {
  return (
    <Script id="consent-mode-default" strategy="beforeInteractive">
      {`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        window.gtag = window.gtag || gtag;

        gtag('consent', 'default', {
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
          analytics_storage: 'denied',
          functionality_storage: 'granted',
          security_storage: 'granted',
          wait_for_update: 500
        });
        gtag('set', 'ads_data_redaction', true);
        gtag('set', 'url_passthrough', true);

        // אם המשתמש כבר אישר בעבר - משחזרים מיד את ההסכמה
        try {
          if (localStorage.getItem('ashaf_consent') === 'granted') {
            gtag('consent', 'update', {
              ad_storage: 'granted',
              ad_user_data: 'granted',
              ad_personalization: 'granted',
              analytics_storage: 'granted'
            });
          }
        } catch (e) {}
      `}
    </Script>
  );
}

const GRANTED = {
  ad_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "granted",
  analytics_storage: "granted",
} as const;

const DENIED = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "denied",
} as const;

export function CookieConsentBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem("ashaf_consent")) setShow(true);
    } catch {
      setShow(true);
    }
  }, []);

  const decide = (granted: boolean) => {
    try {
      localStorage.setItem("ashaf_consent", granted ? "granted" : "denied");
    } catch {}
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("consent", "update", granted ? GRANTED : DENIED);
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: granted ? "consent_granted" : "consent_denied" });
    }
    setShow(false);
  };

  if (!show) return null;

  return (
    <div
      dir="rtl"
      role="dialog"
      aria-label="הגדרות פרטיות וקובצי Cookie"
      className="fixed bottom-14 md:bottom-0 inset-x-0 z-[9999] p-3 sm:p-4"
    >
      <div className="mx-auto max-w-3xl bg-white border border-gray-200 shadow-2xl rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex items-start gap-3 flex-1">
          <span className="text-2xl">🍪</span>
          <p className="text-sm text-gray-700 leading-relaxed">
            אנחנו משתמשים בקובצי Cookie כדי לשפר את חוויית הגלישה, לנתח תנועה ולמדוד את הביצועים שלנו.
            אפשר לאשר הכול או להמשיך עם הדרוש בלבד.{" "}
            <a href="/privacy" className="text-blue-600 underline hover:text-blue-700">
              למדיניות הפרטיות
            </a>
          </p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <button
            onClick={() => decide(false)}
            className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors text-sm"
          >
            רק הדרוש
          </button>
          <button
            onClick={() => decide(true)}
            className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold hover:shadow-lg transition-all text-sm"
          >
            אישור הכול
          </button>
        </div>
      </div>
    </div>
  );
}
