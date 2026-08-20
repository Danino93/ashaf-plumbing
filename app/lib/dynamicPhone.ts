"use client";

/**
 * Shared store for the Google Ads dynamically-inserted call-tracking number.
 * Google's automatic on-page text scan doesn't reliably find our number across
 * this site's many CSR-rendered formats, so ConversionTracking registers a
 * `phone_conversion_callback` instead and pushes the result here. Every
 * component that renders the phone number reads from this store via
 * useDynamicPhone() so real ad-driven calls get attributed correctly.
 */

export type DynamicPhone = { display: string; tel: string };

export const DEFAULT_PHONE: DynamicPhone = {
  display: "052-4516082",
  tel: "+972524516082",
};

let current: DynamicPhone = DEFAULT_PHONE;
const listeners = new Set<(p: DynamicPhone) => void>();

export function getPhone(): DynamicPhone {
  return current;
}

export function setPhone(p: DynamicPhone) {
  current = p;
  listeners.forEach((l) => l(p));
}

export function subscribePhone(l: (p: DynamicPhone) => void): () => void {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}
