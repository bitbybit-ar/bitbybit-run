"use client";
import { MoonIcon } from "@/components/icons/MoonIcon";
import { SunIcon } from "@/components/icons/SunIcon";
import { track } from "@/lib/analytics";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";
import { useTheme } from "@/lib/contexts/theme-context";
import { cn } from "@/lib/utils";
import styles from "./locale-theme-toggle.module.scss";

interface LocaleThemeToggleProps {
  className?: string;
}

export function LocaleThemeToggle({ className }: LocaleThemeToggleProps) {
  const tTheme = useTranslations("theme");
  const tNav = useTranslations("nav");
  const { theme, toggleTheme } = useTheme();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = theme === "dark";

  const toggleLocale = () => {
    const next = locale === "es" ? "en" : "es";
    track("language_change");
    router.replace(pathname + window.location.search + window.location.hash, {
      locale: next,
    });
  };

  return (
    <div className={cn(styles.group, className)}>
      <button
        type="button"
        className={styles.toggle}
        onClick={toggleTheme}
        aria-label={mounted && isDark ? tTheme("toLight") : tTheme("toDark")}
        suppressHydrationWarning
      >
        {mounted && (isDark ? <SunIcon size={19} /> : <MoonIcon size={19} />)}
      </button>
      <button
        type="button"
        className={styles.toggle}
        onClick={toggleLocale}
        aria-label={locale === "es" ? tNav("toEnglish") : tNav("toSpanish")}
      >
        {locale === "es" ? "EN" : "ES"}
      </button>
    </div>
  );
}

export default LocaleThemeToggle;
