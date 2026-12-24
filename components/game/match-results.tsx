"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button/button";
import { RankingTable } from "@/components/leaderboard/ranking-table";
import { RunnerSprite } from "@/components/common/runner-sprite/runner-sprite";
import { PlayerAvatar } from "@/components/common/player-avatar/player-avatar";
import { CHARACTERS } from "@/lib/game/characters";
import { usePlayerAvatars } from "@/lib/hooks/use-player-avatars";
import { ZapWinner } from "./zap-winner";
import { shortPubkey } from "@/lib/utils";
import type { MatchSnapshot } from "@/lib/multiplayer/types";
import styles from "./match-results.module.scss";

/**
 * End-of-match standings — shown once every runner has finished. Reuses the
 * global leaderboard's <RankingTable> so the two rankings look identical:
 * podium-colored rank badges, player chips, right-aligned numeric columns
 * (here: race time + points). The local player's row is highlighted.
 */
export function MatchResults({
  snapshot,
  selfPubkey,
  selfAvatar,
  onPlayAgain,
}: {
  snapshot: MatchSnapshot;
  selfPubkey: string;
  selfAvatar?: string | null;
  /** Reset the match and return to the lobby browser to host/join a new one.
   *  A plain link to /play wouldn't re-mount this already-mounted route. */
  onPlayAgain?: () => void;
}) {
  const t = useTranslations("play.results");

  const pictures = usePlayerAvatars(
    snapshot.standings
      .map((s) => s.pubkey)
      .filter((key) => key !== selfPubkey || !selfAvatar)
  );
  const seats = new Map(snapshot.players.map((p) => [p.pubkey, p]));
  const startAt = snapshot.startAt;

  const rows = snapshot.standings.map((s) => {
    const seat = seats.get(s.pubkey);
    const finished = s.finishTime != null && startAt != null;
    // A non-finisher who announced they left reads as "left"; otherwise the
    // grace timeout caught them mid-race → "DNF".
    const time = finished
      ? `${((s.finishTime! - startAt!) / 1000).toFixed(1)}s`
      : seat?.left
        ? t("left")
        : t("dnf");
    return {
      key: s.pubkey,
      avatarUrl:
        s.pubkey === selfPubkey && selfAvatar ? selfAvatar : pictures[s.pubkey],
      name: seat?.name?.trim() || shortPubkey(s.pubkey),
      values: [time, s.points],
      isCurrentUser: s.pubkey === selfPubkey,
    };
  });

  const winner =
    snapshot.standings[0]?.finishTime != null ? rows[0] : undefined;
  const character =
    winner &&
    CHARACTERS.find((c) => c.startLane === seats.get(winner.key)?.lane);
  const timedOut =
    winner &&
    !winner.isCurrentUser &&
    !snapshot.finishes[selfPubkey] &&
    !seats.get(selfPubkey)?.left;
  const showZap = winner && !winner.isCurrentUser;
  const replayVariant = showZap ? "ghost" : "primary";

  return (
    <section className={styles.results}>
      <header className={styles.heading}>
        <h1>{snapshot.raceName || t("title")}</h1>
        {snapshot.raceName && <span>{t("title")}</span>}
      </header>
      <div className={styles.postcard}>
        {winner && (
          <div>
            <div className={styles.winner}>
              {character && (
                <div className={styles.portrait}>
                  <RunnerSprite character={character} />
                </div>
              )}
              <div className={styles.summary}>
                <h2>
                  {winner.isCurrentUser
                    ? t("youWon")
                    : t("winner", { name: winner.name })}
                </h2>
                <div className={styles.stats}>
                  <PlayerAvatar name={winner.name} url={winner.avatarUrl} />
                  {winner.values[0]} ·{" "}
                  {t("score", { points: winner.values[1] })}
                </div>
              </div>
            </div>
            {timedOut && (
              <p className={styles.timedOut}>
                {t("timedOut", { winner: winner.name })}
              </p>
            )}
          </div>
        )}
        <div className={styles.standings}>
          <RankingTable
            compact
            rankLabel={t("rank")}
            playerLabel={t("player")}
            columns={[{ label: t("time") }, { label: t("points") }]}
            rows={rows}
          />
        </div>
        {showZap && (
          <ZapWinner
            key={winner.key}
            winnerPubkey={winner.key}
            winnerName={winner.name}
            avatarUrl={winner.avatarUrl}
          />
        )}
      </div>
      <div className={styles.actions}>
        <Button href={{ pathname: "/leaderboard" }} variant="ghost">
          {t("toLeaderboard")}
        </Button>
        {onPlayAgain ? (
          <Button type="button" onClick={onPlayAgain} variant={replayVariant}>
            {t("playAgain")}
          </Button>
        ) : (
          <Button href={{ pathname: "/play" }} variant={replayVariant}>
            {t("playAgain")}
          </Button>
        )}
      </div>
    </section>
  );
}

export default MatchResults;
