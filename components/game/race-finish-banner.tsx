"use client";

import { useTranslations } from "next-intl";
import { PlayerAvatar } from "@/components/common/player-avatar/player-avatar";
import { usePlayerAvatars } from "@/lib/hooks/use-player-avatars";
import { useCountdown } from "@/lib/hooks/use-countdown";
import { shortPubkey, cn } from "@/lib/utils";
import type { MatchSnapshot } from "@/lib/multiplayer/types";
import styles from "./race-finish-banner.module.scss";

export function RaceFinishBanner({ snapshot }: { snapshot: MatchSnapshot }) {
  const t = useTranslations("play");
  const first = Object.values(snapshot.finishes).sort(
    (a, b) => a.finishTime - b.finishTime
  )[0];
  const pictures = usePlayerAvatars(first ? [first.pubkey] : []);
  const name =
    first &&
    (snapshot.players.find((p) => p.pubkey === first.pubkey)?.name?.trim() ||
      shortPubkey(first.pubkey));
  if (!first || snapshot.finishGraceUntil === null)
    return (
      <div className={styles.banner}>
        <span className={styles.name}>{snapshot.raceName || t("phase")}</span>
      </div>
    );
  return (
    <FinishClock
      key={snapshot.finishGraceUntil}
      name={name}
      picture={pictures[first.pubkey]}
      until={snapshot.finishGraceUntil}
    />
  );
}

function FinishClock({
  name,
  picture,
  until,
}: {
  name: string;
  picture?: string;
  until: number;
}) {
  const t = useTranslations("play");
  const seconds = useCountdown(until);
  const urgent = seconds !== null && seconds <= 5;
  return (
    <div className={cn(styles.banner, urgent && styles.urgent)}>
      <PlayerAvatar name={name} url={picture} />
      <span className={styles.name} title={name}>
        <bdi>{name}</bdi>
      </span>
      <span role="status">
        {t(urgent ? "race.lastCall" : "race.firstFinisher")}
      </span>
      <strong role="timer">{seconds} s</strong>
    </div>
  );
}
