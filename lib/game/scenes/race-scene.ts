import * as Phaser from "phaser";
import { LANES, VIEW, RUNNER_SPRITE } from "../config";
import { TRACK, buildTrack } from "../track";
import { Sound, preloadSounds } from "../sound";
import { CHARACTERS } from "../characters";
import type { RaceNet } from "../race-net";
import type { RemoteRunnerView } from "../remote-runners";
import { RaceSimulation, type RaceEvent } from "../simulation";
import { raceLayout, type RaceLayout } from "../render/layout";
import { TrackView } from "../render/track";
import { SignView } from "../render/signs";
import { ActorView } from "../render/actors";
import { RaceHud } from "../render/hud";

export type GameStrings = {
  go: string;
  finish: string;
  again: string;
  /** Touch variant of `again` — restart is a screen tap, not the R key. */
  againTouch: string;
  /** Shown on the finish overlay of a solo practice run, to make clear it
   *  doesn't persist to the leaderboard. Absent for matches and the demo. */
  practiceNote?: string;
  goodPhrases: string[];
  badPhrases: string[];
  boostPhrases: string[];
  bathrooms: string[];
  signs: string[];
};

const DEFAULT_STRINGS: GameStrings = {
  go: "GO!",
  finish: "🏁 FINISH!",
  again: "press R to race again",
  againTouch: "tap to race again",
  goodPhrases: ["yum! 😋", "pure energy ⚡"],
  badPhrases: ["ugh, bad idea 🤢"],
  boostPhrases: ["full speed! 🚀", "turbo on ⚡"],
  bathrooms: ["🚽 Bathroom break!"],
  signs: ["PROOF OF RUN"],
};

/** Phaser owns the lifecycle and input. Simulation runs once before drawing.
 * React owns RaceNet, which survives the lobby-to-race transition.
 */
export class RaceScene extends Phaser.Scene {
  private simulation!: RaceSimulation;
  private layout!: RaceLayout;
  private course!: TrackView;
  private signs!: SignView;
  private actors!: ActorView;
  private hud!: RaceHud;
  private world!: Phaser.GameObjects.Graphics; // food bubbles, signs, finish
  private spriteKey = RUNNER_SPRITE.path; // texture key for the chosen character
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys!: Record<string, Phaser.Input.Keyboard.Key>;

  // Fonts (pulled from the CSS variables set by next/font).
  private fontBody = '"Nunito Sans", sans-serif';
  private fontDisplay = '"Nunito", sans-serif';

  // Localized in-game strings (handed in via the game registry).
  private strings: GameStrings = DEFAULT_STRINGS;

  // Live match id (when in a match) — keys the resume-on-reconnect store.
  private matchId?: string;
  // Accumulates dt to throttle persisting progress for reconnects (seconds).
  private resumeSaveAcc = 0;

  private touchSprint = false; // held while a finger is on the accelerate button
  // On-screen gamepad (touch only). Left/right buttons under the left thumb
  // change lane; a big accelerate button under the right thumb holds sprint.
  // Drawn in-canvas (not HTML) so multitouch, hit-testing and pressed-state all
  // live in the game loop — two thumbs can steer and accelerate at once.
  private touchControls = false; // true only on coarse-pointer (touch) devices
  private btnPressed = { left: false, right: false, accel: false };
  private prevLeft = false; // last frame's left/right press, for tap edge-detect
  private prevRight = false;

  // Multiplayer (absent in single-player). When a RaceNet is in the registry
  // we broadcast our own runner and render everyone else's.
  private net?: RaceNet;
  private remotes: RemoteRunnerView[] = []; // smoothed remote runners this frame
  private finishReported = false; // guard so finish is announced once

  constructor() {
    super({ key: "RaceScene" });
  }

  preload() {
    // Load the chosen character's sprite sheet (set in preBoot). A 404 just
    // means we fall back to the vector runner — swallow the load error.
    this.load.on("loaderror", () => {});
    const ch = this.registry.get("character") as
      | { sheet: string; frameWidth: number; frameHeight: number }
      | undefined;
    this.spriteKey = ch?.sheet ?? RUNNER_SPRITE.path;
    this.load.spritesheet(this.spriteKey, this.spriteKey, {
      frameWidth: ch?.frameWidth ?? RUNNER_SPRITE.frameWidth,
      frameHeight: ch?.frameHeight ?? RUNNER_SPRITE.frameHeight,
    });

    // In a match, also load every character sheet so rivals render as their
    // real (animated) character, not a colored dot. Keyed by sheet path, so a
    // sheet shared with the local runner isn't loaded twice.
    if (this.registry.get("raceNet")) {
      for (const c of CHARACTERS) {
        if (this.textures.exists(c.sheet) || c.sheet === this.spriteKey) {
          continue;
        }
        this.load.spritesheet(c.sheet, c.sheet, {
          frameWidth: c.frameWidth,
          frameHeight: c.frameHeight,
        });
      }
    }
  }

  create() {
    this.readFonts();
    const s = this.registry.get("strings") as GameStrings | undefined;
    if (s) this.strings = s;

    // Each character owns a starting lane (Sprinter 1 … Bitcoin 4).
    const ch = this.registry.get("character") as SpriteChoice | undefined;

    const startLane = Phaser.Math.Clamp(
      ch?.startLane ?? Math.round((LANES - 1) / 2),
      0,
      LANES - 1
    );
    // Per-match track: seed the obstacle/food layout off the matchId so every
    // player in this match shares the exact same track (no syncing needed).
    this.matchId = this.registry.get("matchId") as string | undefined;
    const track = this.matchId ? buildTrack(this.matchId) : TRACK;
    // Multiplayer: optional realtime port (set by the lobby). Absent in
    // single-player, in which case none of the broadcast/ghost code runs.
    this.net = this.registry.get("raceNet") as RaceNet | undefined;

    this.simulation = new RaceSimulation(track, startLane);
    this.touchControls = this.isCoarsePointer();
    this.layout = raceLayout(
      this.scale.width,
      this.scale.height,
      this.touchControls,
      !!this.net
    );
    this.course = new TrackView(
      this,
      this.simulation,
      this.fontBody,
      this.layout
    );
    this.signs = new SignView(
      this,
      this.simulation,
      this.strings.signs,
      this.fontDisplay
    );
    this.world = this.add.graphics().setDepth(1);
    this.actors = new ActorView(
      this,
      this.simulation,
      this.fontBody,
      this.spriteKey,
      !!this.net
    );
    this.hud = new RaceHud(
      this,
      this.simulation,
      this.layout,
      this.fontBody,
      this.fontDisplay
    );

    const kb = this.input.keyboard!;
    this.cursors = kb.createCursorKeys();
    this.keys = kb.addKeys("W,A,S,D,R") as Record<
      string,
      Phaser.Input.Keyboard.Key
    >;

    // Touch input: on a touch device we draw an on-screen gamepad (left/right
    // lane buttons + an accelerate button). A single pointerdown is still used
    // to restart with a tap once the race is finished.
    this.input.on("pointerdown", this.onPointerDown, this);

    // Build the on-screen gamepad on touch devices only (matches the CSS legend
    // swap in game-controls). Enable extra pointers so two thumbs register at
    // once — without this Phaser tracks a single touch and you can't steer and
    // accelerate together.
    if (this.touchControls) {
      this.input.addPointer(2);
    }

    // Responsive: the canvas follows its parent (Scale.RESIZE), so recompute the
    // layout and redraw the static backdrop whenever the viewport changes.
    this.scale.on(Phaser.Scale.Events.RESIZE, this.onResize, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off(Phaser.Scale.Events.RESIZE, this.onResize, this);
      this.input.off("pointerdown", this.onPointerDown, this);
    });

    this.resetRace();

    const resumed = this.loadResume();
    if (resumed !== null) this.simulation.resume(resumed);
  }

  private onPointerDown() {
    // Once finished, a tap anywhere restarts a solo race (the gamepad is hidden).
    // In a match the result stands — no restart. While racing, the gamepad
    // buttons are read every frame in updateTouch(), not here.
    if (this.simulation.finished && !this.net) this.resetRace();
  }

  /** True on touch-primary devices (coarse pointer) — mirrors the CSS legend
   *  swap so the on-screen gamepad shows exactly where the tap hints would. */
  private isCoarsePointer(): boolean {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(pointer: coarse)").matches;
  }

  /** Read the on-screen gamepad from the live pointers each frame. Acceleration
   *  is held while any finger sits on the accel button; lane changes fire once
   *  per fresh press (edge-detected) so a held finger doesn't keep shifting.
   *  Reading raw pointers (rather than per-button events) makes multitouch — two
   *  thumbs at once — work without any stuck-button bookkeeping. */
  private updateTouch(racing: boolean): void {
    if (!this.touchControls) return;
    let accel = false;
    let left = false;
    let right = false;
    for (const p of this.input.manager.pointers) {
      if (!p.isDown) continue;
      for (const b of this.layout.touchButtons) {
        const dx = p.x - b.cx;
        const dy = p.y - b.cy;
        if (dx * dx + dy * dy > b.r * b.r) continue;
        if (b.kind === "accel") accel = true;
        else if (b.kind === "left") left = true;
        else right = true;
      }
    }
    this.btnPressed = { left, right, accel };

    if (!racing) {
      this.touchSprint = false;
      this.prevLeft = left;
      this.prevRight = right;
      return;
    }
    this.touchSprint = accel;
    if (left && !this.prevLeft) {
      this.simulation.changeLane(-1);
      Sound.lane();
    }
    if (right && !this.prevRight) {
      this.simulation.changeLane(1);
      Sound.lane();
    }
    this.prevLeft = left;
    this.prevRight = right;
  }

  private onResize() {
    this.layout = raceLayout(
      this.scale.width,
      this.scale.height,
      this.touchControls,
      !!this.net
    );
    this.course.drawBackground(this.layout);
    this.hud.resize(this.layout);
  }

  private readFonts() {
    if (typeof document === "undefined") return;
    const css = getComputedStyle(document.documentElement);
    const body = css.getPropertyValue("--font-body").trim();
    const display = css.getPropertyValue("--font-display").trim();
    if (body) this.fontBody = `${body}, "Nunito Sans", sans-serif`;
    if (display) this.fontDisplay = `${display}, "Nunito", sans-serif`;
  }

  private resetRace() {
    this.simulation.reset();
    this.resetFeedback();
  }

  private resetFeedback() {
    this.touchSprint = false;
    this.btnPressed = { left: false, right: false, accel: false };
    this.prevLeft = false;
    this.prevRight = false;
    this.finishReported = false;

    this.hud.showToast("", 0);
  }

  /** sessionStorage key for this match's resume progress (null if not a match). */
  private resumeKey(): string | null {
    return this.net && this.matchId ? `bbr:dist:${this.matchId}` : null;
  }

  /** Saved distance for this match, or null (no match / no save / bad value). */
  private loadResume(): number | null {
    const key = this.resumeKey();
    if (!key) return null;
    try {
      const raw = window.sessionStorage.getItem(key);
      if (raw === null) return null;
      const dist = Number(raw);
      return Number.isFinite(dist) &&
        dist > 0 &&
        dist < this.simulation.track.length
        ? dist
        : null;
    } catch {
      return null;
    }
  }

  /** Persist current distance so a reload mid-race can resume (throttled). */
  private persistResume(dt: number): void {
    const key = this.resumeKey();
    if (!key || this.simulation.finished) return;
    this.resumeSaveAcc += dt;
    if (this.resumeSaveAcc < 1) return; // ~1 Hz is plenty
    this.resumeSaveAcc = 0;
    try {
      window.sessionStorage.setItem(
        key,
        String(Math.round(this.simulation.playerDistance))
      );
    } catch {
      // Storage unavailable (private mode / quota) — resume is best-effort.
    }
  }

  /** Drop the saved progress (race over — a fresh run must start from zero). */
  private clearResume(): void {
    const key = this.resumeKey();
    if (!key) return;
    try {
      window.sessionStorage.removeItem(key);
    } catch {
      // Ignore — nothing to clean up if storage is unavailable.
    }
  }

  private pick(arr: string[]): string {
    if (!arr || arr.length === 0) return "";
    return arr[Math.floor(Math.random() * arr.length)];
  }

  update(time: number, delta: number) {
    const dt = delta / 1000;

    const race = this.simulation;
    const racing = race.racing;
    this.updateTouch(racing);
    if (race.finished) {
      if (!this.net && Phaser.Input.Keyboard.JustDown(this.keys.R))
        this.resetRace();
    } else {
      if (racing) this.handleInput();
      const restart = racing && Phaser.Input.Keyboard.JustDown(this.keys.R);
      const events = race.step(dt, {
        sprint:
          this.cursors.up.isDown ||
          this.keys.W.isDown ||
          (!restart && this.touchSprint),
        brake: this.cursors.down.isDown || this.keys.S.isDown,
        restart,
      });
      for (const event of events) this.handleEvent(event);
      if (racing) this.persistResume(dt);
    }
    // Multiplayer: broadcast our own state (throttled in the client) and pull
    // the smoothed remote runners to draw this frame.
    if (this.net) {
      if (!this.simulation.finished) this.publishSelf();
      this.remotes = this.net.frame(time);
    }

    this.world.clear();
    this.course.drawCurbs(this.world);
    this.course.drawFinish(this.layout, this.world);
    this.signs.draw(
      this.layout,
      this.world,
      this.course.boards,
      this.hud.messageBounds
    );
    this.actors.drawFood(this.layout, this.world);
    this.course.drawStart(this.layout, this.world);
    if (this.net) this.actors.drawRemotes(this.layout, this.remotes);
    this.actors.drawRunner(this.layout, time);
    this.hud.draw(dt, this.remotes, this.btnPressed);
  }

  private handleEvent(event: RaceEvent) {
    switch (event.type) {
      case "go":
        this.hud.showToast(this.strings.go, 0.7);
        if (this.simulation.elapsed === 0) this.registry.get("onStart")?.();
        Sound.go();
        // Warm the boost clip cache so the first 🚀 pickup plays instantly.
        preloadSounds();
        break;
      case "reset":
        this.resetFeedback();
        break;
      case "pickup": {
        const { food } = event;
        const phrases =
          food.kind === "boost"
            ? this.strings.boostPhrases
            : food.kind === "good"
              ? this.strings.goodPhrases
              : this.strings.badPhrases;
        this.hud.showToast(`${food.icon} ${this.pick(phrases)}`, 2.5);
        if (food.kind === "boost") Sound.boost();
        else if (food.kind === "good") Sound.eatGood();
        else if (food.id === "beer") Sound.drunk();
        else Sound.eatJunk();
        break;
      }
      case "bathroom":
        this.hud.showToast(this.pick(this.strings.bathrooms), 1.7);
        Sound.bathroom();
        break;
      case "finish":
        this.reportFinish();
        break;
    }
  }

  /** Broadcast the local runner over the match (no-op without a RaceNet). */
  private publishSelf() {
    this.net?.publishSelf({
      progress: Math.min(
        1,
        this.simulation.playerDistance / this.simulation.track.length
      ),
      lane: Phaser.Math.Clamp(
        Math.round(this.simulation.playerLane),
        0,
        LANES - 1
      ),
      speed: this.simulation.currentSpeed,
      energy: this.simulation.energy,
      poison: this.simulation.poison,
      status: this.simulation.status,
      points: this.simulation.points,
    });
  }

  private handleInput() {
    const leftDown =
      Phaser.Input.Keyboard.JustDown(this.cursors.left) ||
      Phaser.Input.Keyboard.JustDown(this.keys.A);
    const rightDown =
      Phaser.Input.Keyboard.JustDown(this.cursors.right) ||
      Phaser.Input.Keyboard.JustDown(this.keys.D);

    if (leftDown) {
      this.simulation.changeLane(-1);
      Sound.lane();
    }
    if (rightDown) {
      this.simulation.changeLane(1);
      Sound.lane();
    }
  }

  private reportFinish() {
    this.clearResume(); // race over — a future run must start from zero
    Sound.finish();
    // Solo practice: remind the player this run doesn't count for the ranking.
    const note = this.strings.practiceNote
      ? `\n${this.strings.practiceNote}`
      : "";
    // In a match, "race again" doesn't apply — the result stands. On touch
    // devices restart is a screen tap (onPointerDown), so swap the R hint.
    const tail = this.net
      ? ""
      : `\n${this.touchControls ? this.strings.againTouch : this.strings.again}`;
    this.hud.showToast(
      `${this.strings.finish}\n${this.simulation.elapsed.toFixed(1)}s   ${this.simulation.points} pts${note}${tail}`,
      9999
    );
    // Surface the finish to React (e.g. the demo's login-invite modal).
    const onFinish = this.registry.get("onFinish") as
      | ((result: { time: number; points: number }) => void)
      | undefined;
    onFinish?.({
      time: this.simulation.elapsed,
      points: this.simulation.points,
    });

    // Announce the finish to the match (winner resolved by the foundation
    // reducer). Guard so it fires exactly once.
    if (this.net && !this.finishReported) {
      this.finishReported = true;
      this.net.publishSelf({
        progress: 1,
        lane: Phaser.Math.Clamp(
          Math.round(this.simulation.playerLane),
          0,
          LANES - 1
        ),
        speed: 0,
        energy: this.simulation.energy,
        poison: this.simulation.poison,
        status: "finished",
        points: this.simulation.points,
      });
      this.net.finish({
        points: this.simulation.points,
        finishTime: Date.now(),
      });
    }
  }
}

export type SpriteChoice = {
  sheet: string;
  frameWidth: number;
  frameHeight: number;
  /** Lane this character starts in (0-indexed). Defaults to centre if absent. */
  startLane?: number;
};

export const createGameConfig = (
  parent: HTMLElement,
  strings?: GameStrings,
  character?: SpriteChoice,
  onFinish?: (result: { time: number; points: number }) => void,
  raceNet?: RaceNet,
  /** Live match id — seeds this match's obstacle/food layout (so every player
   *  in the match shares it) and keys the local resume-on-reconnect store. */
  matchId?: string,
  onStart?: () => void
): Phaser.Types.Core.GameConfig => ({
  type: Phaser.AUTO,
  parent,
  width: VIEW.width,
  height: VIEW.height,
  backgroundColor: "#cdeaf8",
  scale: {
    // RESIZE: the canvas tracks its parent element's size (responsive), and the
    // scene recomputes its layout on every resize (see RaceScene.layout). The
    // parent's CSS box decides the aspect — taller on portrait/mobile.
    mode: Phaser.Scale.RESIZE,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  callbacks: {
    preBoot: (game) => {
      game.registry.set("strings", strings ?? DEFAULT_STRINGS);
      if (character) game.registry.set("character", character);
      if (onStart) game.registry.set("onStart", onStart);
      if (onFinish) game.registry.set("onFinish", onFinish);
      if (raceNet) game.registry.set("raceNet", raceNet);
      if (matchId) game.registry.set("matchId", matchId);
    },
  },
  scene: [RaceScene],
});
