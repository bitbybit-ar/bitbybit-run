"use client";

import { useFormatter, useTranslations } from "next-intl";
import { Skyline } from "@/components/common/skyline";
import { RunnerSprite } from "@/components/common/runner-sprite/runner-sprite";
import type { Character } from "@/lib/game/characters";
import { Confetti } from "./confetti";
import styles from "./finish-scene.module.scss";

export function useRaceTime() {
  const format = useFormatter();
  return (seconds: number) =>
    format.number(seconds, {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }) + " s";
}

type Props = {
  title: string;
  character?: Character;
  time?: string;
  points?: number;
  celebrate?: boolean;
};

export function FinishScene({
  title,
  character,
  time,
  points,
  celebrate,
}: Props) {
  const t = useTranslations("play.results");
  return (
    <div className={styles.scene}>
      <Skyline className={styles.city} />
      {celebrate && <Confetti />}
      <div className={styles.portrait}>
        {character && <RunnerSprite character={character} />}
      </div>
      <div className={styles.sign} role="status">
        <h2 key={title}>{title}</h2>
        {time && (
          <span>
            {time}
            {points != null && <> · {t("score", { points })}</>}
          </span>
        )}
      </div>
    </div>
  );
}
