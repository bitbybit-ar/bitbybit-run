"use client";

import { useState, type CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { PlayerAvatar } from "@/components/common/player-avatar/player-avatar";
import { RunnerSprite } from "@/components/common/runner-sprite/runner-sprite";
import { CheckIcon, CopyIcon } from "@/components/icons";
import { Button } from "@/components/ui/button/button";
import { CHARACTERS, type CharacterId } from "@/lib/game/characters";
import { MAX_PLAYERS } from "@/lib/multiplayer/types";
import { cn } from "@/lib/utils";
import { PlayerCount } from "./player-count";
import styles from "./character-select.module.scss";

export interface LobbyOccupant {
  name: string;
  avatarUrl?: string | null;
  isCurrentUser?: boolean;
}

interface CharacterSelectProps {
  occupants: Partial<Record<CharacterId, LobbyOccupant>>;
  playerCount: number;
  mode: "practice" | "create" | "host" | "guest";
  raceName?: string;
  onClaim: (id: CharacterId) => void;
  onAction?: () => void;
  onBack?: () => void;
  canStart?: boolean;
  inviteUrl?: string;
  notice?: string;
}

function InviteButton({ url }: { url: string }) {
  const t = useTranslations("play.lobby");
  const [result, setResult] = useState<"copy" | "copied" | "manual">("copy");

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setResult("copied");
    } catch {
      setResult("manual");
    }
  }

  return result === "manual" ? (
    <label className={styles.manual}>
      {t("manual")}
      <input
        readOnly
        value={url}
        autoFocus
        onFocus={(e) => e.currentTarget.select()}
      />
    </label>
  ) : (
    <Button type="button" variant="ghost" onClick={copy}>
      {result === "copied" ? <CheckIcon size={17} /> : <CopyIcon size={17} />}
      <span aria-live="polite">{t(result)}</span>
    </Button>
  );
}

export function CharacterSelect({
  occupants,
  playerCount,
  mode,
  raceName,
  onClaim,
  onAction,
  onBack,
  canStart = true,
  inviteUrl,
  notice,
}: CharacterSelectProps) {
  const t = useTranslations("play");
  const selected = CHARACTERS.find((c) => occupants[c.id]?.isCurrentUser);
  const practice = mode === "practice";
  const action = {
    create: t("lobby.createRace"),
    host: t("lobby.startRace"),
    practice: t("browser.practice"),
  };
  const hint = {
    create: t("lobby.shareHint"),
    guest: t("lobby.waitingHost"),
    host: t("lobby.autoStart", { max: MAX_PLAYERS }),
    practice: t("lobby.practiceHint"),
  };

  return (
    <section className={styles.select}>
      <header className={styles.header}>
        <div>
          {!practice && (
            <div className={styles.role}>
              {raceName && (
                <>
                  <bdi>{raceName}</bdi> ·{" "}
                </>
              )}
              {t(mode === "guest" ? "lobby.guest" : "lobby.host")}
            </div>
          )}
          <h1>{t("choose")}</h1>
          <p>{t(practice ? "lobby.practiceInfo" : "lobby.laneInfo")}</p>
        </div>
        {!practice && (
          <PlayerCount count={playerCount} className={styles.counter} />
        )}
      </header>
      <ul className={styles.cards}>
        {CHARACTERS.map((c) => {
          const occupant = occupants[c.id];
          const mine = !!occupant?.isCurrentUser;
          const taken = !!occupant && !mine;
          const lane = c.startLane + 1;
          const label = mine
            ? t("lobby.you")
            : (occupant?.name ?? t("lobby.waiting"));
          return (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => {
                  if (!mine) onClaim(c.id);
                }}
                disabled={taken}
                aria-pressed={mine}
                aria-label={[c.label, t("lobby.lane", { lane }), label].join(
                  ", "
                )}
                className={cn(styles.card, mine && styles.mine)}
                style={{ "--lane-color": c.laneColor } as CSSProperties}
              >
                <span
                  aria-hidden="true"
                  className={styles.picture}
                  data-number={String(lane).padStart(2, "0")}
                >
                  <span className={styles.bib}>{lane}</span>
                  {mine && (
                    <span className={styles.check}>
                      <CheckIcon size={18} />
                    </span>
                  )}
                  <RunnerSprite
                    character={c}
                    facing="front"
                    idle={!mine}
                    className={styles.runner}
                  />
                </span>
                <span className={styles.caption}>
                  <strong>{c.label}</strong>
                  <span className={styles.owner}>
                    {occupant && (
                      <PlayerAvatar
                        name={occupant.name}
                        url={occupant.avatarUrl}
                      />
                    )}
                    <bdi title={occupant?.name}>{label}</bdi>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className={styles.bottom}>
        <div role="status" className={styles.status}>
          {selected ? (
            <strong>
              {selected.label}{" "}
              <span>· {t("lobby.lane", { lane: selected.startLane + 1 })}</span>
            </strong>
          ) : (
            <strong>{t("lobby.claimHint")}</strong>
          )}
          {notice ? (
            <p className={styles.notice}>{notice}</p>
          ) : (
            selected && <p>{hint[mode]}</p>
          )}
        </div>
        <div className={styles.actions}>
          {onBack && (
            <Button type="button" variant="ghost" onClick={onBack}>
              {t("lobby.back")}
            </Button>
          )}
          {mode === "host" && inviteUrl && <InviteButton url={inviteUrl} />}
          {mode !== "guest" && (
            <Button
              type="button"
              disabled={!selected || (mode === "host" && !canStart)}
              onClick={onAction}
            >
              {action[mode]}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

export default CharacterSelect;
