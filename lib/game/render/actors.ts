import * as Phaser from "phaser";
import { LANES, GAME_COLORS, RUNNER_SPRITE } from "../config";
import { CHARACTERS, type Character } from "../characters";
import { FOODS } from "../foods";
import type { RemoteRunnerView } from "../remote-runners";
import {
  pickupRadius,
  project,
  VIEW_DISTANCE,
  type Projected,
} from "./projection";
import type { RaceLayout } from "./layout";
import type { RaceViewState } from "../simulation";

const FOOD_POOL_SIZE = 20; // reusable emoji slots for visible food

export class ActorView {
  private remoteG?: Phaser.GameObjects.Graphics; // other players' ghosts (MP only)
  // Other players drawn as their actual (animated) character sprite, pooled by
  // pubkey. A name label rides above each. Built lazily in a match only.
  private remoteSprites = new Map<string, Phaser.GameObjects.Sprite>();
  private remoteLabels = new Map<string, Phaser.GameObjects.Text>();
  private readonly runnerG: Phaser.GameObjects.Graphics; // runner shadow + vector fallback
  private runnerSprite?: Phaser.GameObjects.Sprite; // used when a sheet is present
  private foodPool: Phaser.GameObjects.Text[] = [];

  constructor(
    private readonly scene: Phaser.Scene,
    private readonly race: RaceViewState,
    private readonly fontBody: string,
    spriteKey: string,
    multiplayer: boolean
  ) {
    if (multiplayer) {
      this.remoteG = this.scene.add.graphics().setDepth(2);
      // A run animation per character whose sheet loaded, so rivals animate as
      // themselves. Keyed separately from the local "run" to avoid clashes.
      for (const c of CHARACTERS) {
        const key = `remote-run-${c.id}`;
        if (
          this.scene.textures.exists(c.sheet) &&
          !this.scene.anims.exists(key)
        ) {
          this.scene.anims.create({
            key,
            frames: this.scene.anims.generateFrameNumbers(c.sheet, {}),
            frameRate: RUNNER_SPRITE.frameRate,
            repeat: -1,
          });
        }
      }
    }
    // Reusable emoji slots for food.
    for (let i = 0; i < FOOD_POOL_SIZE; i++) {
      const txt = this.scene.add
        .text(0, 0, "", { fontSize: "28px" })
        .setOrigin(0.5)
        .setDepth(2)
        .setVisible(false);
      this.foodPool.push(txt);
    }

    this.runnerG = this.scene.add.graphics().setDepth(3);

    // If the sprite sheet loaded, build the run animation + sprite; otherwise
    // we keep using the drawn vector runner.
    if (this.scene.textures.exists(spriteKey)) {
      if (!this.scene.anims.exists("run")) {
        this.scene.anims.create({
          key: "run",
          frames: this.scene.anims.generateFrameNumbers(spriteKey, {}),
          frameRate: RUNNER_SPRITE.frameRate,
          repeat: -1,
        });
      }
      this.runnerSprite = this.scene.add
        .sprite(0, 0, spriteKey)
        .setOrigin(0.5, 1)
        .setDepth(3)
        .setVisible(false);
    }
  }

  drawFood(layout: RaceLayout, g: Phaser.GameObjects.Graphics) {
    const visible = this.race.items
      .map((f) => ({ f, def: FOODS[f.type] }))
      .filter(({ f, def }) => {
        if (!def) return false;
        const d = f.at - this.race.playerDistance;
        return !this.race.resolved.has(f.id) && d >= 0 && d <= VIEW_DISTANCE;
      })
      .map((x) => ({
        ...x,
        p: project(layout, x.f.at - this.race.playerDistance, x.f.lane),
      }))
      .sort((a, b) => a.p.s - b.p.s);

    let slot = 0;
    for (const { def, p } of visible) {
      // The 🚀 booster is drawn much bigger than the food bubbles so it clearly
      // reads as a power-up, not just another snack.
      const boost = def.kind === "boost";
      const sizeMul = boost ? 2 : 1;
      const r = pickupRadius(p.s, boost);
      const cx = p.x;
      const cy = p.y - r;
      const color = boost
        ? GAME_COLORS.boostFood
        : def.kind === "good"
          ? GAME_COLORS.goodFood
          : GAME_COLORS.junkFood;
      this.drawBubble(g, cx, cy, r, color);

      if (slot < this.foodPool.length) {
        const txt = this.foodPool[slot++];
        txt
          .setText(def.icon)
          .setPosition(cx, cy)
          .setScale(Math.max(0.3, p.s) * sizeMul)
          .setVisible(true);
      }
    }
    for (let i = slot; i < this.foodPool.length; i++) {
      this.foodPool[i].setVisible(false);
    }
  }

  /** Bubble surface (echoing cursats' bubble-surface mixin). */
  private drawBubble(
    g: Phaser.GameObjects.Graphics,
    cx: number,
    cy: number,
    r: number,
    color: number
  ) {
    g.fillStyle(color, 0.42);
    g.fillCircle(cx, cy, r);
    g.fillStyle(0xffffff, 0.16);
    g.fillCircle(cx - r * 0.22, cy - r * 0.28, r * 0.72);
    g.fillStyle(0xffffff, 0.7);
    g.fillCircle(cx - r * 0.32, cy - r * 0.34, Math.max(1, r * 0.16));
    g.lineStyle(Math.max(1, 1.5 * (r / 22)), 0xffffff, 0.5);
    g.strokeCircle(cx, cy, r);
  }

  /** A little back-view runner built from shapes, with a running animation
   *  (swinging legs/arms + bob) and a tipsy sway after a beer. */
  drawRunner(layout: RaceLayout, now: number) {
    const g = this.runnerG;
    g.clear();

    const me = project(layout, 0, this.race.playerLane);
    const sway = this.race.drunkTimer > 0 ? Math.sin(now * 0.008) * 8 : 0;

    // Animated sprite path (when a sprite sheet is present). The sprite already
    // includes its own shadow, so we don't draw the vector one here.
    if (this.runnerSprite) {
      const spr = this.runnerSprite;
      const moving = this.race.startHold <= 0 && !this.race.finished;
      if (moving && !spr.anims.isPlaying) spr.play("run");
      else if (!moving && spr.anims.isPlaying) spr.anims.pause();
      spr
        .setPosition(me.x + sway, me.y + RUNNER_SPRITE.offsetY)
        .setScale(RUNNER_SPRITE.scale)
        .setVisible(true);
      return;
    }

    // Vector fallback runner.
    const phase = this.race.playerDistance * 0.05;
    const bob = Math.sin(phase * 2) * 2.5;
    const cx = me.x + sway;
    const gy = me.y;

    const jersey = GAME_COLORS.runner; // gold
    const legCol = 0x1a2b4a;
    const skin = 0xf0b27a;

    // Shadow.
    g.fillStyle(GAME_COLORS.runnerShadow, 0.22);
    g.fillEllipse(me.x, gy - 2, 46, 12);

    const hipY = gy - 26 + bob;
    const shoulderY = gy - 50 + bob;
    const headY = gy - 60 + bob;
    const legSwing = Math.sin(phase) * 9;

    // Legs.
    g.lineStyle(8, legCol, 1);
    g.lineBetween(cx, hipY, cx - 5 + legSwing, gy);
    g.lineBetween(cx, hipY, cx + 5 - legSwing, gy - 5);

    // Arms (swing opposite the legs).
    g.lineStyle(6, jersey, 1);
    g.lineBetween(cx - 8, shoulderY + 4, cx - 11 - legSwing, shoulderY + 17);
    g.lineBetween(cx + 8, shoulderY + 4, cx + 11 + legSwing, shoulderY + 17);

    // Torso (jersey).
    g.fillStyle(jersey, 1);
    g.fillRoundedRect(cx - 10, shoulderY, 20, hipY - shoulderY + 6, 7);
    g.lineStyle(2, 0xffffff, 0.85);
    g.strokeRoundedRect(cx - 10, shoulderY, 20, hipY - shoulderY + 6, 7);

    // Head + cap.
    g.fillStyle(skin, 1);
    g.fillCircle(cx, headY, 9);
    g.fillStyle(0x16a34a, 1); // green cap
    g.fillEllipse(cx, headY - 5, 19, 10);
  }

  /** The character that owns a given lane (rivals render as their own runner). */
  private laneCharacter(lane: number): Character | undefined {
    const l = Phaser.Math.Clamp(Math.round(lane), 0, LANES - 1);
    return CHARACTERS.find((c) => c.startLane === l);
  }

  /** Other players drawn as their actual animated character on the track (with
   *  a name label), pooled by pubkey. Only those ahead of us and within view
   *  show; the rest live on the progress rail. Far-to-near so nearer ones paint on
   *  top. A remote whose sheet didn't load falls back to a colored ghost. */
  drawRemotes(layout: RaceLayout, remotes: readonly RemoteRunnerView[]) {
    const g = this.remoteG;
    if (!g) return;
    g.clear();

    const visible = remotes
      .map((r) => ({
        r,
        d: r.progress * this.race.track.length - this.race.playerDistance,
      }))
      .filter(({ d }) => d >= 0 && d <= VIEW_DISTANCE)
      .sort((a, b) => b.d - a.d);

    const drawn = new Set<string>();
    const tags: Phaser.GameObjects.Text[] = [];

    visible.forEach(({ r, d }, i) => {
      const p = project(layout, d, r.lane);
      const alpha = r.status === "finished" ? 0.5 : 1;
      // Character is keyed off the lane they *claimed* in the lobby, not the
      // live racing lane — otherwise a rival swerving into another character's
      // lane would re-render as that character on our screen.
      const character = this.laneCharacter(r.seatLane);

      // Ground shadow (kept for both the sprite and the ghost fallback).
      g.fillStyle(0x000000, 0.18);
      g.fillEllipse(p.x, p.y - 2, Math.max(10, 30 * p.s), 8 * p.s);

      if (character && this.scene.textures.exists(character.sheet)) {
        const spr = this.getRemoteSprite(r.pubkey, character.sheet);
        const moving = r.status === "running";
        const animKey = `remote-run-${character.id}`;
        if (moving) {
          if (!spr.anims.isPlaying) spr.play(animKey);
        } else if (spr.anims.isPlaying) {
          spr.anims.pause();
        }
        spr
          .setPosition(p.x, p.y + RUNNER_SPRITE.offsetY * p.s)
          .setScale(RUNNER_SPRITE.scale * p.s)
          .setAlpha(alpha)
          // Nearer rivals (later in the far-to-near list) sit on top.
          .setDepth(2 + i * 0.001)
          .setVisible(true);
        this.drawRemoteLabel(r, p, layout, tags);
        drawn.add(r.pubkey);
      } else {
        // No sheet → translucent colored ghost (same shape as before).
        const h = Math.max(10, 46 * p.s);
        const w = Math.max(5, 16 * p.s);
        g.fillStyle(r.color, r.status === "finished" ? 0.35 : 0.62);
        g.fillRoundedRect(
          p.x - w / 2,
          p.y - h,
          w,
          h * 0.72,
          Math.max(2, 6 * p.s)
        );
        g.fillCircle(p.x, p.y - h, w * 0.5);
      }
    });

    // Hide any pooled sprite/label whose runner isn't on screen this frame.
    for (const [pubkey, spr] of this.remoteSprites) {
      if (!drawn.has(pubkey)) {
        spr.setVisible(false);
        this.remoteLabels.get(pubkey)?.setVisible(false);
      }
    }
  }

  /** Get (or lazily create) the pooled sprite for a remote runner. */
  private getRemoteSprite(
    pubkey: string,
    sheet: string
  ): Phaser.GameObjects.Sprite {
    let spr = this.remoteSprites.get(pubkey);
    if (!spr) {
      spr = this.scene.add.sprite(0, 0, sheet).setOrigin(0.5, 1).setDepth(2);
      this.remoteSprites.set(pubkey, spr);
    } else if (spr.texture.key !== sheet) {
      spr.setTexture(sheet);
    }
    return spr;
  }

  /** A small name tag floating above a remote runner. */
  private drawRemoteLabel(
    r: RemoteRunnerView,
    p: Projected,
    layout: RaceLayout,
    tags: Phaser.GameObjects.Text[]
  ): void {
    if (!r.name) {
      this.remoteLabels.get(r.pubkey)?.setVisible(false);
      return;
    }
    let label = this.remoteLabels.get(r.pubkey);
    if (!label) {
      label = this.scene.add
        .text(0, 0, "", {
          fontFamily: this.fontBody,
          fontSize: "12px",
          color: "#ffffff",
          stroke: "#0b1f33",
          strokeThickness: 3,
        })
        .setOrigin(0.5, 1)
        .setDepth(7);
      this.remoteLabels.set(r.pubkey, label);
    }
    const chars = Array.from(r.name.replace(/\s+/g, " "));
    const limit = layout.width < 500 ? 10 : 18;
    const name =
      chars.length > limit
        ? chars.slice(0, limit - 1).join("") + "…"
        : chars.join("");
    label.setText(name).setScale(Math.max(0.78, p.s));
    const margin = label.displayWidth / 2 + 5;
    const x = Phaser.Math.Clamp(p.x, margin, layout.width - margin);
    const y = p.y - 116 * p.s;
    // The rail keeps every rival visible when tags would cover one another
    // or rise into the region reserved for signs and pickup messages.
    const crowded = tags.some(
      (tag) =>
        Math.abs(tag.x - x) < (tag.displayWidth + label.displayWidth) / 2 + 3 &&
        Math.abs(tag.y - y) <
          Math.max(tag.displayHeight, label.displayHeight) + 2
    );
    label
      .setPosition(x, y)
      .setAlpha(r.status === "finished" ? 0.6 : 1)
      .setVisible(!crowded && y - label.displayHeight > layout.pickupTop);
    if (label.visible) tags.push(label);
  }
}
