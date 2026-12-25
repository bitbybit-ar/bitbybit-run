"use client";

import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button/button";
import { Card } from "@/components/ui/card";
import { useOnlineStatus } from "@/lib/hooks/useOnlineStatus";
import styles from "./page.module.scss";

export function OfflineCard() {
  const t = useTranslations("offline");
  const locale = useLocale();
  const online = useOnlineStatus();

  return (
    <Card className={styles.card}>
      <span className={styles.icon} aria-hidden="true">
        📡
      </span>
      <h1 className={styles.title} aria-live="polite">
        {online ? t("pageTitle") : t("title")}
      </h1>
      <p className={styles.body}>{t("pageBody")}</p>
      <div className={styles.actions}>
        <Button href="/demo" documentLocale={locale} variant="primary">
          <span aria-hidden="true">▶&nbsp;</span>
          {t("pagePractice")}
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => window.location.reload()}
        >
          {t("retry")}
        </Button>
      </div>
      <Button href="/" variant="link">
        {t("pageHome")}
      </Button>
    </Card>
  );
}
