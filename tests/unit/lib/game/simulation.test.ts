// @vitest-environment node
import { describe, expect, it } from "vitest";
import { RaceSimulation } from "@/lib/game/simulation";
import { TRACK, type Track } from "@/lib/game/track";

const cruise = { sprint: false, brake: false };
const item = (at: number, type: string, lane = 0) => ({
  at,
  type,
  lane,
  id: String(at),
});
function course(overrides: Partial<Track>) {
  return new RaceSimulation(
    { ...TRACK, goodFood: [], junkFood: [], boosters: [], ...overrides },
    0
  );
}

describe("RaceSimulation", () => {
  it("replays the classic-v1 run recorded before extracting RaceScene", () => {
    const race = new RaceSimulation(TRACK, 0);
    const checkpoints: number[][] = [];
    const finishes: number[] = [];
    for (let i = 0; i < 7058; i++) {
      if (race.racing) {
        if (i % 330 === 119) race.changeLane(-1);
        if (i % 290 === 34) race.changeLane(1);
      }
      const events = race.step([16, 17, 25, 12][i % 4] / 1000, {
        sprint: i % 190 < 70,
        brake: i % 440 > 360,
      });
      if (events.some((e) => e.type === "finish")) finishes.push(i);
      if ([68, 250, 1000, 2000, 3000, 7057].includes(i)) {
        checkpoints.push(
          [
            race.playerDistance,
            race.playerLane,
            race.points,
            race.elapsed,
            race.poison,
            race.energy,
            race.currentSpeed,
            race.resolved.size,
          ].map((v) => Number(v.toFixed(5)))
        );
      }
    }
    expect(checkpoints).toEqual([
      [0, 0, 0, 0, 0, 0.5, 180, 0],
      [782.04, 0, -5, 3.192, 0.14936, 0.04136, 370, 8],
      [3211.71, 1, 30, 16.31, 0.367, 0.42494, 370, 38],
      [5158.33, 1, 55, 32.088, 0.22148, 0.2459, 180, 61],
      [8633.38, 1.99999, 66, 49.588, 0.89148, 0, 150, 107],
      [14304.93, 2.21276, 649, 112.019, 0.2642, 0.00854, 370, 173],
    ]);
    expect(finishes).toEqual([7057]);
    expect(race.step(0.1, cruise)).toEqual([]);
    expect(race.status).toBe("finished");
    expect(race.points).toBe(649);
    expect(race.elapsed).toBeCloseTo(112.019, 6);
    race.reset();
    expect(race).toEqual(new RaceSimulation(TRACK, 0));
  });

  it("restores passed items on reconnect and reopens only the setback window", () => {
    const race = course({
      goodFood: [item(418, "banana"), item(1900, "banana")],
      junkFood: [1901, 1902, 1903].map((at) => item(at, "beer")),
      boosters: [item(1904, "rocket")],
    });
    race.resume(1900);
    expect([...race.resolved]).toEqual(["418", "1900"]);
    expect(race.step(0.1, cruise).map((e) => e.type)).toEqual([
      "pickup",
      "pickup",
      "pickup",
      "pickup",
      "bathroom",
    ]);
    expect(race).toMatchObject({
      playerDistance: 418,
      status: "bathroom",
      poison: 0,
      energy: 0.5,
      drunkTimer: 0,
      boostTimer: 0,
    });
    expect([...race.resolved]).toEqual(["418"]);
    expect(race.step(1.7, cruise)).toEqual([{ type: "go" }]);
    expect(race.elapsed).toBe(0.1);
    race.step(0.1, cruise);
    expect(race.status).toBe("running");
  });

  it("prioritizes boost over braking and sprint without draining energy", () => {
    const race = course({ boosters: [item(1, "rocket")] });
    expect(race.step(1.2, cruise)).toEqual([{ type: "go" }]);
    expect(race.playerDistance).toBe(0);
    race.step(0.1, cruise);
    expect(race.boostTimer).toBeCloseTo(2.4);
    race.step(0.1, { sprint: true, brake: true });
    expect(race).toMatchObject({
      currentSpeed: 480,
      playerDistance: 66,
      energy: 0.5,
    });
  });

  it("clamps steering and resolves only the nearest lane during a merge", () => {
    const race = course({ junkFood: [item(2, "beer"), item(3, "beer", 1)] });
    race.resume(0);
    race.changeLane(-1);
    expect(race.targetLane).toBe(0);
    race.changeLane(1);
    expect(race.step(0.06, cruise)).toHaveLength(1);
    expect(race.playerLane).toBeCloseTo(0.54);
    expect(race.drunkTimer).toBeCloseTo(1.74);
    expect(race.resolved.size).toBe(2);
    for (let i = 0; i < 4; i++) race.changeLane(1);
    expect(race.targetLane).toBe(3);
  });

  it("keeps the original active restart frame before the next hold", () => {
    const race = course({});
    race.resume(1000);
    expect(race.step(0.1, { ...cruise, restart: true })).toEqual([
      { type: "reset" },
    ]);
    expect(race).toMatchObject({
      playerDistance: 18,
      elapsed: 0.1,
      startHold: 1.2,
    });
    expect(race.racing).toBe(false);
  });
});
