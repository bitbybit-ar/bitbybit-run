"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button/button";
import { RunnerSprite } from "@/components/common/runner-sprite/runner-sprite";
import { CHARACTERS } from "@/lib/game/characters";
import { usePlayerAvatars } from "@/lib/hooks/use-player-avatars";
import { shortPubkey } from "@/lib/utils";
import { finishRows } from "@/lib/multiplayer/finish-view";
import type { MatchSnapshot } from "@/lib/multiplayer/types";
import { ZapWinner } from "./zap-winner";
import { FinishScene, useRaceTime } from "./finish-scene";
import { MatchWaiting } from "./match-waiting";
import { RaceStandings } from "./race-standings";
import styles from "./match-results.module.scss";

export function MatchResults({
  snapshot,
  selfPubkey,
  selfAvatar,
  onPlayAgain,
}: {
  snapshot: MatchSnapshot;
  selfPubkey: string;
  selfAvatar?: string | null;
  onPlayAgain?: () => void;
}) {
  const t = useTranslations("play");
  const formatTime = useRaceTime();
  const final = snapshot.status === "finished";
  const standings = finishRows(snapshot);
  const pictures = usePlayerAvatars(
    standings
      .map((s) => s.pubkey)
      .filter((key) => key !== selfPubkey || !selfAvatar)
  );
  const rows = standings.map((s) => {
    const mine = s.pubkey === selfPubkey;
    return {
      ...s,
      mine,
      name: s.seat?.name?.trim() || shortPubkey(s.pubkey),
      avatarUrl: mine && selfAvatar ? selfAvatar : pictures[s.pubkey],
      character: CHARACTERS.find((c) => c.startLane === s.seat?.lane),
      time: s.seconds === null ? undefined : formatTime(s.seconds),
    };
  });
  const self = rows.find((r) => r.mine);
  const leader = rows[0]?.finishTime != null ? rows[0] : undefined;
  const featured = final ? leader : self;
  const title = final
    ? leader?.mine
      ? t("results.youWon")
      : leader
        ? t("results.winner", { name: leader.name })
        : t("results.title")
    : t(leader?.mine ? "waiting.leading" : "waiting.finished");
  const replayVariant = leader?.mine ? "primary" : "ghost";
  const phase = t(final ? "results.title" : "waiting.live");
  const actions = (
    <div className={styles.actions}>
      <Button href={{ pathname: "/leaderboard" }} variant="ghost">
        {t("results.toLeaderboard")}
      </Button>
      {onPlayAgain ? (
        <Button type="button" onClick={onPlayAgain} variant={replayVariant}>
          {t("results.playAgain")}
        </Button>
      ) : (
        <Button href={{ pathname: "/play" }} variant={replayVariant}>
          {t("results.playAgain")}
        </Button>
      )}
    </div>
  );
  return (
    <section className={styles.results}>
      <header className={styles.heading}>
        <h1>{snapshot.raceName || phase}</h1>
        {snapshot.raceName && <span>{phase}</span>}
      </header>
      <div className={styles.postcard}>
        <div>
          <FinishScene
            title={title}
            character={featured?.character}
            time={featured?.time}
            points={final ? featured?.points : undefined}
            celebrate={leader?.mine}
          />
          {leader && self?.state === "dnf" && (
            <p className={styles.timedOut}>
              {t("results.timedOut", { winner: leader.name })}
            </p>
          )}
        </div>
        <RaceStandings rows={rows} final={final} />
        {!final ? (
          <MatchWaiting
            key={snapshot.finishGraceUntil}
            leading={!!leader?.mine}
            until={snapshot.finishGraceUntil}
          />
        ) : leader && !leader.mine ? (
          <ZapWinner
            key={leader.pubkey}
            winnerPubkey={leader.pubkey}
            winnerName={leader.name}
            avatarUrl={leader.avatarUrl}
          />
        ) : (
          <aside className={styles.victory}>
            {leader && (
              <>
                <RunnerSprite character={leader.character} idle />
                <h2>{t("results.youWon")}</h2>
                <strong>{t("results.score", { points: leader.points })}</strong>
              </>
            )}
            {actions}
          </aside>
        )}
      </div>
      {final && leader && !leader.mine && actions}
    </section>
  );
}
