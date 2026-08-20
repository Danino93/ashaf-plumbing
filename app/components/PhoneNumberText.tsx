"use client";

import { useDynamicPhone } from "../lib/useDynamicPhone";

/** Renders the phone number as text, swapping to the Google Ads call-tracking
 * number for ad-driven visits. Use inside <PhoneCallLink> or anywhere the
 * number needs to be shown (not just linked) from a server-component page. */
export default function PhoneNumberText() {
  const phone = useDynamicPhone();
  return <>{phone.display}</>;
}
