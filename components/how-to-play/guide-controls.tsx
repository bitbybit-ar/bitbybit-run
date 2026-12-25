"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { useIsMobile } from "@/lib/hooks/useIsMobile";
import { ArrowIcon } from "@/components/icons/arrow-icon";
import styles from "./how-to-play-content.module.scss";

const keyboard = [
  {
    action: "controlsLanes",
    keys: [
      ["left", "A"],
      ["right", "D"],
    ],
  },
  { action: "controlsSprint", keys: [["up", "W"]] },
  { action: "controlsBrake", keys: [["down", "S"]] },
  { action: "controlsRestart", keys: [] },
] as const;

export function GuideControls() {
  const t = useTranslations("howToPlay");
  const mobile = useIsMobile();
  const [choice, setChoice] = useState<boolean>();
  const touch = choice ?? mobile;
  return (
    <section className={styles.card}>
      <div className={styles.controlsHead}>
        <h2>{t("controlsTitle")}</h2>
        <div
          role="group"
          aria-label={t("controlsTitle")}
          className={styles.switcher}
        >
          <button
            type="button"
            aria-pressed={!touch}
            onClick={() => setChoice(false)}
          >
            {t("controlsKeyboard")}
          </button>
          <button
            type="button"
            aria-pressed={touch}
            onClick={() => setChoice(true)}
          >
            {t("controlsTouch")}
          </button>
        </div>
      </div>
      <ul className={styles.controls} hidden={touch}>
        {keyboard.map(({ action, keys }) => (
          <li key={action}>
            <span className={styles.keys}>
              {keys.length ? (
                <>
                  {keys.map(([dir]) => (
                    <kbd key={dir} aria-label={t(dir)}>
                      <ArrowIcon dir={dir} />
                    </kbd>
                  ))}
                  <span>/</span>
                  {keys.map(([, letter]) => (
                    <kbd key={letter}>{letter}</kbd>
                  ))}
                </>
              ) : (
                <kbd>R</kbd>
              )}
            </span>
            {t(action)}
          </li>
        ))}
      </ul>
      <ul className={styles.controls} hidden={!touch}>
        <li>
          <span className={styles.keys}>
            <kbd aria-label={t("left")}>
              <ArrowIcon dir="left" />
            </kbd>
            <kbd aria-label={t("right")}>
              <ArrowIcon dir="right" />
            </kbd>
          </span>
          {t("controlsTouchLanes")}
        </li>
        <li>
          <kbd>⚡</kbd>
          {t("controlsTouchSprint")}
        </li>
        <li>
          <kbd>👆</kbd>
          {t("controlsTouchRestart")}
        </li>
      </ul>
    </section>
  );
}
