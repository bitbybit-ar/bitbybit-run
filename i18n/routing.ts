import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  locales: ["es", "en"],
  defaultLocale: "es",
  // Default locale (es) is served prefix-free: run.bitbybit.com.ar shows es,
  // /en/* is the English variant.
  localePrefix: "as-needed",
  localeDetection: true,
  localeCookie: { maxAge: 365 * 24 * 60 * 60 },
});

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
