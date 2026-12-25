// @vitest-environment node
import { describe, expect, it } from "vitest";
import { raceLayout } from "@/lib/game/render/layout";
import { project, VIEW_DISTANCE } from "@/lib/game/render/projection";

describe("race geometry", () => {
  it.each([
    [320, 427],
    [358, 477],
    [375, 500],
    [430, 573],
    [844, 390],
    [768, 1024],
    [960, 540],
  ])("keeps lanes and touch circles inside %i × %i", (w, h) => {
    const layout = raceLayout(w, h, true);
    const left = project(layout, 0, -0.5);
    const right = project(layout, 0, 3.5);
    expect(left.x).toBeCloseTo(layout.marginPx);
    expect(right.x).toBeCloseTo(w - layout.marginPx);
    expect(left.x).toBeGreaterThan(0);
    expect(right.y).toBeCloseTo(layout.roadBottom);
    expect(layout.touchButtons.map((b) => b.kind)).toEqual([
      "left",
      "right",
      "accel",
    ]);
    let edge = 0;
    for (const { cx, cy, r } of layout.touchButtons) {
      expect(cx - r).toBeGreaterThan(edge);
      expect(cx + r).toBeLessThan(w);
      expect(cy + r).toBeLessThan(h);
      expect(cy - r).toBeGreaterThan(layout.toast.y);
      edge = cx + r;
    }
    expect(raceLayout(w, h, false).touchButtons).toEqual([]);
  });
  it.each([288, 320, 343, 375, 430, 576, 960])(
    "keeps the Sierra panels apart at %i px",
    (width) => {
      const layout = raceLayout(
        width,
        Math.min(540, (width * 4) / 3),
        true,
        true
      );
      const { hud, controlTop } = layout;
      expect(hud.rail.x + hud.rail.width).toBeLessThan(hud.score.x);
      expect(hud.meters.y + hud.meters.height).toBeLessThan(controlTop);
      if (!hud.vertical) {
        expect(hud.meters.x + hud.meters.width).toBeLessThan(hud.poison.x);
        expect(hud.meters.y).toBeGreaterThan(hud.rail.y + hud.rail.height);
      }
      const point = project(layout, 4500, -0.5);
      expect(point.x).toBeGreaterThan(0);
      expect(point.x).toBeLessThan(width / 2);
      expect(point.y).toBe(layout.horizonY);
      expect(project(layout, 4500, 3.5)).toEqual(point);
    }
  );
  it("reserves space for an overhead sign until both roadside panels fit", () => {
    expect(raceLayout(847, 500, false)).toMatchObject({
      overhead: true,
    });
    expect(raceLayout(848, 500, true)).toMatchObject({ overhead: false });
    expect(raceLayout(848, 500, false)).toMatchObject({
      overhead: false,
    });
  });
  it("projects signed distances and bends only beyond playable objects", () => {
    const layout = raceLayout(960, 540, false);
    expect(project(layout, 0, 1.5)).toEqual({ x: 480, y: 540, s: 1 });
    expect(project(layout, -20, 1.5).y).toBeGreaterThan(540);
    expect(project(layout, 230, 2.5)).toEqual({ x: 536, y: 356.4, s: 0.5 });
    expect(VIEW_DISTANCE).toBe(750);
    expect(project(layout, 900, 1.5).x).toBe(480);
    expect(project(layout, 4500, 1.5).x).toBe(250);
  });
});
