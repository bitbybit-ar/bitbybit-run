import { LANES } from "../config";
import { pickupRadius, perspective } from "./projection";
import type { BaseLayout } from "./layout";

export type MessageBounds = {
  left: number;
  right: number;
  top: number;
  bottom: number;
};
const WINDOW = 340; // less than the 360-unit separation between signs
const OVERHEAD_NEAR = 116;
export const SIGN_DISTANCE = OVERHEAD_NEAR + WINDOW;
const GAP = 6;
const SHADOW = 3;

// Select a stable region on resize. Reserve both shoulders so alternating
// signs never have to jump between the roadside and the overhead gantry.
export function signArea(layout: BaseLayout) {
  const {
    width,
    roadBottom,
    hud,
    horizonY,
    laneSpacing,
    marginPx,
    controlTop,
    toast,
    pickupTop,
  } = layout;
  const { rail, score, meters, between, vertical } = hud;
  const top = rail.y + rail.height + GAP;
  const bottom = (vertical ? meters.y : controlTop) - GAP;
  if (vertical && marginPx >= 200 && bottom - top >= 112) {
    return {
      kind: "roadside" as const,
      top,
      bottom,
      width: Math.min(230, marginPx - 32),
      height: Math.min(76, bottom - top - 54),
      marginPx,
      canvasWidth: width,
    };
  }

  // Use the central column on wide screens and the band below the meters
  // in portrait. Reserve the full message height even before a pickup.
  const beside = vertical || between;
  const left = beside ? rail.x + rail.width + GAP : GAP;
  const right = beside ? score.x - GAP : width - GAP;
  const start = between ? GAP : toast.y + toast.height / 2 + GAP;
  const ceiling = between ? toast.y - toast.height / 2 - GAP - 1 : pickupTop;
  const w = Math.min(278, right - left);
  const h = Math.min(66, ceiling - start - SHADOW);
  if (w < 172 || h < 38) return null;
  const x = Math.max(left + w / 2, Math.min(width / 2, right - w / 2));

  // Bound each post by the outermost rocket's top and outside edge.
  // At scale s its center is 1.5 lanes from the middle and its radius is 44s.
  const reach = (laneSpacing * (LANES - 1)) / 2 + pickupRadius(1, true);
  const rise = roadBottom - horizonY - 2 * pickupRadius(1, true);
  const postLimit = (offset: number) =>
    Math.min(
      between ? ceiling : controlTop - GAP,
      offset <= GAP
        ? ceiling
        : Math.max(ceiling, horizonY + (rise * (offset - GAP)) / reach - GAP)
    );
  return {
    kind: "overhead" as const,
    x,
    width: w,
    height: h,
    top: start,
    bottom: beside ? Math.min(ceiling, start + h + SHADOW + 8) : ceiling,
    postLimit,
    center: width / 2,
  };
}

export function placeSign(
  area: ReturnType<typeof signArea>,
  side: -1 | 1,
  distance: number,
  message?: MessageBounds
) {
  if (!area) return null;
  const overhead = area.kind === "overhead";
  const near = overhead ? OVERHEAD_NEAR : 0;
  const remaining = distance - near;
  if (remaining <= 0 || remaining >= WINDOW) return null;
  const alpha = Math.min(1, remaining / 42, (WINDOW - remaining) / 44);
  const progress =
    (perspective(distance) - perspective(near + WINDOW)) /
    (perspective(near) - perspective(near + WINDOW));
  const scale = (overhead ? 0.92 : 0.84) + (overhead ? 0.08 : 0.16) * progress;
  const w = area.width * scale,
    h = area.height * scale;
  const tilt = overhead ? 0 : (side * Math.PI) / 36;
  const x = overhead
    ? area.x
    : side < 0
      ? area.marginPx / 2
      : area.canvasWidth - area.marginPx / 2;
  const y = overhead
    ? area.bottom -
      SHADOW -
      h / 2 -
      (1 - progress) * Math.min(18, area.bottom - area.top - h - SHADOW)
    : area.top +
      area.height / 2 +
      16 +
      (area.bottom - area.top - area.height - 50) * (0.15 + 0.85 * progress);
  const offset = w * (overhead ? 0.44 : 0.28);
  let feet = overhead
    ? Math.min(
        y + h / 2 + 26 + progress * 24,
        area.postLimit(offset - Math.abs(x - area.center))
      )
    : y + h / 2 + 30;
  // Include rotation and the shadow in the exclusion rectangle.
  const pad = overhead ? 0 : 11;
  if (
    message &&
    x + w / 2 + pad + GAP > message.left &&
    x - w / 2 - pad - GAP < message.right &&
    y - h / 2 - pad - GAP < message.bottom &&
    feet + GAP > message.top
  ) {
    // Shorten posts first. If the actual message reaches the face, it wins.
    if (message.top < y + h / 2 + pad + SHADOW + GAP) return null;
    feet = message.top - GAP;
  }
  return { x, y, w, h, offset, feet, scale, tilt, alpha };
}
