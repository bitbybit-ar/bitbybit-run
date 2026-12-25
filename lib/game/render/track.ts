import type * as Phaser from "phaser";
import { LANES, GAME_COLORS } from "../config";
import {
  type BoardColors,
  avenidaPalette,
  paintAvenida,
  CURB_WIDTH,
  EDGE_HALF_WIDTH,
} from "./avenida";
import { project, NEAR, VIEW_DISTANCE, TRACK_BEND_START } from "./projection";
import type { RaceLayout } from "./layout";
import type { RaceViewState } from "../simulation";

const START_LINE_WORLD = 0; // start line at the very start of the race
const NUMBERS_WORLD = 22; // lane numbers painted just past the start line
const CURB_PERIOD = 100; // course units between the start of two light strips

export class TrackView {
  private readonly backdrop: Phaser.Textures.CanvasTexture;
  private readonly bg: Phaser.GameObjects.Image;
  boards!: BoardColors;
  private startNumbers: Phaser.GameObjects.Text[] = [];

  constructor(
    private readonly scene: Phaser.Scene,
    private readonly race: RaceViewState,
    private readonly fontBody: string,
    private layout: RaceLayout
  ) {
    // Bake once for both WebGL and Canvas. No per-frame skyline commands.
    const key = "avenida";
    this.backdrop = scene.textures.createCanvas(
      key,
      layout.width,
      layout.height
    )!;
    this.bg = scene.add.image(0, 0, key).setOrigin(0).setDepth(0);
    // next-themes also updates this attribute for OS preference changes.
    const observer = new MutationObserver(() =>
      this.drawBackground(this.layout)
    );
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    const disconnect = () => observer.disconnect();
    scene.events.once("shutdown", () => {
      scene.events.off("destroy", disconnect);
      disconnect();
      scene.textures.remove(key);
    });
    scene.events.once("destroy", disconnect);
    this.drawBackground(layout);
    this.createStartMarkers();
  }

  /** Lane-number labels (1..LANES), positioned every frame by drawStart. */
  private createStartMarkers() {
    for (let i = 0; i < LANES; i++) {
      const txt = this.scene.add
        .text(0, 0, String(i + 1), {
          fontFamily: this.fontBody,
          fontSize: "40px",
          color: "#ffffff",
          fontStyle: "bold",
          stroke: "#c9692f",
          strokeThickness: 3,
        })
        .setOrigin(0.5)
        .setDepth(2)
        .setVisible(false);
      this.startNumbers.push(txt);
    }
  }

  private lerp(a: number, b: number, t: number) {
    return a + (b - a) * t;
  }

  drawBackground(layout: RaceLayout) {
    this.layout = layout;
    const { width, height } = layout;
    // React can detach the canvas before Phaser handles its destroy frame.
    // A theme mutation in that interval has no inherited CSS colors.
    const canvas = this.scene.game.canvas;
    if (!canvas?.isConnected) return;
    const palette = avenidaPalette(canvas);
    this.boards = palette.boards;
    if (width < 1 || height < 1) return;
    this.backdrop.setSize(width, height);
    paintAvenida(this.backdrop.getContext(), layout, palette);
    this.backdrop.refresh();
    this.bg.setSizeToFrame();
  }

  // Same world coordinates as the pickups. A stop freezes the stripes and
  // a setback or reconnect places them at the restored distance immediately.
  drawCurbs(g: Phaser.GameObjects.Graphics) {
    const layout = this.layout;
    const phase = this.race.playerDistance % CURB_PERIOD;
    g.fillStyle(this.boards.stripe, 1);
    for (let d = -phase; d < TRACK_BEND_START; d += CURB_PERIOD) {
      const end = Math.min(d + CURB_PERIOD / 2, TRACK_BEND_START);
      if (end <= 0) continue;
      const a = project(layout, Math.max(0, d), -0.5);
      const b = project(layout, end, -0.5);
      const aw = layout.laneSpacing * a.s;
      const bw = layout.laneSpacing * b.s;
      for (let side = 0; side <= 1; side++) {
        const inner = side ? LANES + EDGE_HALF_WIDTH : -EDGE_HALF_WIDTH;
        const outer = side ? LANES + CURB_WIDTH : -CURB_WIDTH;
        g.beginPath();
        g.moveTo(a.x + aw * inner, a.y);
        g.lineTo(a.x + aw * outer, a.y);
        g.lineTo(b.x + bw * outer, b.y);
        g.lineTo(b.x + bw * inner, b.y);
        g.closePath();
        g.fillPath();
      }
    }
  }

  /** Start line + lane numbers at the start of the track (only visible at the
   *  beginning; they recede out of view once running, like the finish line). */
  drawStart(layout: RaceLayout, g: Phaser.GameObjects.Graphics) {
    const lineD = START_LINE_WORLD - this.race.playerDistance;
    if (lineD > -40 && NEAR + lineD > 1) {
      const sl = project(layout, lineD, -0.5);
      const sr = project(layout, lineD, LANES - 0.5);
      g.lineStyle(Math.max(4, 12 * Math.min(1.2, sl.s)), 0xffffff, 1);
      g.lineBetween(sl.x, sl.y, sr.x, sr.y);
    }

    const d = NUMBERS_WORLD - this.race.playerDistance;
    const show = d > -26 && NEAR + d > 1;
    for (let i = 0; i < LANES; i++) {
      const txt = this.startNumbers[i];
      if (!show) {
        txt.setVisible(false);
        continue;
      }
      const p = project(layout, d, i);
      txt
        .setVisible(p.y < layout.height + 80)
        .setPosition(p.x, p.y)
        .setScale(p.s, p.s * 0.55);
    }
  }

  drawFinish(layout: RaceLayout, g: Phaser.GameObjects.Graphics) {
    // Finish line — a black/white checker band, if within view.
    const finishD = this.race.track.length - this.race.playerDistance;
    if (finishD >= 0 && finishD <= VIEW_DISTANCE) {
      const l = project(layout, finishD, -0.5);
      const r = project(layout, finishD, LANES - 0.5);
      const thick = Math.max(3, 11 * l.s);
      g.lineStyle(thick, GAME_COLORS.finish, 1);
      g.lineBetween(l.x, l.y, r.x, r.y);
      const segs = 16;
      g.lineStyle(thick, 0x000000, 1);
      for (let i = 0; i < segs; i += 2) {
        const t0 = i / segs;
        const t1 = (i + 1) / segs;
        g.lineBetween(
          this.lerp(l.x, r.x, t0),
          this.lerp(l.y, r.y, t0),
          this.lerp(l.x, r.x, t1),
          this.lerp(l.y, r.y, t1)
        );
      }
    }
  }
}
