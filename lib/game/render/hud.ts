import type * as Phaser from "phaser";
import { BOOST, GAME_COLORS, FOOD_ICONS } from "../config";
import { laneColor, type RemoteRunnerView } from "../remote-runners";
import type { Panel, PressedButtons, RaceLayout } from "./layout";
import type { RaceViewState } from "../simulation";
import { progressMarkers } from "./progress";

const GOLD = 0xffda76;
const PINK = 0xff84ab;
const SHADOW = 0x120d27;
type Label = Phaser.GameObjects.Text;

export class RaceHud {
  private readonly g: Phaser.GameObjects.Graphics;
  private readonly score: Label;
  private readonly time: Label;
  private readonly percent: Label;
  private readonly flag: Label;
  private readonly energy: Label;
  private readonly poison: Label;
  private readonly toastText: Label;
  private readonly accel: Label;
  private toastTimer = 0;
  private layout: RaceLayout;

  constructor(
    scene: Phaser.Scene,
    private readonly race: RaceViewState,
    layout: RaceLayout,
    fontBody: string,
    fontDisplay: string
  ) {
    this.layout = layout;
    this.g = scene.add.graphics().setDepth(8);
    const label = (
      text: string,
      size: number,
      font = fontBody,
      color = "#ffffff"
    ) =>
      scene.add
        .text(0, 0, text, {
          fontFamily: font,
          fontSize: size + "px",
          color,
          fontStyle: "bold",
          resolution: 2,
        })
        .setOrigin(0.5)
        .setDepth(10);
    this.score = label("", 21, fontDisplay, "#ffda76");
    this.time = label("", 16);
    this.percent = label("", 15);
    this.flag = label("🏁", 16);
    this.energy = label(FOOD_ICONS.good, 17);
    this.poison = label(FOOD_ICONS.junk, 16);
    this.accel = label("⚡", 30).setVisible(false);
    this.toastText = label("", 24, fontDisplay)
      .setAlign("center")
      .setStroke("#211836", 4);
    this.resize(layout);
  }

  resize(layout: RaceLayout) {
    this.layout = layout;
    const { rail, score, meters, poison, vertical } = layout.hud;
    const cy = rail.y + rail.height / 2;
    this.percent.setPosition(
      vertical ? rail.x + rail.width / 2 : rail.x + 24,
      vertical ? rail.y + rail.height - 17 : cy
    );
    this.flag.setPosition(
      vertical ? rail.x + rail.width / 2 : rail.x + rail.width - 14,
      vertical ? rail.y + 15 : cy
    );
    this.energy.setPosition(meters.x + 17, meters.y + (vertical ? 20 : 13));
    this.poison.setPosition(poison.x + 17, poison.y + (vertical ? 48 : 13));
    const middle = score.y + score.height / 2;
    this.score.setPosition(score.x + score.width * 0.27, middle);
    this.time.setPosition(score.x + score.width * 0.76, middle);
    const button = layout.touchButtons.find((b) => b.kind === "accel");
    if (button)
      this.accel.setPosition(button.cx, button.cy).setScale(button.r / 30);
    this.fitToast();
  }

  private fitToast() {
    const { toast, width, roadBottom } = this.layout;
    const finish = this.race.finished;
    const text = this.toastText;
    const wrap = finish ? width * 0.9 : toast.wrap;
    text
      .setPosition(toast.x, finish ? roadBottom * 0.53 : toast.y)
      .setFontSize(finish ? 26 : toast.height >= 50 ? 25 : 16)
      .setWordWrapWidth(wrap);
    text.setScale(
      Math.min(
        1,
        wrap / Math.max(1, text.width),
        (finish ? roadBottom * 0.55 : toast.height) / Math.max(1, text.height)
      )
    );
  }

  get messageBounds() {
    const text = this.toastText;
    if (!text.text) return undefined;
    const dx = text.displayWidth / 2,
      dy = text.displayHeight / 2;
    return {
      left: text.x - dx,
      right: text.x + dx,
      top: text.y - dy,
      bottom: text.y + dy,
    };
  }

  showToast(msg: string, seconds: number) {
    this.toastText.setText(msg);
    this.toastTimer = seconds;
    this.fitToast();
  }

  draw(
    dt: number,
    remotes: readonly RemoteRunnerView[],
    pressed: PressedButtons
  ) {
    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0) this.toastText.setText("");
    }
    this.g.clear();
    this.drawProgress(remotes);
    this.drawScore();
    this.drawMeters();
    this.drawControls(pressed);
  }

  private panel({ x, y, width, height }: Panel) {
    const r = Math.min(22, height / 2);
    this.g.fillStyle(SHADOW, 0.58).fillRoundedRect(x, y + 3, width, height, r);
    this.g
      .fillStyle(GAME_COLORS.hudPanel, 0.97)
      .fillRoundedRect(x, y, width, height, r);
  }

  private drawProgress(remotes: readonly RemoteRunnerView[]) {
    const { rail, vertical } = this.layout.hud;
    this.panel(rail);
    const geometry = this.layout.hud.geometry;
    const { start, end, center } = geometry;
    const progress = Math.min(
      1,
      this.race.playerDistance / this.race.track.length
    );
    const pct = this.race.finished ? 100 : Math.floor(progress * 100);
    this.percent.setText(pct + "%");
    const g = this.g;
    const line = (to: number, color: number) => {
      g.lineStyle(4, color, 1);
      if (vertical) g.lineBetween(center, start, center, to);
      else g.lineBetween(start, center, to, center);
    };
    line(end, 0x71657e);
    line(start + (end - start) * progress, PINK);
    const markers = progressMarkers(
      geometry,
      {
        progress,
        lane: this.race.playerLane,
        color: this.layout.hud.multiplayer
          ? laneColor(this.race.startLane)
          : PINK,
      },
      remotes
    );
    // Connect each lateral lane offset to its actual distance.
    if (remotes.length) {
      for (const m of markers) {
        g.lineStyle(1.5, m.color, 0.9);
        g.lineBetween(
          vertical ? center : m.x,
          vertical ? m.y : center,
          m.x,
          m.y
        );
      }
    }
    for (const m of markers) {
      g.fillStyle(m.color, 1).fillCircle(m.x, m.y, m.self ? 4.5 : 3.5);
      if (m.self) g.lineStyle(1.8, 0xffffff, 1).strokeCircle(m.x, m.y, 5);
    }
  }

  private drawScore() {
    const { score } = this.layout.hud;
    this.panel(score);
    const div = score.x + score.width * 0.53;
    this.g
      .lineStyle(1, 0xffffff, 0.25)
      .lineBetween(div, score.y + 10, div, score.y + score.height - 10);
    const max = score.width / 2 - 10;
    this.score.setText(this.race.points + " pts");
    this.time.setText(this.race.elapsed.toFixed(1) + " s");
    this.score.setScale(Math.min(1, max / this.score.width));
    this.time.setScale(Math.min(1, max / this.time.width));
  }

  private drawMeters() {
    const { meters, poison, vertical } = this.layout.hud;
    this.panel(meters);
    if (!vertical) this.panel(poison);
    const g = this.g;
    const width = meters.width - 44;
    const bar = (icon: Label, value: number, color: number) => {
      const x = icon.x + 14,
        y = icon.y - 5;
      g.fillStyle(0x514963, 1).fillRoundedRect(x, y, width, 10, 5);
      const fill = width * Math.max(0, Math.min(1, value));
      if (fill > 0)
        g.fillStyle(color, 1).fillRoundedRect(
          x,
          y,
          fill,
          10,
          Math.min(fill / 2, 5)
        );
    };
    bar(this.energy, this.race.energy, GAME_COLORS.energy);
    bar(this.poison, this.race.poison, GAME_COLORS.poison);
    const boost = this.race.boostTimer;
    this.energy.setText(boost > 0 ? "🚀" : FOOD_ICONS.good);
    if (boost > 0)
      g.fillStyle(GOLD, 1).fillRect(
        this.energy.x + 14,
        this.energy.y + 7,
        (width * boost) / BOOST.seconds,
        3
      );
  }

  private drawControls(pressed: PressedButtons) {
    const g = this.g;
    this.accel.setVisible(false);
    if (this.race.finished) return;
    for (const b of this.layout.touchButtons) {
      const active = pressed[b.kind],
        sprint = b.kind === "accel";
      const { cx: x, cy, r } = b;
      const y = cy + (active ? 2 : 0);
      g.fillStyle(SHADOW, 0.85).fillCircle(x, cy + 4, r);
      g.fillStyle(
        active ? (sprint ? 0x9f503a : 0x91446c) : sprint ? 0x63304e : 0x261b3d,
        0.95
      ).fillCircle(x, y, r);
      g.lineStyle(active ? 3 : 2, sprint ? GOLD : 0xede5fc, 1).strokeCircle(
        x,
        y,
        r - 1
      );
      if (sprint) {
        this.accel.setVisible(true).setY(y);
      } else {
        const s = r * 0.38,
          dir = b.kind === "left" ? -1 : 1;
        g.fillStyle(0xffffff, 1).fillTriangle(
          x - s * 0.6 * dir,
          y - s,
          x - s * 0.6 * dir,
          y + s,
          x + s * 0.8 * dir,
          y
        );
      }
    }
  }
}
