"use client";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useCountdown } from "@/lib/hooks/use-countdown";
import { FINISH_GRACE_MS } from "@/lib/multiplayer/types";
import styles from "./match-waiting.module.scss";

export function MatchWaiting({
  until,
  leading,
}: {
  until: number | null;
  leading: boolean;
}) {
  const t = useTranslations("play.waiting");
  const seconds = useCountdown(until);
  const cheers = t.raw("cheers") as string[];
  const cheer = useRotating(
    leading ? [...(t.raw("leaderCheers") as string[]), ...cheers] : cheers
  );
  return (
    <aside className={styles.waiting}>
      <h2>{t("title")}</h2>
      {seconds != null && (
        <>
          <strong role="timer" aria-label={t("resultsIn", { seconds })}>
            {seconds} s
          </strong>
          <progress
            aria-hidden="true"
            max={FINISH_GRACE_MS}
            value={seconds * 1000}
          />
        </>
      )}
      <p>{t("subtitle")}</p>
      <span>{cheer}</span>
    </aside>
  );
}

/** Cycle through `items` on an interval so the waiting screen feels alive. */
function useRotating(items: string[], intervalMs = 3500): string {
  const [i, setI] = useState(0);
  const n = items.length;
  useEffect(() => {
    if (n <= 1) return;
    const id = setInterval(() => setI((prev) => (prev + 1) % n), intervalMs);
    return () => clearInterval(id);
  }, [n, intervalMs]);
  return items[i % Math.max(1, n)] ?? "";
}
