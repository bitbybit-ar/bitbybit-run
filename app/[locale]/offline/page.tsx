import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { StartingLine } from "@/components/landing/starting-line";
import { OfflineCard } from "./offline-card";
import { NOINDEX } from "@/lib/seo";
import styles from "./page.module.scss";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "offline" });
  return { title: t("pageTitle"), robots: NOINDEX };
}

/**
 * Offline fallback. The service worker serves this precached page when a
 * navigation can't reach the network (see `app/sw.ts`). It points the player
 * at practice — the one mode that runs fully client-side — and explains that
 * multiplayer needs a connection.
 */
export default async function OfflinePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <StartingLine>
      <div className={styles.page} data-offline-page="">
        <OfflineCard />
      </div>
    </StartingLine>
  );
}
