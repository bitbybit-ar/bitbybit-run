"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { Button } from "@/components/ui/button/button";
import { Logo } from "@/components/common/logo/logo";
import { LocaleThemeToggle } from "@/components/layout/locale-theme-toggle/locale-theme-toggle";
import { AccountMenu } from "@/components/layout/account-menu/account-menu";
import { TrophyIcon } from "@/components/icons/TrophyIcon";
import { UserIcon } from "@/components/icons/UserIcon";
import { useSignerContext } from "@/lib/contexts/signer-context";
import styles from "./navbar.module.scss";

export function Navbar() {
  const t = useTranslations("nav");
  const landing = useTranslations("landing");
  const pathname = usePathname();
  const { session } = useSignerContext();

  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <Logo />
        <div className={styles.links}>
          <Link
            href="/how-to-play"
            aria-current={pathname === "/how-to-play" ? "page" : undefined}
          >
            {landing("howToPlay")}
          </Link>
          <Link
            href="/leaderboard"
            aria-current={pathname === "/leaderboard" ? "page" : undefined}
            aria-label={t("leaderboard")}
          >
            <TrophyIcon className={styles.compactIcon} size={19} />
            <span className={styles.label}>{t("leaderboard")}</span>
          </Link>
        </div>
        <LocaleThemeToggle />
        {session === null ? (
          <Button
            variant="primary"
            size="sm"
            className={styles.login}
            href="/sign-in"
            aria-label={t("login")}
          >
            <UserIcon size={18} />
            <span className={styles.label}>{t("login")}</span>
          </Button>
        ) : (
          <AccountMenu />
        )}
      </div>
    </nav>
  );
}

export default Navbar;
