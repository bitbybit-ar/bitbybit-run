import { LANES, LANE_WIDTH, MAX_TRACK_FRAC } from "../config";
import { progressRail } from "./progress";
import { signArea } from "./sign-layout";
import { perspective, pickupRadius, VIEW_DISTANCE } from "./projection";

export type TouchButton = {
  kind: "left" | "right" | "accel";
  cx: number;
  cy: number;
  r: number;
};

export type PressedButtons = Record<TouchButton["kind"], boolean>;
export type Panel = { x: number; y: number; width: number; height: number };

function touchLayout(
  width: number,
  height: number,
  sideRoom: number
): TouchButton[] {
  const gap = sideRoom && sideRoom < 180 ? 12 : Math.min(18, width * 0.04);
  const r = Math.max(
    24,
    Math.min(
      39,
      width * 0.094,
      height * 0.09,
      sideRoom ? (sideRoom - 2 * gap - 28) / 4 : Infinity
    )
  );
  const ar = r * 1.19;
  const bottom = height - Math.min(18, height * 0.034);
  return [
    { kind: "left", cx: gap + r, cy: bottom - r, r },
    { kind: "right", cx: gap * 2 + 3 * r, cy: bottom - r, r },
    { kind: "accel", cx: width - gap - ar, cy: bottom - ar, r: ar },
  ];
}

export type RaceLayout = ReturnType<typeof raceLayout>;
export type BaseLayout = ReturnType<typeof baseLayout>;

function baseLayout(
  width: number,
  height: number,
  touch: boolean,
  multiplayer: boolean
) {
  // In short landscape viewports put controls on the shoulders instead
  // of sacrificing the approach distance to a row of buttons.
  const landscapePad = touch && width >= 480 && height < 420;
  const laneSpacing = Math.min(
    LANE_WIDTH,
    (width * MAX_TRACK_FRAC) / LANES,
    landscapePad ? (width - 304) / LANES : Infinity
  );
  const marginPx = (width - LANES * laneSpacing) / 2;
  const sideRoom = marginPx >= 148 ? marginPx : 0;
  const touchButtons = touch ? touchLayout(width, height, sideRoom) : [];
  const controlTop = Math.min(height, ...touchButtons.map((b) => b.cy - b.r));
  // Keep the projection, pickups and runner together above the thumb area.
  const roadBottom = touch && !sideRoom ? controlTop - 10 : height;
  const vertical = !!sideRoom && height >= 420;
  const inset = vertical ? 16 : Math.min(12, Math.round(width * 0.025));
  const gap = 6;
  const rowH = multiplayer ? 44 : 36;
  const column = Math.min(
    vertical
      ? 196
      : width >= 480
        ? Math.min(168, Math.floor((width - 2 * inset - 190) / 2))
        : 190,
    Math.floor((width - 2 * inset - gap) / 2)
  );
  const rail: Panel = vertical
    ? {
        x: inset,
        y: inset,
        width: 54,
        height: Math.round(Math.min(height * 0.34, 192)),
      }
    : { x: inset, y: inset, width: column, height: rowH };
  const score: Panel = {
    x: width - inset - column,
    y: inset,
    width: column,
    height: vertical ? 44 : rowH,
  };
  const meterW = vertical ? Math.min(marginPx - 30, 202) : column;
  const meters: Panel = vertical
    ? {
        x: width - inset - meterW,
        y: controlTop - inset - 68,
        width: meterW,
        height: 68,
      }
    : { x: inset, y: inset + rowH + gap, width: meterW, height: 26 };
  const poison: Panel = vertical ? meters : { ...meters, x: score.x };
  const horizonY = height * (vertical ? 0.32 : width < 480 ? 0.415 : 0.345);
  const skyStart = rail.x + rail.width;
  const skyEnd = score.x;
  const radius = Math.min(horizonY * 0.24, width * 0.072);
  const sunX = vertical ? width * 0.705 : width * 0.85;
  const sun = {
    x: sunX,
    radius,
    y: vertical
      ? horizonY * 0.61
      : Math.min(horizonY * 0.8, meters.y + meters.height + radius * 1.28),
  };
  const far = perspective(VIEW_DISTANCE);
  // On very short screens a full-size rocket at the near end may extend
  // higher than the smallest one at the far clip. Both limits are linear.
  const pickupTop =
    Math.min(
      roadBottom - 2 * pickupRadius(1, true),
      horizonY + (roadBottom - horizonY) * far - 2 * pickupRadius(far, true)
    ) - 6;
  // A short landscape canvas has a free central column between instruments.
  const between = !vertical && skyEnd - skyStart >= 190;
  const toastHeight = vertical
    ? 62
    : between
      ? Math.max(32, Math.min(44, Math.floor(height * 0.11)))
      : Math.max(22, Math.min(44, Math.floor(height * 0.072)));
  const wrap = vertical
    ? Math.min(490, width * 0.52)
    : between
      ? skyEnd - skyStart - 12
      : width - inset * 2;
  const toast = {
    x: width / 2,
    y: vertical
      ? height * 0.125
      : between
        ? pickupTop - toastHeight / 2
        : meters.y + meters.height + 3 + toastHeight / 2,
    wrap,
    height: toastHeight,
  };
  return {
    width,
    height,
    horizonY,
    roadBottom,
    laneSpacing,
    marginPx,
    sun,
    controlTop,
    touchButtons,
    hud: {
      vertical,
      multiplayer,
      geometry: progressRail(rail, vertical),
      rail,
      score,
      meters,
      poison,
      between,
    },
    toast,
    pickupTop,
  };
}

export function raceLayout(
  width: number,
  height: number,
  touch: boolean,
  multiplayer = false
) {
  const base = baseLayout(width, height, touch, multiplayer);
  const signs = signArea(base);
  return { ...base, signs, overhead: signs?.kind !== "roadside" };
}
