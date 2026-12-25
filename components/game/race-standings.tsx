"use client";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { PlayerAvatar } from "@/components/common/player-avatar/player-avatar";
import { RunnerSprite } from "@/components/common/runner-sprite/runner-sprite";
import type { Character } from "@/lib/game/characters";
import type { finishRows } from "@/lib/multiplayer/finish-view";
import { cn } from "@/lib/utils";
import styles from "./race-standings.module.scss";

type Row = ReturnType<typeof finishRows>[number] & {
  name: string;
  avatarUrl?: string | null;
  character?: Character;
  time?: string;
  mine: boolean;
};

export function RaceStandings({
  rows,
  final,
}: {
  rows: Row[];
  final: boolean;
}) {
  const t = useTranslations("play");
  const reduce = useReducedMotion();
  return (
    <ol
      className={styles.board}
      aria-label={t(final ? "results.title" : "waiting.live")}
    >
      {rows.map((row, i) => {
        const racing = row.state === "racing";
        const status =
          row.time ??
          (racing
            ? row.percent + " %"
            : row.state === "left"
              ? t("results.left")
              : row.state === "dnf"
                ? t("results.dnf")
                : t("waiting.crossed"));
        return (
          <motion.li
            key={row.pubkey}
            layout={reduce ? false : "position"}
            transition={{ layout: { duration: 0.32, ease: "easeOut" } }}
            aria-current={row.mine || undefined}
            className={cn(
              row.mine && styles.mine,
              (row.state === "left" || row.state === "dnf") && styles.stopped
            )}
            style={
              {
                "--progress": row.percent + "%",
                "--tone": row.character?.laneColor,
              } as CSSProperties
            }
          >
            <div className={styles.info}>
              <PlayerAvatar name={row.name} url={row.avatarUrl} />
              <span className={styles.place}>{i + 1}º</span>
              <bdi title={row.name}>{row.name}</bdi>
              {row.mine && (
                <span className={styles.you}>· {t("lobby.you")}</span>
              )}
              <span className={styles.value}>{status}</span>
              {final && (
                <span className={styles.points}>
                  {t("results.score", { points: row.points })}
                </span>
              )}
            </div>
            <div className={styles.lane} aria-hidden="true">
              {row.character && (
                <RunnerSprite
                  character={row.character}
                  idle={!racing}
                  className={styles.runner}
                />
              )}
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
