import { LANES, TRACK_DRAW_DISTANCE } from "../config";
import type { RaceLayout } from "./layout";

export const NEAR = 230; // perspective strength (bigger = flatter)
export const VIEW_DISTANCE = 750; // how far ahead food/signs are rendered
export const TRACK_BEND_START = 900; // distance where the track begins to curve
const TRACK_BEND_AMOUNT = -230; // max horizontal shift in px (negative = left)

export type Projected = { x: number; y: number; s: number };

export function perspective(distance: number) {
  return NEAR / (NEAR + distance);
}

// Signed distances let the start line and its numbers recede below the camera.
// The bend begins beyond the furthest visible pickup or remote player.
export function project(
  layout: RaceLayout,
  distance: number,
  lane: number
): Projected {
  let s = perspective(distance);
  let cx = layout.width / 2;
  if (distance > TRACK_BEND_START) {
    const t =
      (distance - TRACK_BEND_START) / (TRACK_DRAW_DISTANCE - TRACK_BEND_START);
    // Only scenery reaches the bend. Taper to the skyline at the far clip
    // and keep the vanishing point inside narrow portrait canvases.
    s *= 1 - t;
    const turn = 1 - s / perspective(TRACK_BEND_START);
    cx += Math.max(TRACK_BEND_AMOUNT, -layout.width * 0.32) * turn * turn;
  }
  return {
    x: cx + (lane - (LANES - 1) / 2) * layout.laneSpacing * s,
    y: layout.horizonY + (layout.roadBottom - layout.horizonY) * s,
    s,
  };
}

// Shared with the actual pickup renderer. Rockets have twice the radius.
export function pickupRadius(scale: number, boost: boolean) {
  return Math.max(5, 22 * scale) * (boost ? 2 : 1);
}
