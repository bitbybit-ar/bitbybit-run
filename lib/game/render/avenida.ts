import { LANES, TRACK_DRAW_DISTANCE } from "../config";
import { seededRng } from "../rng";
import type { RaceLayout } from "./layout";
import { NEAR, project, TRACK_BEND_START } from "./projection";

export const CURB_WIDTH = 0.11; // fraction of a lane
export const EDGE_HALF_WIDTH = 0.022;

type Context = CanvasRenderingContext2D;

// Read the same CSS tokens as StartingLine only when baking the backdrop.
export function avenidaPalette(canvas: HTMLCanvasElement) {
  const css = getComputedStyle(canvas);
  const color = (token: string) => css.getPropertyValue("--" + token).trim();
  const hex = (token: string) => Number.parseInt(color(token).slice(1), 16);
  const dark = document.documentElement.dataset.theme === "dark";
  return {
    dark,
    boards: {
      post: color("guide-post"),
      ink: hex("guide-post"),
      pink: hex("track-action"),
      mint: hex("track-green"),
      stripe: hex("stripe"),
    },
    building: color("building"),
    window: color("window"),
    lit: color("lit"),
    grass: color("grass"),
    track: color("track"),
    stripe: color("stripe"),
    edge: dark ? "#743450" : "#ae493f",
    turf: dark ? "#28284d" : "#408c6a",
  };
}
type Palette = ReturnType<typeof avenidaPalette>;
export type BoardColors = Palette["boards"];

function sky(ctx: Context, layout: RaceLayout, palette: Palette) {
  const { width, horizonY: h } = layout;
  const { dark } = palette;
  const gradient = ctx.createLinearGradient(0, 0, 0, h);
  gradient.addColorStop(0, dark ? "#241d52" : "#76ccff");
  gradient.addColorStop(dark ? 0.48 : 0.68, dark ? "#5643a1" : "#c3eeff");
  if (dark) gradient.addColorStop(0.9, "#ed7199");
  gradient.addColorStop(1, dark ? "#ffbe73" : "#fff5cd");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, Math.ceil(h));

  if (dark) {
    const random = seededRng("avenida-stars");
    ctx.fillStyle = "#ffecc9";
    for (let i = 0; i < width / 15; i++) {
      const size = i % 4 === 0 ? 2 : 1;
      ctx.fillRect(
        Math.floor(random() * width),
        Math.floor(random() * h * 0.62),
        size,
        size
      );
    }
  } else {
    const cloud = (x: number, y: number, w: number) => {
      ctx.fillStyle = "#e4f7ff";
      ctx.fillRect(x, y, w, w * 0.04);
      ctx.fillStyle = "#fff";
      ctx.fillRect(x, y - w * 0.07, w, w * 0.07);
      ctx.fillRect(x + w * 0.09, y - w * 0.14, w * 0.8, w * 0.08);
      ctx.fillRect(x + w * 0.21, y - w * 0.21, w * 0.51, w * 0.08);
      ctx.fillRect(x + w * 0.32, y - w * 0.28, w * 0.28, w * 0.08);
    };
    const start = layout.hud.rail.x + layout.hud.rail.width;
    const space = layout.sun.x - layout.sun.radius - start;
    if (space > 75)
      cloud(start + space * 0.16, h * 0.34, Math.min(h * 0.7, space * 0.55));
    if (space > 300) cloud(start + space * 0.71, h * 0.49, h * 0.42);
  }

  const { x, radius: r } = layout.sun;
  const y = layout.sun.y - (dark ? 0 : h * 0.09);
  const sun = ctx.createLinearGradient(0, y - r, 0, y + r);
  sun.addColorStop(0, dark ? "#ffeb93" : "#fffabe");
  sun.addColorStop(1, dark ? "#ffab63" : "#ffda46");
  for (const scale of [1.4, 1.2, 1]) {
    ctx.fillStyle = scale === 1 ? sun : "#fffbc029";
    ctx.beginPath();
    ctx.arc(x, y, r * scale, 0, Math.PI * 2);
    ctx.fill();
  }
}

function skyline(ctx: Context, layout: RaceLayout, p: Palette) {
  const { width } = layout;
  const compact = layout.marginPx < 64;
  const base = Math.floor(layout.horizonY);
  const random = seededRng("avenida-blocks");
  const block = Math.max(
    16,
    Math.round(Math.min(base * 0.22, width / (compact ? 14 : 25)))
  );
  const step = Math.max(5, Math.floor(block / (compact ? 2 : 3)));
  const size = Math.floor(step * 0.53);
  for (let x = 0; x < width; x += block) {
    const height = Math.round(
      base * (0.15 + random() * (compact ? 0.22 : 0.34))
    );
    const top = base - height;
    ctx.fillStyle = p.building;
    ctx.fillRect(x, top, block, height);
    if (!compact && random() > 0.65)
      ctx.fillRect(x + step, top - step, 2, step);
    for (let y = top + 4; y < base - size; y += step) {
      for (let col = x + 3; col <= x + block - size; col += step) {
        ctx.fillStyle = random() > 0.73 ? p.lit : p.window;
        ctx.fillRect(col, y, size, Math.max(2, size - 1));
      }
    }
  }
  ctx.fillStyle = p.dark ? "#251b44" : "#32665d";
  for (let x = 0; x < width; x += 12) {
    const height = Math.floor(random() * base * 0.045) + 4;
    ctx.fillRect(x, base - height, 12, height);
  }
  ctx.fillStyle = p.stripe;
  ctx.fillRect(0, base, width, 3);
  ctx.fillStyle = p.edge;
  ctx.fillRect(0, base + 3, width, 2);
}

// The straight needs only its endpoints. Sample the bend more densely and
// let the projection taper each strip to the same vanishing point.
function pavement(ctx: Context, layout: RaceLayout, p: Palette) {
  const distances = [0];
  // Continue the pavement below the playable baseline behind the buttons.
  if (layout.roadBottom < layout.height)
    distances.unshift(
      (NEAR * (layout.roadBottom - layout.height)) /
        (layout.height - layout.horizonY)
    );
  for (let d = TRACK_BEND_START; d <= TRACK_DRAW_DISTANCE; d += 25)
    distances.push(d);
  const strip = (left: number, right: number, color: string) => {
    ctx.beginPath();
    for (const d of distances) {
      const a = project(layout, d, left);
      ctx.lineTo(a.x, a.y);
    }
    for (let i = distances.length - 1; i >= 0; i--) {
      const b = project(layout, distances[i], right);
      ctx.lineTo(b.x, b.y);
    }
    ctx.fillStyle = color;
    ctx.fill();
  };
  strip(-0.5 - CURB_WIDTH, LANES - 0.5 + CURB_WIDTH, p.edge);
  strip(-0.5, LANES - 0.5, p.track);
  for (let i = 1; i < LANES; i += 2) strip(i - 0.5, i + 0.5, "#ffffff10");
  for (let i = 0; i <= LANES; i++) {
    const half = i === 0 || i === LANES ? EDGE_HALF_WIDTH : 0.012;
    strip(i - 0.5 - half, i - 0.5 + half, p.stripe);
  }
}

export function paintAvenida(ctx: Context, layout: RaceLayout, p: Palette) {
  const { width, height, horizonY } = layout;
  // A solid base also covers fractional seams between the sky and turf.
  ctx.fillStyle = p.grass;
  ctx.fillRect(0, 0, width, height);
  const lawn = ctx.createLinearGradient(0, horizonY, 0, height);
  lawn.addColorStop(0, p.dark ? "#5a416c" : p.grass);
  lawn.addColorStop(1, p.turf);
  ctx.fillStyle = lawn;
  ctx.fillRect(0, horizonY, width, height - horizonY);
  const random = seededRng("avenida-turf");
  for (let i = 0; i < width / 4; i++) {
    ctx.fillStyle = i % 3 ? "#ffe5a22b" : "#2e26462b";
    ctx.fillRect(
      random() * width,
      horizonY + random() * (height - horizonY),
      3 + random() * 8,
      2
    );
  }
  sky(ctx, layout, p);
  skyline(ctx, layout, p);
  pavement(ctx, layout, p);
}
