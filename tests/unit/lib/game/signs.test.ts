// @vitest-environment node
import { describe, expect, it } from "vitest";
import { raceLayout } from "@/lib/game/render/layout";
import { placeSign, SIGN_DISTANCE } from "@/lib/game/render/sign-layout";
import {
  project,
  pickupRadius,
  VIEW_DISTANCE,
} from "@/lib/game/render/projection";
import { LANES } from "@/lib/game/config";

type Rect = { left: number; right: number; top: number; bottom: number };
const overlaps = (a: Rect, b: Rect) =>
  a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

describe("Avenida signs", () => {
  it.each([
    [288, 384],
    [320, 427],
    [343, 457],
    [375, 500],
    [430, 573],
    [480, 270],
    [536, 256],
    [576, 324],
    [812, 312],
    [844, 390],
    [768, 1024],
    [848, 477],
    [960, 540],
  ])("keeps the entire approach clear at %i × %i", (width, height) => {
    for (const multiplayer of [false, true]) {
      const layout = raceLayout(width, height, true, multiplayer);
      const { signs, hud, toast, touchButtons } = layout;
      expect(signs).not.toBeNull();
      const occupied: Rect[] = [
        hud.rail,
        hud.score,
        hud.meters,
        hud.poison,
      ].map(({ x, y, width, height }) => ({
        left: x,
        right: x + width,
        top: y,
        bottom: y + height + 3,
      }));
      const message = {
        left: toast.x - toast.wrap / 2,
        right: toast.x + toast.wrap / 2,
        top: toast.y - toast.height / 2,
        bottom: toast.y + toast.height / 2,
      };
      occupied.push(message);
      for (const { cx, cy, r } of touchButtons)
        occupied.push({
          left: cx - r,
          right: cx + r,
          top: cy - r,
          bottom: cy + r,
        });
      // Test the envelope of a rocket in every lane, including the far clip.
      for (let lane = 0; lane < LANES; lane++) {
        for (let d = 0; d <= VIEW_DISTANCE; d += 5) {
          const p = project(layout, d, lane);
          const r = pickupRadius(p.s, true);
          occupied.push({
            left: p.x - r - 2,
            right: p.x + r + 2,
            top: p.y - 2 * r - 2,
            bottom: p.y + 2,
          });
        }
      }
      for (const side of [-1, 1] as const) {
        let visible = 0;
        for (let d = 1; d < SIGN_DISTANCE; d += 5) {
          const sign = placeSign(
            signs,
            side,
            d,
            hud.vertical ? undefined : message
          );
          if (!sign) continue;
          visible++;
          const { x, y, tilt, w, h, offset, feet } = sign;
          const sin = Math.abs(Math.sin(tilt));
          const dx = w / 2 + (h / 2 + 3) * sin;
          const dy = h / 2 + (w / 2) * sin;
          const parts = [
            { left: x - dx, right: x + dx, top: y - dy, bottom: y + dy + 3 },
            ...[x - offset, x + offset].map((post) => ({
              left: post - 2.5,
              right: post + 2.5,
              top: y,
              bottom: feet,
            })),
          ];
          for (const part of parts) {
            if (
              part.left < 0 ||
              part.right > width ||
              part.top < 0 ||
              part.bottom > height
            )
              throw new Error("Sign escaped canvas");
            const hit = occupied.find((box) => overlaps(part, box));
            if (hit)
              throw new Error(JSON.stringify({ part, hit, d, multiplayer }));
          }
        }
        expect(visible).toBeGreaterThan(60);
      }
    }
  });
  it("yields to a message and skips a cramped canvas", () => {
    const { signs } = raceLayout(320, 427, true, true);
    const panel = placeSign(signs, 1, 240)!;
    expect(
      placeSign(signs, 1, 240, {
        left: 0,
        right: 320,
        top: panel.y,
        bottom: 300,
      })
    ).toBeNull();
    expect(raceLayout(260, 280, true, true).signs).toBeNull();
  });
  it("fades both ends of the visible window before the next sign", () => {
    for (const [width, near] of [
      [960, 0],
      [320, 116],
    ]) {
      const { signs } = raceLayout(width, 540, false);
      expect(placeSign(signs, -1, near)).toBeNull();
      expect(placeSign(signs, -1, near + 1)?.alpha).toBeLessThan(0.05);
      expect(placeSign(signs, -1, near + 140)?.alpha).toBe(1);
      expect(placeSign(signs, -1, near + 339)?.alpha).toBeLessThan(0.05);
      expect(placeSign(signs, -1, near + 340)).toBeNull();
    }
  });
});
