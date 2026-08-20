"use client";

import type { ReactNode } from "react";
import { useDynamicPhone } from "../lib/useDynamicPhone";

interface PhoneCallLinkProps {
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}

/**
 * Drop-in replacement for a static `<a href="tel:...">` that swaps to the
 * live Google Ads call-tracking number for ad-driven visits (see
 * app/lib/dynamicPhone.ts). Works from server-component pages too — pass
 * plain JSX as children (functions can't cross the server/client boundary);
 * use <PhoneNumberText /> inside for the visible number.
 */
export default function PhoneCallLink({ className, ariaLabel, children }: PhoneCallLinkProps) {
  const phone = useDynamicPhone();
  return (
    <a href={`tel:${phone.tel}`} className={className} aria-label={ariaLabel}>
      {children}
    </a>
  );
}
