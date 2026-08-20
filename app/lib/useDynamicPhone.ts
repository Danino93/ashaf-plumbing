"use client";

import { useEffect, useState } from "react";
import { DEFAULT_PHONE, getPhone, subscribePhone, type DynamicPhone } from "./dynamicPhone";

/** Phone number to render + dial. Starts as the static number, swaps to the
 * Google Ads forwarding number automatically once/if the visit is ad-driven. */
export function useDynamicPhone(): DynamicPhone {
  const [phone, setPhoneState] = useState<DynamicPhone>(DEFAULT_PHONE);

  useEffect(() => {
    setPhoneState(getPhone());
    return subscribePhone(setPhoneState);
  }, []);

  return phone;
}
