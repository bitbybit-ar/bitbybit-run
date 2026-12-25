import {
  LANES,
  SPEED,
  ENERGY,
  POISON,
  BOOST,
  POINTS,
  LANE_TWEEN_SPEED,
} from "./config";
import { FOODS, type FoodDef } from "./foods";
import type { Track, FoodItem } from "./track";
import type { RunnerStatus } from "@/lib/multiplayer/types";

const START_HOLD = 1.2; // seconds the runner waits at the start ("on your marks")

export type RaceEvent =
  | { type: "go" | "bathroom" | "finish" | "reset" }
  | { type: "pickup"; food: FoodDef };
export type RaceInput = { sprint: boolean; brake: boolean; restart?: boolean };

// One instance per run. Distances are course units and dt is in seconds.
// No display, clock, random phrase, storage or relay dependencies.
export class RaceSimulation {
  playerDistance = 0; // 0..this.track.length
  playerLane = (LANES - 1) / 2; // fractional, tweened
  targetLane = Math.round((LANES - 1) / 2);
  energy = ENERGY.start;
  poison = 0;
  points = 0;
  elapsed = 0; // seconds since GO
  finished = false;
  startHold = START_HOLD; // "on your marks" pause before the runner moves
  drunkTimer = 0; // >0 while wobbling after a beer
  boostTimer = 0; // >0 while a 🚀 speed burst is active
  currentSpeed = SPEED.base; // last frame's forward speed (broadcast in MP)
  status: RunnerStatus = "running"; // own coarse state, broadcast in MP

  readonly resolved = new Set<string>();
  readonly items: readonly Readonly<FoodItem>[];
  private readonly events: RaceEvent[] = [];

  constructor(
    readonly track: Track,
    readonly startLane: number
  ) {
    this.items = [...track.goodFood, ...track.junkFood, ...track.boosters];
    this.playerLane = this.targetLane = startLane;
  }

  get racing() {
    return !this.finished && this.startHold <= 0;
  }

  changeLane(direction: -1 | 1) {
    this.targetLane = Math.max(
      0,
      Math.min(LANES - 1, this.targetLane + direction)
    );
  }

  reset() {
    this.playerDistance = 0;
    this.playerLane = this.startLane;
    this.targetLane = this.startLane;
    this.energy = ENERGY.start;
    this.poison = 0;
    this.points = 0;
    this.elapsed = 0;
    this.finished = false;
    this.startHold = START_HOLD;
    this.drunkTimer = 0;
    this.boostTimer = 0;
    this.currentSpeed = SPEED.base;
    this.status = "running";
    // Forget which foods were eaten/passed so the bubbles render again
    // on the fresh run (otherwise the whole track stays "resolved").
    this.resolved.clear();
  }

  // Only called at boot after the scene validates the saved distance.
  resume(resumed: number) {
    this.playerDistance = resumed;
    this.startHold = 0;
    // Mark everything already behind us as resolved so we don't re-trigger
    // food/obstacles we passed before disconnecting.
    for (const f of this.items) {
      if (f.at <= resumed) this.resolved.add(f.id);
    }
  }

  /** Consume the events before the next step reuses the buffer. */
  step(dt: number, input: RaceInput): readonly RaceEvent[] {
    this.events.length = 0;
    if (this.finished) return this.events;
    if (this.startHold > 0) {
      this.startHold -= dt;
      if (this.startHold <= 0) this.events.push({ type: "go" });
      return this.events;
    }
    // Active R historically resets and still advances the current frame.
    if (input.restart) {
      this.reset();
      this.events.push({ type: "reset" });
    }
    this.updateMovement(dt, input.sprint, input.brake);
    this.resolveFood();
    this.updatePoison(dt);
    if (this.drunkTimer > 0) this.drunkTimer -= dt;
    if (this.boostTimer > 0) this.boostTimer -= dt;
    // Include the crossing frame in both the HUD and the finish callback.
    this.elapsed += dt;
    if (this.playerDistance >= this.track.length) {
      this.finished = true;
      this.status = "finished";
      this.points += POINTS.finishBonus;

      this.events.push({ type: "finish" });
    }
    return this.events;
  }

  private updateMovement(dt: number, accelerating: boolean, braking: boolean) {
    // Smoothly slide toward the target lane.
    this.playerLane +=
      (this.targetLane - this.playerLane) * Math.min(1, dt * LANE_TWEEN_SPEED);

    let speed = SPEED.base;
    if (this.boostTimer > 0) {
      // 🚀 burst overrides everything and spends no energy.
      speed = SPEED.boost;
    } else if (braking) {
      speed = SPEED.brake;
    } else if (accelerating && this.energy > 0) {
      speed = SPEED.sprint;
      this.energy = Math.max(0, this.energy - ENERGY.drainPerSecond * dt);
    } else if (this.energy <= 0) {
      speed = SPEED.exhausted;
    }

    this.currentSpeed = speed;
    this.status = "running";
    this.playerDistance += speed * dt;
  }

  private resolveFood() {
    // The runner always occupies exactly one (nearest) lane — the fractional
    // `playerLane` is only the visual tween. Resolving food strictly by the
    // rounded lane means a mid-tween merge can't clip food in the lane you're
    // leaving (so a booster gauntlet stays dodgeable as documented).
    const lane = Math.round(this.playerLane);
    const inLane = (f: FoodItem) => f.lane === lane;

    for (const f of this.items) {
      if (this.resolved.has(f.id)) continue;
      if (f.at > this.playerDistance) continue; // not reached yet
      this.resolved.add(f.id);
      if (!inLane(f)) continue; // dodged (wrong lane)
      const def = FOODS[f.type];
      if (!def) continue;
      this.points += def.points;
      this.events.push({ type: "pickup", food: def });
      if (def.kind === "boost") {
        this.boostTimer = BOOST.seconds;
      } else if (def.kind === "good") {
        this.energy = Math.min(ENERGY.max, this.energy + def.energy);
      } else {
        this.poison = Math.min(POISON.max, this.poison + def.poison);
        if (def.id === "beer") {
          this.drunkTimer = 1.8; // wobble!
        }
      }
    }
  }

  private updatePoison(dt: number) {
    if (this.poison >= POISON.max) {
      // Bathroom break — knocked back a bounded distance (not all the way to the
      // start), with a short pause before the runner takes off again. The
      // setback is fixed regardless of track length so a long course can't turn
      // a bathroom break into an unbounded loop.
      this.poison = 0;
      this.drunkTimer = 0;
      this.boostTimer = 0;
      this.playerDistance = Math.max(0, this.playerDistance - POISON.setback);
      this.energy = ENERGY.start;
      // Un-resolve the food in the stretch we were knocked back over so it
      // re-appears on the track and can be dodged (or re-eaten) on the way back
      // up — leaving it resolved drew an empty track. The setback window is
      // bounded, so this can't chain across the whole course.
      for (const f of this.items) {
        if (f.at > this.playerDistance) this.resolved.delete(f.id);
      }
      this.startHold = 1.7;
      this.status = "bathroom";
      this.events.push({ type: "bathroom" });
      return;
    }
    this.poison = Math.max(0, this.poison - POISON.decayPerSecond * dt);
  }
}

// Views cannot change simulation fields, consume pickups or drive the race.
export type RaceViewState = Readonly<
  Pick<
    RaceSimulation,
    | "startLane"
    | "playerDistance"
    | "playerLane"
    | "finished"
    | "startHold"
    | "boostTimer"
    | "drunkTimer"
    | "points"
    | "energy"
    | "poison"
    | "elapsed"
    | "items"
  >
> & {
  readonly resolved: ReadonlySet<string>;
  readonly track: Pick<Readonly<Track>, "length">;
};
