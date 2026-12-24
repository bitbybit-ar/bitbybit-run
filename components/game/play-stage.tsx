"use client";
import { track, trackRoom } from "@/lib/analytics";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { GameHeader } from "./game-header/game-header";
import { GameCanvas } from "./game-canvas";
import { GameControls } from "./game-controls";
import { RunnerLobby, LobbyAlreadyStarted } from "./runner-lobby";
import { MatchBrowser } from "./match-browser";
import { MatchResults } from "./match-results";
import { MatchWaiting } from "./match-waiting";
import { RaceFinishBanner } from "./race-finish-banner";
import { MatchProvider, useMatchContext } from "./match-provider";
import { InterstitialAd } from "./interstitial-ad";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button/button";
import { useSignerContext } from "@/lib/contexts/signer-context";
import { useActiveMatch } from "@/lib/contexts/active-match-context";
import { postMatchResult } from "@/lib/multiplayer/persist-result";
import type { SignerHandle } from "@/lib/nostr/signers";
import {
  CHARACTERS,
  getCharacter,
  type CharacterId,
} from "@/lib/game/characters";
import styles from "./play-stage.module.scss";

type FinishResult = { time: number; points: number };

// The play flow lives on a single route; each screen reflects itself in the
// `?stage=` query param so the URL says where you are (shareable, and the back
// button lands somewhere meaningful) without splitting /play into sub-routes.
type PlayStageName =
  | "browser"
  | "practice"
  | "lobby"
  | "race"
  | "waiting"
  | "results";

/**
 * Mirror the active stage into `?stage=` on the current URL. Write-only: we
 * reflect state into the URL, never read it back to drive navigation, so a live
 * match (and its client) is never re-created by a URL change. `replaceState`
 * keeps it off the history stack (no Back-button churn mid-race) and preserves
 * every other param — the locale prefix and the `?m=&h=` invite link included.
 * `null` means "this component doesn't own the stage right now" (no write).
 */
function useStageUrl(stage: PlayStageName | null) {
  useEffect(() => {
    if (!stage || typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (url.searchParams.get("stage") === stage) return;
    url.searchParams.set("stage", stage);
    window.history.replaceState(window.history.state, "", url.toString());
  }, [stage]);
}

// Lets the active solo view (LocalStage) tell the page header it's a practice
// run, so the title reads "Practice" instead of "Multiplayer race". Everything
// else (browser, lobby, real race) leaves it false.
const SetPracticeContext = createContext<(on: boolean) => void>(() => {});

/**
 * Play flow. Normal mode: pick a character, then race. Demo mode: skip the
 * picker (Sprinter only) and, on crossing the finish line, invite the player to
 * sign in to compete for zaps.
 */
type CurrentUser = { name: string; avatarUrl?: string | null };

export function PlayStage({
  demo = false,
  currentUser,
}: {
  demo?: boolean;
  currentUser?: CurrentUser;
}) {
  if (demo) return <DemoStage />;
  return <CompetitiveStage currentUser={currentUser ?? { name: "Player" }} />;
}

/**
 * Competitive flow. With a live signer we host (or join, via an invite link)
 * a real match; without one (nsec / NIP-46 reload) we fall back to a local
 * single-player lobby so play still works.
 */
function CompetitiveStage({ currentUser }: { currentUser: CurrentUser }) {
  const { signer, session, sessionLoading, signerLoading } = useSignerContext();
  const t = useTranslations("play");
  // Flipped on by LocalStage while a solo practice run is mounted, so the
  // header swaps "Multiplayer race" → "Practice".
  const [practice, setPractice] = useState(false);

  let content: ReactNode;
  // The extension signer attaches asynchronously after a reload. Until that
  // settles, don't decide between competitive and the solo fallback — otherwise
  // a logged-in user (or someone opening an invite link) flashes into a lonely
  // practice race before their signer is ready.
  if (sessionLoading || signerLoading) {
    content = <p className={styles.loading}>{t("loading")}</p>;
  } else if (signer && session?.pubkey) {
    content = (
      <SignedInStage
        currentUser={currentUser}
        signer={signer}
        pubkey={session.pubkey}
      />
    );
  } else if (session?.pubkey) {
    // Logged in but no in-memory signer — an nsec/NIP-46 user who reloaded
    // (their key doesn't survive like an extension does), or an extension
    // that's gone. Offer to reconnect so they can race, instead of silently
    // dropping to solo.
    content = <ReconnectStage currentUser={currentUser} />;
  } else {
    // No session at all (the /play page server-guards this, so effectively only
    // a torn-down session) → plain solo.
    content = <LocalStage currentUser={currentUser} />;
  }

  return (
    <>
      <GameHeader phase={practice ? t("practicePhase") : t("phase")} />
      <div className={styles.stage}>
        <SetPracticeContext.Provider value={setPractice}>
          {content}
        </SetPracticeContext.Provider>
      </div>
    </>
  );
}

/**
 * Logged in, but the signer isn't in memory (nsec/NIP-46 after a reload, or a
 * missing extension). Prompt a re-attach via the shared re-sign modal — on
 * success the context signer updates and this swaps to the competitive flow,
 * carrying any invite-link `?m=` into the join. A solo-practice escape hatch is
 * offered for anyone who doesn't want to reconnect.
 */
function ReconnectStage({ currentUser }: { currentUser: CurrentUser }) {
  const { requestReSignIn } = useSignerContext();
  const t = useTranslations("play");
  const [practice, setPractice] = useState(false);
  const [busy, setBusy] = useState(false);

  if (practice) {
    return (
      <LocalStage
        currentUser={currentUser}
        onLeave={() => setPractice(false)}
      />
    );
  }

  const reconnect = async () => {
    setBusy(true);
    try {
      // Resolves once the modal attaches a matching signer; the context update
      // re-renders CompetitiveStage into SignedInStage and unmounts this.
      await requestReSignIn();
    } catch {
      // Cancelled or failed — stay on the prompt.
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={styles.reconnect}>
      <p className={styles.reconnectTitle}>{t("reconnect.title")}</p>
      <p className={styles.reconnectText}>{t("reconnect.text")}</p>
      <div className={styles.reconnectActions}>
        <Button type="button" size="lg" onClick={reconnect} disabled={busy}>
          {t("reconnect.cta")}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={() => setPractice(true)}
        >
          {t("reconnect.practice")}
        </Button>
      </div>
    </div>
  );
}

type Target = {
  matchId: string;
  isHost: boolean;
  host: string;
  /** Optional host-supplied race label (host only). */
  raceName?: string;
};

/**
 * Resolve which match to enter. An invite link (`?m=&h=`) jumps straight in;
 * otherwise we show the lobby browser to host a new match or join an open one.
 * The target is stable once chosen so the match client isn't re-created.
 */
function SignedInStage({
  currentUser,
  signer,
  pubkey,
}: {
  currentUser: CurrentUser;
  signer: SignerHandle;
  pubkey: string;
}) {
  // Freeze the signer for this stage's lifetime. `useMatch` re-inits the live
  // MatchClient whenever the signer identity changes, so a later context swap
  // (e.g. an auto-reattach producing a fresh handle) would tear down and reset
  // a running match. The first captured handle keeps signing — extension,
  // bunker, and nsec all stay valid in memory for the session.
  const signerRef = useRef(signer);
  const stableSigner = signerRef.current;

  const params = useSearchParams();
  const joinId = params.get("m");
  const joinHost = params.get("h");
  // The host role follows identity, not the entry path: if the match's host is
  // me (re-opening my own invite link, or rejoining my own match from the
  // browser) I'm still the host — otherwise a creator who navigated away and
  // came back would land as a non-host and nobody could start the race.
  const [target, setTarget] = useState<Target | null>(() =>
    joinId
      ? { matchId: joinId, isHost: joinHost === pubkey, host: joinHost ?? "" }
      : null
  );
  // Solo practice from the races browser — a real (no-net) single-player race
  // that never persists to the leaderboard. Separate from `target` (a match).
  const [practice, setPractice] = useState(false);

  // Own the "browser" stage only; practice (LocalStage) and a live match
  // (LobbyAndRace) reflect their own finer-grained stages.
  useStageUrl(!target && !practice ? "browser" : null);

  if (practice) {
    return (
      <LocalStage
        currentUser={currentUser}
        onLeave={() => setPractice(false)}
      />
    );
  }

  if (!target) {
    return (
      <MatchBrowser
        onHost={(raceName) =>
          setTarget({
            matchId: `bbr-${pubkey.slice(0, 8)}-${Date.now()}`,
            isHost: true,
            host: pubkey,
            raceName,
          })
        }
        onJoin={(matchId, host) =>
          setTarget({ matchId, isHost: host === pubkey, host })
        }
        onPractice={() => setPractice(true)}
      />
    );
  }

  return (
    <MatchProvider
      signer={stableSigner}
      pubkey={pubkey}
      matchId={target.matchId}
      isHost={target.isHost}
      host={target.host}
      raceName={target.raceName}
    >
      <LobbyAndRace currentUser={currentUser} onLeave={() => setTarget(null)} />
    </MatchProvider>
  );
}

/** Inside a live match: show the lobby until the host starts (status leaves
 *  "waiting"), then the race. The same client drives both. */
function LobbyAndRace({
  currentUser,
  onLeave,
}: {
  currentUser: CurrentUser;
  onLeave?: () => void;
}) {
  const match = useMatchContext();
  const [selectedId, setSelectedId] = useState<CharacterId>("default");
  usePersistOnFinish(match);

  const snap = match.snapshot;
  const status = snap?.status ?? "waiting";
  const selfPubkey = match.selfPubkey;
  // Have I taken a seat in this match? (Computed before the early returns so the
  // leave-guard effect below sees it in every branch.)
  const seat = snap?.players.find((p) => p.pubkey === selfPubkey);
  const amInRoster = !!seat && !seat.left;
  const character =
    CHARACTERS.find((c) => c.startLane === seat?.lane) ??
    getCharacter(selectedId);

  // Warn before navigating away once I'm in an abandonable match (seat taken
  // and not yet resolved) — leaving strands or DNFs the others. Lifted off once
  // the match finishes (results are safe to leave) or on unmount.
  const { setActive } = useActiveMatch();
  const guardLeave = amInRoster && status !== "finished";
  useEffect(() => {
    setActive(guardLeave);
    return () => setActive(false);
  }, [guardLeave, setActive]);

  // Only hand the scene a live net when there's company on the track —
  // otherwise a solo host would get MP behavior (lonely minimap, no restart).
  const multiplayer = (snap?.players.length ?? 0) > 1;
  // I've crossed but others may still be racing.
  const selfFinished = !!selfPubkey && !!snap?.finishes[selfPubkey];

  const roomId = match.matchId;
  useEffect(() => {
    if (!amInRoster || !roomId) return;
    trackRoom(roomId, match.isHost, multiplayer, status !== "waiting");
    if (match.isHost && multiplayer && status === "playing")
      track("room_started", roomId);
  }, [amInRoster, roomId, match.isHost, multiplayer, status]);

  // Reflect the match sub-stage in the URL (mirrors the render branches below).
  useStageUrl(
    status === "waiting"
      ? "lobby"
      : !amInRoster
        ? // Latecomer to an already-started (or finished) match: not racing.
          status === "finished"
          ? "results"
          : "lobby"
        : status === "finished" && multiplayer
          ? "results"
          : selfFinished && multiplayer
            ? "waiting"
            : "race"
  );

  if (status === "waiting") {
    return (
      <RunnerLobby
        currentUser={currentUser}
        onClaim={setSelectedId}
        onLeave={onLeave}
      />
    );
  }

  // Past the lobby. If I never took a seat, I'm a latecomer arriving at a match
  // that already started (or finished) — joining in-progress isn't allowed, and
  // crucially this stops a returning player from re-creating/restarting it.
  if (!amInRoster) {
    return (
      <LobbyAlreadyStarted onBack={onLeave} finished={status === "finished"} />
    );
  }

  // The match ends only once every runner has crossed (or the grace timeout
  // fires) → everyone sees the standings (multiplayer only). A reconnecting
  // player lands here too.
  if (status === "finished" && multiplayer && snap && selfPubkey) {
    return (
      <MatchResults
        selfAvatar={currentUser.avatarUrl}
        snapshot={snap}
        selfPubkey={selfPubkey}
        onPlayAgain={onLeave}
      />
    );
  }

  // I've crossed but others are still racing → wait on a live-ranking screen
  // (my own scene is frozen at the line) until the match resolves.
  if (selfFinished && multiplayer && snap && selfPubkey) {
    return <MatchWaiting snapshot={snap} selfPubkey={selfPubkey} />;
  }

  return (
    <div className={styles.wrap}>
      {/* I'm still racing but a rival already crossed → warn me, with a live
          countdown, that the match force-ends soon (so the switch to results
          isn't a surprise). */}
      {multiplayer && snap && Object.keys(snap.finishes).length > 0 && (
        <RaceFinishBanner snapshot={snap} />
      )}
      <GameCanvas
        key={character.id}
        character={character}
        raceNet={multiplayer ? (match.raceNet ?? undefined) : undefined}
        matchId={match.matchId ?? undefined}
      />
      <GameControls />
    </div>
  );
}

/**
 * Once a real match (≥2 players) finishes, post the final standings to persist
 * them for the leaderboard — exactly once per client, best-effort. *Any*
 * remaining participant posts (not just the host): the write is idempotent on
 * `nostrId`, and the server only requires the submitter to be one of the
 * players. This is what stops a match from being lost when the host leaves the
 * waiting screen before it resolves.
 */
function usePersistOnFinish(match: ReturnType<typeof useMatchContext>) {
  const postedRef = useRef(false);
  const snap = match.snapshot;
  const finished = snap?.status === "finished";
  const multiplayer = (snap?.players.length ?? 0) > 1;

  useEffect(() => {
    if (postedRef.current) return;
    if (!finished || !multiplayer || !snap) return;
    postedRef.current = true;
    // Retry network/5xx failures with backoff so a race you actually played
    // isn't silently dropped from the leaderboard by a transient blip.
    void postMatchResult({
      nostrId: snap.matchId,
      trackId: snap.trackId,
      host: snap.host,
      startedAt: snap.startAt,
      standings: snap.standings,
    }).then((ok) => {
      if (!ok) console.warn("[matches] result not persisted after retries");
    });
  }, [finished, multiplayer, snap]);
}

/**
 * A local single-player race (no match, no network). Used both as the no-live-
 * signer fallback and as explicit "practice" from the races browser. Solo runs
 * never persist to the leaderboard — there's no match to post.
 */
function LocalStage({
  currentUser,
  onLeave,
}: {
  currentUser: CurrentUser;
  onLeave?: () => void;
}) {
  const [selectedId, setSelectedId] = useState<CharacterId>("default");
  const [started, setStarted] = useState(false);

  // Tell the page header this is a solo practice run (and reset on unmount).
  const setPractice = useContext(SetPracticeContext);
  useEffect(() => {
    setPractice(true);
    return () => setPractice(false);
  }, [setPractice]);

  // Solo flow owns "practice" (lobby/picker) → "race" (running).
  useStageUrl(started ? "race" : "practice");

  if (!started) {
    return (
      <RunnerLobby
        currentUser={currentUser}
        onClaim={setSelectedId}
        onStart={() => setStarted(true)}
        onLeave={onLeave}
      />
    );
  }
  return (
    <div className={styles.wrap}>
      <GameCanvas
        key={selectedId}
        character={getCharacter(selectedId)}
        practice
      />
      <GameControls />
    </div>
  );
}

/** Free single-player demo: no match, finish invites sign-in. */
function DemoStage() {
  const tDemo = useTranslations("demo");
  const [finish, setFinish] = useState<FinishResult | null>(null);
  const [showAd, setShowAd] = useState(false);
  // Bumped to remount GameCanvas (Phaser builds on mount) for a fresh round.
  const [runId, setRunId] = useState(0);

  return (
    <div className={styles.wrap}>
      <GameCanvas
        key={runId}
        character={getCharacter("default")}
        onFinish={setFinish}
      />
      <GameControls />

      {finish && (
        <Modal
          onClose={() => setFinish(null)}
          title={tDemo("finishTitle")}
          ariaLabel={tDemo("finishTitle")}
          size="sm"
        >
          <div className={styles.invite}>
            <p className={styles.inviteStats}>
              {finish.time.toFixed(1)}s · {finish.points} pts
            </p>
            <p className={styles.inviteText}>{tDemo("finishText")}</p>
            <div className={styles.inviteActions}>
              <Button
                href={{ pathname: "/sign-in", query: { next: "/play" } }}
                size="lg"
              >
                {tDemo("login")}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => {
                  // Swap the finish modal for the ad so they don't stack.
                  setFinish(null);
                  setShowAd(true);
                }}
              >
                {tDemo("keepPlaying")}
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {showAd && (
        <InterstitialAd
          onDone={() => {
            // Dismissing the ad ends the round: close everything and remount
            // the canvas so a brand-new race starts from the line.
            setShowAd(false);
            setFinish(null);
            setRunId((n) => n + 1);
          }}
        />
      )}
    </div>
  );
}

export default PlayStage;
