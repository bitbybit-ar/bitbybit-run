// @vitest-environment node
import { describe, it, expect } from "vitest";
import { raceLayout } from "@/lib/game/render/layout";
import { progressMarkers, progressRail } from "@/lib/game/render/progress";
import { laneColor, type RemoteRunnerView } from "@/lib/game/remote-runners";
import {
  pickupRadius,
  project,
  VIEW_DISTANCE,
} from "@/lib/game/render/projection";
import { LANES } from "@/lib/game/config";

function peer(
  seatLane: number,
  progress: number,
  lane: number
): RemoteRunnerView {
  return {
    seatLane,
    pubkey: String(seatLane),
    progress,
    lane,
    color: laneColor(seatLane),
    status: "running",
  };
}

describe("Sierra progress", () => {
  it.each([
    [288, 384, false],
    [390, 520, false],
    [812, 312, false],
    [960, 540, true],
  ] as const)(
    "shows four overlapping runners without changing distance on %i × %i",
    (width, height, vertical) => {
      const { hud } = raceLayout(width, height, true, true);
      expect(hud.vertical).toBe(vertical);
      const rail = progressRail(hud.rail, vertical);
      expect(rail.end > rail.start).toBe(!vertical);
      for (const progress of [0, 0.42, 1]) {
        const local = peer(0, progress, 3);
        const others = [1, 2, 3].map((i) => peer(i, progress, 3));
        const markers = progressMarkers(rail, local, others);
        expect(markers.filter((m) => m.self)).toHaveLength(1);
        expect(markers.map((m) => m.color)).toEqual(
          [0, 1, 2, 3].map(laneColor)
        );
        for (const m of markers) {
          expect(vertical ? m.y : m.x).toBeCloseTo(
            rail.start + progress * (rail.end - rail.start)
          );
          expect(m.x - 6).toBeGreaterThanOrEqual(hud.rail.x);
          expect(m.y - 6).toBeGreaterThanOrEqual(hud.rail.y);
          expect(m.x + 6).toBeLessThanOrEqual(hud.rail.x + hud.rail.width);
          expect(m.y + 6).toBeLessThanOrEqual(hud.rail.y + hud.rail.height);
          for (const other of markers)
            if (m !== other)
              expect(
                Math.hypot(m.x - other.x, m.y - other.y)
              ).toBeGreaterThanOrEqual(10);
        }
      }
    }
  );
  it("clamps estimates and preserves lane offsets and the solo center", () => {
    const rail = progressRail(raceLayout(375, 500, true, true).hud.rail, false);
    const [local, remote] = progressMarkers(rail, peer(0, -0.01, 0), [
      peer(1, 1.1, 3),
    ]);
    expect(local.x).toBe(rail.start);
    expect(remote.x).toBe(rail.end);
    expect(local.y).toBeLessThan(remote.y);
    expect(progressMarkers(rail, peer(0, 0.7, 3), [])[0].y).toBe(rail.center);
  });
});

describe("touch clearance", () => {
  it.each([
    [288, 384],
    [320, 427],
    [358, 477],
    [430, 573],
    [375, 320],
    [480, 270],
    [536, 256],
    [576, 324],
    [768, 1024],
    [812, 312],
    [844, 390],
    [960, 540],
  ])("reserves all four lanes at %i × %i", (width, height) => {
    const layout = raceLayout(width, height, true, true);
    const { hud, toast, touchButtons } = layout;
    const blocks = [
      hud.rail,
      hud.score,
      hud.meters,
      hud.poison,
      {
        x: toast.x - toast.wrap / 2,
        y: toast.y - toast.height / 2,
        width: toast.wrap,
        height: toast.height,
      },
      ...touchButtons.map((b) => ({
        x: b.cx - b.r,
        y: b.cy - b.r,
        width: b.r * 2,
        height: b.r * 2,
      })),
    ];
    for (const b of touchButtons) expect(b.r).toBeGreaterThanOrEqual(24);
    for (let lane = 0; lane < LANES; lane++) {
      for (let d = 0; d <= VIEW_DISTANCE; d += 5) {
        const p = project(layout, d, lane);
        const r = pickupRadius(p.s, true);
        const hit = blocks.find(
          (b) =>
            b.x < p.x + r + 2 &&
            b.x + b.width > p.x - r - 2 &&
            b.y < p.y + 2 &&
            b.y + b.height > p.y - r * 2 - 2
        );
        if (hit) throw new Error(JSON.stringify({ hit, lane, d }));
      }
      const me = project(layout, 0, lane);
      for (const b of touchButtons)
        expect(b.cy - b.r >= me.y + 8 || Math.abs(b.cx - me.x) > b.r + 32).toBe(
          true
        );
    }
  });
});
