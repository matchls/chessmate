"use client";

import { useEffect } from "react";
import { parseAmbianceSetting } from "@/lib/ambiance";
import { storeAmbianceSetting } from "@/lib/ambiance-setting";

/** Brings the account's ambiance to this device; an account without a choice changes nothing. */
export function SyncAmbiance({ theme }: { theme: string | null }) {
  useEffect(() => {
    const setting = parseAmbianceSetting(theme);
    if (setting) storeAmbianceSetting(setting);
  }, [theme]);
  return null;
}
