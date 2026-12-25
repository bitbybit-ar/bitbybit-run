import { LANES } from "../config";
import type { Panel } from "./layout";
import type { RemoteRunnerView } from "../remote-runners";

const GAP = 10;
const clamp = (value: number) => Math.max(0, Math.min(1, value));

export function progressRail(panel: Panel, vertical: boolean) {
  const start = vertical ? panel.y + panel.height - 36 : panel.x + 47;
  const end = vertical ? panel.y + 33 : panel.x + panel.width - 29;
  const center = vertical
    ? panel.x + panel.width / 2
    : panel.y + panel.height / 2;
  return { start, end, center, vertical };
}

export type Marker = { x: number; y: number; color: number; self: boolean };

// The longitudinal coordinate is always the reported progress. Move only
// across the rail if two players would cover each other in the same lane.
export function progressMarkers(
  rail: ReturnType<typeof progressRail>,
  self: { progress: number; lane: number; color: number },
  remotes: readonly RemoteRunnerView[]
) {
  const { start, end, center, vertical } = rail;
  const result: Marker[] = [];
  function plot(r: typeof self, local: boolean) {
    const along = start + clamp(r.progress) * (end - start);
    let across = center;
    if (remotes.length) {
      let best = Infinity;
      for (let lane = 0; lane < LANES; lane++) {
        const offset = center + (lane - (LANES - 1) / 2) * GAP;
        const distance = Math.abs(lane - Math.round(r.lane));
        if (distance >= best) continue;
        const taken = result.some(
          (m) =>
            (vertical ? m.x : m.y) === offset &&
            Math.abs((vertical ? m.y : m.x) - along) < GAP
        );
        if (!taken) {
          best = distance;
          across = offset;
        }
      }
    }
    result.push({
      x: vertical ? across : along,
      y: vertical ? along : across,
      color: r.color,
      self: local,
    });
  }
  plot(self, true);
  for (const r of remotes) plot(r, false);
  return result;
}
