"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { PlayerAvatar } from "@/components/common/player-avatar/player-avatar";
import { RunnerSprite } from "@/components/common/runner-sprite/runner-sprite";
import { StartingLine } from "@/components/landing/starting-line";
import { CHARACTERS, getCharacter } from "@/lib/game/characters";
import { useHostAvatars } from "@/lib/hooks/use-host-avatars";
import { searchMatches } from "@/lib/multiplayer/discovery";
import { CloseIcon, SearchIcon } from "@/components/icons";
import { Button } from "@/components/ui/button/button";
import { Modal } from "@/components/ui/modal";
import { useMatchDiscovery } from "@/lib/hooks/use-match-discovery";
import { useOnlineStatus } from "@/lib/hooks/useOnlineStatus";
import { MAX_PLAYERS } from "@/lib/multiplayer/types";
import { shortPubkey } from "@/lib/utils";
import styles from "./match-browser.module.scss";

/**
 * Lobby home: host a new match, or join an open one discovered on the relays.
 * Bypassed when arriving via an invite link (the parent jumps straight in).
 */
export function MatchBrowser({
  onHost,
  onJoin,
  onPractice,
}: {
  /** Host a new match, optionally labelled so players can find it. */
  onHost: (raceName?: string) => void;
  onJoin: (matchId: string, host: string) => void;
  /** Start a solo practice race (no match, never counts for the ranking). */
  onPractice?: () => void;
}) {
  const t = useTranslations("play.browser");

  // Multiplayer needs the Nostr relays; offline we disable hosting/joining and
  // steer the player to practice (which runs entirely client-side).
  const online = useOnlineStatus();
  const { matches, loading, refresh } = useMatchDiscovery(online);
  const pictures = useHostAvatars(online ? matches : []);
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const searchButton = useRef<HTMLButtonElement>(null);
  const results = searchMatches(matches, query);
  function closeSearch() {
    setSearching(false);
    setQuery("");
    searchButton.current?.focus();
  }
  // The race name is asked for in a prompt opened by "Create race" — not shown
  // inline upfront — so the browser stays focused on choosing what to play.
  const [naming, setNaming] = useState(false);
  const [raceName, setRaceName] = useState("");

  const submitHost = () => {
    if (!online) return;
    setNaming(false);
    onHost(raceName.trim() || undefined);
  };

  return (
    <section className={styles.browser}>
      <header className={styles.hero}>
        <div className={styles.copy}>
          <h1>{t("title")}</h1>
          <p>{t("subtitle")}</p>
          <div className={styles.actions}>
            <Button
              type="button"
              onClick={() => setNaming(true)}
              disabled={!online}
            >
              <span aria-hidden="true">+</span>
              {t("host")}
            </Button>
            {onPractice && (
              <Button type="button" variant="ghost" onClick={onPractice}>
                {t("practice")}
              </Button>
            )}
          </div>
        </div>
        <StartingLine compact />
      </header>

      {naming && (
        <Modal
          title={t("nameTitle")}
          onClose={() => setNaming(false)}
          size="sm"
        >
          <form
            className={styles.nameForm}
            onSubmit={(e) => {
              e.preventDefault();
              submitHost();
            }}
          >
            <label className={styles.nameField}>
              <span className={styles.nameLabel}>{t("nameLabel")}</span>
              <input
                type="text"
                className={styles.nameInput}
                value={raceName}
                onChange={(e) => setRaceName(e.target.value)}
                placeholder={t("namePlaceholder")}
                maxLength={80}
                autoFocus
              />
            </label>
            <Button type="submit" size="lg" disabled={!online}>
              {t("nameConfirm")}
            </Button>
          </form>
        </Modal>
      )}

      <div className={styles.list}>
        <div className={styles.heading}>
          <h2 aria-live="polite">
            {t("openMatches")}
            {online && !loading && <span>{results.length}</span>}
          </h2>
          <Button
            ref={searchButton}
            type="button"
            size="sm"
            variant="ghost"
            disabled={!online}
            aria-expanded={searching && online}
            onClick={() => {
              if (searching) closeSearch();
              else {
                setSearching(true);
                refresh();
              }
            }}
          >
            {searching && online ? (
              <CloseIcon size={16} />
            ) : (
              <SearchIcon size={16} />
            )}
            {t(searching && online ? "closeSearch" : "search")}
          </Button>
        </div>
        {searching && online && (
          <form
            role="search"
            className={styles.search}
            onSubmit={(e) => {
              e.preventDefault();
              refresh();
            }}
          >
            <input
              type="search"
              autoFocus
              maxLength={80}
              value={query}
              placeholder={t("placeholder")}
              aria-label={t("placeholder")}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.preventDefault();
                  closeSearch();
                }
              }}
            />
            <Button type="submit" variant="ghost" size="sm" disabled={loading}>
              {t("refresh")}
            </Button>
          </form>
        )}
        {!online || !results.length ? (
          <div className={styles.note} role="status">
            <RunnerSprite
              character={getCharacter("trex")}
              idle={!online || !loading}
            />
            <strong>
              {t(
                !online
                  ? "offlineEmpty"
                  : loading
                    ? "loading"
                    : matches.length
                      ? "noResults"
                      : "empty"
              )}
            </strong>
            {!online ? (
              <p>{t("offlineNote")}</p>
            ) : (
              !loading &&
              (matches.length ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={closeSearch}
                >
                  {t("clear")}
                </Button>
              ) : (
                <p>{t("emptyHint")}</p>
              ))
            )}
          </div>
        ) : (
          <ul className={styles.matches}>
            {results.map((m) => {
              const name = m.hostName?.trim() || shortPubkey(m.host);
              const title = m.raceName?.trim();
              const character = CHARACTERS.find(
                (c) => c.startLane === m.hostLane
              );
              return (
                <li key={m.matchId} className={styles.match}>
                  <div className={styles.identity}>
                    <PlayerAvatar name={name} url={pictures[m.host]} />
                    {character && (
                      <div className={styles.badge}>
                        <RunnerSprite idle character={character} />
                      </div>
                    )}
                  </div>
                  <div className={styles.info}>
                    <h3 dir="auto">{title || name}</h3>
                    {title && <span>{t("hostedBy", { host: name })}</span>}
                  </div>
                  <div className={styles.count}>
                    <span className={styles.slots} aria-hidden="true">
                      {Array.from({ length: MAX_PLAYERS }, (_, i) => (
                        <i key={i} data-taken={i < m.players} />
                      ))}
                    </span>
                    <span>
                      {t("players", { count: m.players, max: MAX_PLAYERS })}
                    </span>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="success"
                    aria-label={t("join") + " · " + (title || name)}
                    onClick={() => onJoin(m.matchId, m.host)}
                  >
                    {t("join")}
                  </Button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

export default MatchBrowser;
