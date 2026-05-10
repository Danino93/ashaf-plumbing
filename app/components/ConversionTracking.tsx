"use client";

import Script from "next/script";
import { useEffect } from "react";

const GADS_ID = process.env.NEXT_PUBLIC_GADS_ID || "AW-621305810";
const PHONE_LABEL = process.env.NEXT_PUBLIC_GADS_PHONE_LABEL || "sbemCMv01qocENK_oagC";
const WHATSAPP_LABEL = process.env.NEXT_PUBLIC_GADS_WHATSAPP_LABEL || "sbemCMv01qocENK_oagC";
const CONVERSION_VALUE = Number(process.env.NEXT_PUBLIC_GADS_CONVERSION_VALUE || 1);
const CONVERSION_CURRENCY = process.env.NEXT_PUBLIC_GADS_CONVERSION_CURRENCY || "ILS";

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    gtag: (...args: unknown[]) => void;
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

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "lead_click",
        lead_channel: channel,
        lead_target: href,
        page_path: window.location.pathname,
      });

      if (typeof window.gtag === "function" && GADS_ID) {
        const label = isPhone ? PHONE_LABEL : isWhatsApp ? WHATSAPP_LABEL : "";
        if (label) {
          window.gtag("event", "conversion", {
            send_to: `${GADS_ID}/${label}`,
            value: CONVERSION_VALUE,
            currency: CONVERSION_CURRENCY,
          });
        }
        window.gtag("event", "generate_lead", {
          method: channel,
          page_path: window.location.pathname,
        });
      }
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () => document.removeEventListener("click", handleClick, { capture: true });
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
          gtag('config', '${GADS_ID}');
        `}
      </Script>
    </>
  );
}
