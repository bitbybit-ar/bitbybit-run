import { resolveStandings } from "./match-state";
import type { MatchSnapshot } from "./types";

// Keep provisional sorting identical to the race reducer. Only a confirmed
// finish earns a time. A final runner frame may arrive before its finish event.
export function finishRows(snapshot: MatchSnapshot) {
  const final = snapshot.status === "finished";
  const standings = final ? snapshot.standings : resolveStandings(snapshot);
  return standings.map((row) => {
    const seat = snapshot.players.find((p) => p.pubkey === row.pubkey);
    const runner = snapshot.runners[row.pubkey];
    const confirmed = row.finishTime != null;
    const crossed = confirmed || (!final && runner?.status === "finished");
    const progress = confirmed
      ? 1
      : Math.max(0, Math.min(1, runner?.progress ?? 0));
    const state = crossed
      ? "crossed"
      : seat?.left
        ? "left"
        : final
          ? "dnf"
          : "racing";
    return {
      ...row,
      seat,
      state,
      percent: crossed ? 100 : Math.min(99, Math.round(progress * 100)),
      seconds:
        row.finishTime != null && snapshot.startAt != null
          ? (row.finishTime - snapshot.startAt) / 1000
          : null,
    };
  });
}
