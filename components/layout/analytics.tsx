"use client";
import { useEffect } from "react";
import { usePathname } from "@/i18n/routing";
import { track } from "@/lib/analytics";

export function Analytics() {
  const path = usePathname();
  useEffect(() => {
    track("visit");
    if (path.startsWith("/gotcha/")) track("gotcha");
  }, [path]);
  return null;
}
