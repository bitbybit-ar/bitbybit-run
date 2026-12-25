import { finishRows } from "@/lib/multiplayer/finish-view";
// @vitest-environment node
import { describe, it, expect } from "vitest";
import type { ParsedEvent } from "@/lib/multiplayer/events";
import {
  applyEvent,
  beginPlaying,
  createMatchState,
  isComplete,
  resolveStandings,
} from "@/lib/multiplayer/match-state";
import { FINISH_GRACE_MS, type RunnerState } from "@/lib/multiplayer/types";
import { POINTS } from "@/lib/game/config";

const A = "a".repeat(64);
const B = "b".repeat(64);

function runner(pubkey: string, over: Partial<RunnerState> = {}): RunnerState {
  return {
    pubkey,
    progress: 0,
    lane: 0,
    speed: 180,
    energy: 0.5,
    poison: 0,
    status: "running",
    points: 0,
    t: 1,
    ...over,
  };
}

function base() {
  return createMatchState({
    matchId: "m1",
    trackId: "classic-v1",
    players: [
      { pubkey: A, lane: 0 },
      { pubkey: B, lane: 1 },
    ],
  });
}

describe("match-state createMatchState", () => {
  it("starts waiting with empty live state", () => {
    const s = base();
    expect(s.status).toBe("waiting");
    expect(s.startAt).toBeNull();
    expect(s.runners).toEqual({});
    expect(s.finishes).toEqual({});
    expect(s.players).toHaveLength(2);
  });
});

function presence(
  pubkey: string,
  lane: number,
  over: Partial<{
    matchId: string;
    host: string;
    name: string;
    raceName: string;
  }> = {}
): ParsedEvent {
  return {
    type: "discovery",
    data: {
      matchId: over.matchId ?? "m1",
      host: over.host ?? A,
      trackId: "classic-v1",
      pubkey,
      lane,
      name: over.name,
      raceName: over.raceName,
      status: "waiting",
      createdAt: 1,
    },
  };
}

describe("match-state discovery (self-presence aggregation)", () => {
  it("accepts the race title only from the host and ignores repeated announcements", () => {
    let s = createMatchState({ matchId: "m1", trackId: "classic-v1", host: A });
    s = applyEvent(s, presence(B, 1, { raceName: "Other" }));
    expect(s.raceName).toBeUndefined();
    s = applyEvent(s, presence(A, 0));
    const hostEvent = presence(A, 0, { raceName: "  City sprint  " });
    s = applyEvent(s, hostEvent);
    expect(s.raceName).toBe("City sprint");
    expect(applyEvent(s, hostEvent)).toBe(s);
    expect(applyEvent(s, presence(B, 1, { raceName: "Other" })).raceName).toBe(
      "City sprint"
    );
  });

  it("aggregates each peer's seat into the roster, sorted by lane", () => {
    let s = createMatchState({ matchId: "m1", trackId: "classic-v1" });
    s = applyEvent(s, presence(B, 1, { name: "Bea" }));
    s = applyEvent(s, presence(A, 0, { name: "Ann" }));
    expect(s.players.map((p) => p.pubkey)).toEqual([A, B]); // lane order
    expect(s.players[0]).toMatchObject({ pubkey: A, lane: 0, name: "Ann" });
    expect(s.host).toBe(A);
  });

  it("upserts a peer's own seat (re-claim updates, doesn't duplicate)", () => {
    let s = createMatchState({ matchId: "m1", trackId: "classic-v1" });
    s = applyEvent(s, presence(A, 0));
    s = applyEvent(s, presence(A, 3)); // A moves lanes
    expect(s.players).toHaveLength(1);
    expect(s.players[0].lane).toBe(3);
  });

  it("ignores discovery for a different match", () => {
    const before = base();
    expect(applyEvent(before, presence(A, 0, { matchId: "other" }))).toBe(
      before
    );
  });
});

/** A presence event with an explicit claim time, for lane-conflict tests. */
function claim(pubkey: string, lane: number, createdAt: number): ParsedEvent {
  return {
    type: "discovery",
    data: {
      matchId: "m1",
      host: A,
      trackId: "classic-v1",
      pubkey,
      lane,
      status: "waiting",
      createdAt,
    },
  };
}

describe("match-state lane conflict (one runner per lane)", () => {
  it("ignores an older seat replayed by another relay after reconnect", () => {
    const initial = createMatchState({ matchId: "m1", trackId: "classic-v1" });
    const current = applyEvent(initial, claim(A, 2, 200));
    expect(applyEvent(current, claim(A, 1, 100))).toBe(current);
  });

  it("keeps the earlier claim when two peers grab the same lane", () => {
    let s = createMatchState({ matchId: "m1", trackId: "classic-v1" });
    s = applyEvent(s, claim(A, 2, 100)); // A claims lane 2 first
    s = applyEvent(s, claim(B, 2, 200)); // B claims lane 2 later → loses
    expect(s.players).toHaveLength(1);
    expect(s.players[0]).toMatchObject({ pubkey: A, lane: 2 });
  });

  it("evicts the later claimant even if it arrives first", () => {
    let s = createMatchState({ matchId: "m1", trackId: "classic-v1" });
    s = applyEvent(s, claim(B, 2, 200)); // B (later claim) seen first
    s = applyEvent(s, claim(A, 2, 100)); // A claimed earlier → wins the lane
    expect(s.players).toHaveLength(1);
    expect(s.players[0]).toMatchObject({ pubkey: A, lane: 2 });
  });

  it("breaks an exact tie by lexicographic pubkey, deterministically", () => {
    let s = createMatchState({ matchId: "m1", trackId: "classic-v1" });
    s = applyEvent(s, claim(B, 2, 100));
    s = applyEvent(s, claim(A, 2, 100)); // same time → smaller pubkey (A) wins
    expect(s.players).toHaveLength(1);
    expect(s.players[0].pubkey).toBe(A);
  });
});

describe("match-state control + countdown", () => {
  it("moves waiting → countdown and records startAt", () => {
    const event: ParsedEvent = {
      type: "control",
      data: {
        type: "start",
        matchId: "m1",
        trackId: "classic-v1",
        startAt: 999,
      },
      signer: A,
    };
    const s = applyEvent(base(), event);
    expect(s.status).toBe("countdown");
    expect(s.startAt).toBe(999);
  });

  it("beginPlaying only advances from countdown", () => {
    const waiting = base();
    expect(beginPlaying(waiting)).toBe(waiting);
    const countdown = { ...waiting, status: "countdown" as const, startAt: 1 };
    expect(beginPlaying(countdown).status).toBe("playing");
  });

  it("only the host can start: a non-host control event is ignored", () => {
    const hosted = { ...base(), host: A };
    const control = (signer: string): ParsedEvent => ({
      type: "control",
      data: { type: "start", matchId: "m1", trackId: "classic-v1", startAt: 5 },
      signer,
    });
    // A rogue peer (B) cannot force-start the race.
    expect(applyEvent(hosted, control(B))).toBe(hosted);
    // The host (A) can.
    expect(applyEvent(hosted, control(A)).status).toBe("countdown");
  });

  it("accepts control best-effort when the host is not yet known", () => {
    // host === "" (presence still propagating) → can't verify, so accept.
    const s = applyEvent(base(), {
      type: "control",
      data: { type: "start", matchId: "m1", trackId: "classic-v1", startAt: 5 },
      signer: B,
    });
    expect(s.status).toBe("countdown");
  });
});

function runnerEvent(
  pubkey: string,
  over: Partial<RunnerState> = {}
): ParsedEvent {
  return { type: "runner", data: runner(pubkey, over), signer: pubkey };
}

function finishEvent(
  pubkey: string,
  over: Partial<{ finishTime: number; position: number; points: number }> = {}
): ParsedEvent {
  return {
    type: "finish",
    data: {
      pubkey,
      finishTime: over.finishTime ?? 100,
      position: over.position ?? 1,
      points: over.points ?? 500,
    },
    signer: pubkey,
  };
}

describe("match-state runner merge", () => {
  it("keeps the newest frame per pubkey and drops stale ones", () => {
    let s = base();
    s = applyEvent(s, runnerEvent(A, { t: 10, progress: 0.2 }));
    expect(s.runners[A].progress).toBeCloseTo(0.2);

    // stale (older t) → ignored, returns same reference
    const same = applyEvent(s, runnerEvent(A, { t: 5, progress: 0.9 }));
    expect(same).toBe(s);

    // newer t → applied
    s = applyEvent(s, runnerEvent(A, { t: 20, progress: 0.6 }));
    expect(s.runners[A].progress).toBeCloseTo(0.6);
  });
});

describe("match-state finish + standings", () => {
  it("keeps the race going until everyone crosses, but ranks the leader first", () => {
    let s = base();
    // B is mid-race with more points; A crosses the line first.
    s = applyEvent(s, runnerEvent(B, { t: 1, points: 90, progress: 0.5 }));
    s = applyEvent(s, finishEvent(A, { finishTime: 100, points: 520 }));

    // The match isn't over — B is still running (the grace timeout that bounds
    // this lives in the orchestrator, not the pure reducer).
    expect(s.status).not.toBe("finished");
    // Standings are live: A (crossed) provisionally leads, B trails.
    expect(s.standings[0].pubkey).toBe(A);
    expect(s.standings[0].position).toBe(1);
    expect(s.standings[1].pubkey).toBe(B);
    expect(s.standings[1].finishTime).toBeNull();
  });

  it("ends the match once the final runner crosses", () => {
    let s = base();
    s = applyEvent(s, finishEvent(A, { finishTime: 100, points: 520 }));
    expect(s.status).not.toBe("finished"); // B still out there
    s = applyEvent(s, finishEvent(B, { finishTime: 200, points: 300 }));
    expect(s.status).toBe("finished"); // everyone's in → race over
    expect(isComplete(s)).toBe(true);
  });

  it("does not let a later duplicate finish overwrite the first", () => {
    let s = base();
    s = applyEvent(s, finishEvent(A, { finishTime: 100, points: 500 }));
    const same = applyEvent(
      s,
      finishEvent(A, { finishTime: 300, position: 2, points: 999 })
    );
    expect(same).toBe(s);
  });

  it("still reports the full roster once complete", () => {
    let s = base();
    s = applyEvent(s, finishEvent(B, { finishTime: 200 }));
    s = applyEvent(s, finishEvent(A, { finishTime: 100 }));
    expect(isComplete(s)).toBe(true);
    // A finished earlier (100 < 200) → ranks first despite arriving second.
    expect(s.standings.map((r) => r.pubkey)).toEqual([A, B]);
  });
});

/** A presence event announcing the peer left the match (mid-race). */
function leftEvent(pubkey: string, lane: number): ParsedEvent {
  return {
    type: "discovery",
    data: {
      matchId: "m1",
      host: A,
      trackId: "classic-v1",
      pubkey,
      lane,
      status: "playing",
      createdAt: 1,
      left: true,
    },
  };
}

describe("match-state finish grace deadline", () => {
  it("anchors finishGraceUntil to the earliest finishTime", () => {
    let s = base();
    expect(s.finishGraceUntil).toBeNull();
    s = applyEvent(s, finishEvent(A, { finishTime: 100 }));
    expect(s.finishGraceUntil).toBe(100 + FINISH_GRACE_MS);
    // A second finisher who crossed *earlier* pulls the shared deadline back.
    s = applyEvent(s, finishEvent(B, { finishTime: 80 }));
    expect(s.finishGraceUntil).toBe(80 + FINISH_GRACE_MS);
  });
});

describe("match-state leaving a match", () => {
  it("marks a peer as left from their announced presence", () => {
    let s = base();
    s = applyEvent(s, leftEvent(B, 1));
    expect(s.players.find((p) => p.pubkey === B)?.left).toBe(true);
  });

  it("counts a left player as done so they don't block completion", () => {
    let s = base();
    s = applyEvent(s, finishEvent(A, { finishTime: 100 }));
    expect(isComplete(s)).toBe(false); // B still out there
    s = applyEvent(s, leftEvent(B, 1)); // B bails
    expect(isComplete(s)).toBe(true);
  });

  it("ends the race immediately when the last unfinished player leaves mid-race", () => {
    const started: ParsedEvent = {
      type: "control",
      data: { type: "start", matchId: "m1", trackId: "classic-v1", startAt: 1 },
      signer: A,
    };
    let s = base();
    s = applyEvent(s, started);
    s = beginPlaying(s);
    s = applyEvent(s, finishEvent(A, { finishTime: 100 }));
    expect(s.status).toBe("playing");
    s = applyEvent(s, leftEvent(B, 1));
    expect(s.status).toBe("finished");
    expect(s.standings.map((r) => r.pubkey)).toContain(A);
  });
});

describe("match-state resolveStandings", () => {
  it("orders unfinished players by points behind finishers", () => {
    let s = base();
    s = applyEvent(s, runnerEvent(A, { t: 1, points: 40 }));
    s = applyEvent(s, runnerEvent(B, { t: 1, points: 90 }));
    const standings = resolveStandings(s);
    // No finishers → higher points first.
    expect(standings[0].pubkey).toBe(B);
    expect(standings[0].finishTime).toBeNull();
  });

  it("adds a placement bonus by arrival order, so position counts toward points", () => {
    let s = base();
    // Both unfinished. A is further along the track but B has more base points.
    s = applyEvent(s, runnerEvent(A, { t: 1, points: 0, progress: 0.8 }));
    s = applyEvent(s, runnerEvent(B, { t: 1, points: 200, progress: 0.2 }));
    const standings = resolveStandings(s);
    const byKey = Object.fromEntries(standings.map((r) => [r.pubkey, r]));
    // A arrives 1st (further) → +placement[0]; B arrives 2nd → +placement[1].
    expect(byKey[A].points).toBe(POINTS.placement[0]);
    expect(byKey[B].points).toBe(200 + POINTS.placement[1]);
  });
});

describe("match-state status adoption from presence", () => {
  it("advances the lifecycle forward from a peer's announced status", () => {
    let s = base();
    expect(s.status).toBe("waiting");
    // A reconnecting client learns from retained presence that it's playing.
    s = applyEvent(s, {
      type: "discovery",
      data: {
        matchId: "m1",
        host: A,
        trackId: "classic-v1",
        pubkey: A,
        lane: 0,
        status: "playing",
        createdAt: 1,
      },
    });
    expect(s.status).toBe("playing");
    // Never moves backward: a stale "waiting" presence can't un-start it.
    s = applyEvent(s, presence(B, 1));
    expect(s.status).toBe("playing");
  });
});

describe("finish screen", () => {
  it("uses live standings until the final snapshot, keeping the time and last progress", () => {
    const s = applyEvent(
      { ...base(), startAt: 1000 },
      finishEvent(A, { finishTime: 25800 })
    );
    s.runners[B] = runner(B, { progress: 0.82 });
    expect(finishRows(s)).toMatchObject([
      { pubkey: A, state: "crossed", seconds: 24.8, percent: 100 },
      { pubkey: B, state: "racing", percent: 82 },
    ]);
    const standings = resolveStandings(s);
    expect(
      finishRows({ ...s, status: "finished", standings })[1]
    ).toMatchObject({ state: "dnf", percent: 82, points: standings[1].points });
  });
  it("shows early finish frames without inventing a finish time", () => {
    const s = base();
    s.runners[B] = runner(B, { progress: 1, status: "finished" });
    expect(finishRows(s).find((r) => r.pubkey === B)).toMatchObject({
      state: "crossed",
      percent: 100,
      seconds: null,
    });
  });
  it("keeps abandoned runners at their last position", () => {
    const s = base();
    s.players[1].left = true;
    s.runners[B] = runner(B, { progress: 0.52 });
    expect(finishRows(s).find((r) => r.pubkey === B)).toMatchObject({
      state: "left",
      percent: 52,
    });
  });
});
