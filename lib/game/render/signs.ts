import type * as Phaser from "phaser";
import { SIGNS } from "../track";
import type { RaceLayout } from "./layout";
import type { RaceViewState } from "../simulation";
import type { BoardColors } from "./avenida";
import { SIGN_DISTANCE, placeSign, type MessageBounds } from "./sign-layout";

const SIGN_POOL_SIZE = 6;
type Panel = NonNullable<ReturnType<typeof placeSign>>;
type Slot = {
  label: Phaser.GameObjects.Text;
  message?: string;
  width?: number;
  height?: number;
  fit: number;
};

// Respect explicit line breaks. Balance longer single-line slogans at a space.
function balance(text: string) {
  if (text.includes("\n") || text.length < 16) return text;
  const mid = text.length / 2;
  let best = -1;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === " " && Math.abs(i - mid) < Math.abs(best - mid)) best = i;
  }
  return best < 0 ? text : text.slice(0, best) + "\n" + text.slice(best + 1);
}

export class SignView {
  private readonly slots: Slot[] = [];
  private active?: Slot;

  constructor(
    scene: Phaser.Scene,
    private readonly race: RaceViewState,
    private readonly signs: readonly string[],
    fontDisplay: string
  ) {
    for (let i = 0; i < SIGN_POOL_SIZE; i++) {
      const label = scene.add
        .text(0, 0, "", {
          fontFamily: fontDisplay,
          fontSize: "40px",
          fontStyle: "bold",
          align: "center",
        })
        .setOrigin(0.5)
        .setDepth(2)
        .setVisible(false);
      this.slots.push({ label, fit: 1 });
    }
  }

  draw(
    layout: RaceLayout,
    g: Phaser.GameObjects.Graphics,
    colors: BoardColors,
    message?: MessageBounds
  ) {
    const area = layout.signs;
    let active: Slot | undefined;
    if (area && this.signs.length) {
      for (const sign of SIGNS) {
        const d = sign.at - this.race.playerDistance;
        if (d < 0) continue;
        if (d > SIGN_DISTANCE) break;
        const panel = placeSign(area, sign.side, d, message);
        if (!panel) continue;
        active = this.slots[sign.text % this.slots.length];
        const slogan = this.signs[sign.text % this.signs.length];
        const { label } = active;
        if (
          active.message !== slogan ||
          active.width !== area.width ||
          active.height !== area.height
        ) {
          // Measure at 2x only on content/layout changes, never while approaching.
          label.setText(balance(slogan));
          active.fit = Math.min(
            0.56,
            (area.width - 24) / label.width,
            (area.height - 14) / label.height
          );
          active.message = slogan;
          active.width = area.width;
          active.height = area.height;
        }
        if (label.style.color !== colors.post) label.setColor(colors.post);
        label
          .setPosition(panel.x, panel.y)
          .setScale(active.fit * panel.scale)
          .setRotation(panel.tilt)
          .setAlpha(panel.alpha)
          .setVisible(true);
        this.frame(g, panel, colors, sign.side);
        break;
      }
    }
    if (this.active !== active) this.active?.label.setVisible(false);
    this.active = active;
  }

  private frame(
    g: Phaser.GameObjects.Graphics,
    p: Panel,
    colors: BoardColors,
    side: number
  ) {
    const { x, y, w, h, feet, offset, alpha, tilt } = p;
    const board = side < 0 ? colors.pink : colors.mint;
    g.fillStyle(colors.ink, alpha);
    for (const dx of [-offset, offset])
      g.fillRect(x + dx - 2.5, y, 5, feet - y);
    g.save();
    g.translateCanvas(x, y);
    g.rotateCanvas(tilt);
    g.fillRoundedRect(-w / 2, -h / 2, w, h + 3, 7);
    g.fillStyle(colors.stripe, alpha);
    g.fillRoundedRect(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6, 4);
    g.fillStyle(board, alpha);
    g.fillRoundedRect(-w / 2 + 5, -h / 2 + 5, w - 10, h - 10, 3);
    g.restore();
  }
}
