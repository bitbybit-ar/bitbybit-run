"use client";
import Image from "next/image";
import { track } from "@/lib/analytics";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { CloseIcon } from "@/components/icons";
import { Button } from "@/components/ui/button/button";
import { FAKE_ADS, type FakeAd } from "@/lib/fake-ads/ads";
import { cn } from "@/lib/utils";
import styles from "./interstitial-ad.module.scss";

/** Seconds the fake "Skip ad in Ns" countdown runs before the ✕ unlocks. */
const SKIP_SECONDS = 5;

function randomAd(): FakeAd {
  return FAKE_ADS[Math.floor(Math.random() * FAKE_ADS.length)];
}

// A native modal keeps the rest of the page inert. Only this parody has a
// timed close, so the shared Modal's immediate dismissal stays unchanged.
export function InterstitialAd({ onDone }: { onDone: () => void }) {
  const t = useTranslations("fakeAds");
  // Pick once per mount; a fresh demo round gets a fresh ad.
  const [ad] = useState(randomAd);
  const [secondsLeft, setSecondsLeft] = useState(SKIP_SECONDS);

  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current!;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.showModal();
    track("ad_shown");
    return () => {
      element.close();
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    if (!secondsLeft) return;
    const id = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000);
    return () => clearTimeout(id);
  }, [secondsLeft]);

  function skip() {
    if (secondsLeft > 0) return;
    track("ad_closed");
    onDone();
  }

  return (
    <dialog
      ref={dialog}
      className={styles.overlay}
      aria-label={t(`ads.${ad.id}.title`)}
      onCancel={(event) => {
        event.preventDefault();
        skip();
      }}
    >
      <div className={cn(styles.card, styles[ad.variant])}>
        <div className={styles.controls}>
          <span className={styles.badge}>{t("badgeAd")}</span>
          <button
            type="button"
            className={styles.skip}
            aria-disabled={secondsLeft > 0}
            onClick={skip}
          >
            <span aria-live="polite" aria-atomic="true">
              {secondsLeft ? t("skipIn", { seconds: secondsLeft }) : t("skip")}
            </span>
            {!secondsLeft && (
              <span aria-hidden="true">
                <CloseIcon size={18} />
              </span>
            )}
          </button>
        </div>

        <Link
          onClick={() => track("ad_clicked")}
          href={`/gotcha/${ad.id}`}
          className={styles.creative}
          aria-label={t(`ads.${ad.id}.title`)}
        >
          <Image
            src={"/ads/" + ad.id + ".png"}
            alt=""
            className={styles.art}
            unoptimized
            width={240}
            height={240}
          />
          <span className={styles.title}>{t(`ads.${ad.id}.title`)}</span>
        </Link>

        <Button
          className={styles.cta}
          onClick={() => track("ad_clicked")}
          href={`/gotcha/${ad.id}`}
          variant="primary"
          size="lg"
          fullWidth
        >
          {t(`ads.${ad.id}.cta`)}
        </Button>
      </div>
    </dialog>
  );
}

export default InterstitialAd;
