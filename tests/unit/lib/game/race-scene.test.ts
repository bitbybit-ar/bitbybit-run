// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { RaceScene } from "@/lib/game/scenes/race-scene";
import { TRACK } from "@/lib/game/track";
import { raceLayout } from "@/lib/game/render/layout";

vi.mock("phaser", () => ({
  Scene: class {},
  Math: {
    Clamp: (n: number, min: number, max: number) =>
      Math.max(min, Math.min(n, max)),
  },
  Input: {
    Keyboard: { JustDown: (key?: { pressed: boolean }) => key?.pressed },
  },
  Scale: { Events: { RESIZE: "resize" } },
  Scenes: { Events: { SHUTDOWN: "shutdown" } },
}));
vi.mock("@/lib/game/sound", () => ({
  Sound: { finish: vi.fn(), lane: vi.fn(), go: vi.fn() },
  preloadSounds: vi.fn(),
}));
vi.mock("@/lib/game/render/actors", () => ({
  ActorView: class {
    drawFood() {}
    drawRemotes() {}
    drawRunner() {}
  },
}));
vi.mock("@/lib/game/render/track", () => ({
  TrackView: class {
    drawStart() {}
    drawFinish() {}
    drawCurbs() {}
    drawBackground() {}
  },
}));
vi.mock("@/lib/game/render/signs", () => ({
  SignView: class {
    draw() {}
  },
}));
vi.mock("@/lib/game/render/hud", () => ({
  RaceHud: class {
    showToast() {}
    draw() {}
    resize() {}
  },
}));

afterEach(() => vi.unstubAllGlobals());

function mount(saved: number | null) {
  const storage = {
    getItem: vi.fn(() => (saved === null ? null : String(saved))),
    removeItem: vi.fn(),
    setItem: vi.fn(),
  };
  vi.stubGlobal("window", {
    sessionStorage: storage,
    matchMedia: () => ({ matches: true }),
  });
  const net = { publishSelf: vi.fn(), finish: vi.fn(), frame: vi.fn(() => []) };
  const onFinish = vi.fn(),
    onStart = vi.fn();
  const registry = new Map<string, unknown>([
    ["matchId", "avenida-run"],
    ["raceNet", net],
    ["onFinish", onFinish],
    ["onStart", onStart],
  ]);
  const pointers: { x: number; y: number; isDown: boolean }[] = [];
  const scale = { width: 358, height: 477, on: vi.fn() };
  const restart = { pressed: false };
  const scene = new RaceScene();
  Object.assign(scene, {
    registry,
    scale,
    events: { once: vi.fn() },
    add: { graphics: () => ({ setDepth: () => ({ clear: vi.fn() }) }) },
    input: {
      on: vi.fn(),
      addPointer: vi.fn(),
      manager: { pointers },
      keyboard: {
        createCursorKeys: () => ({ up: {}, down: {} }),
        addKeys: () => ({ S: {}, W: {}, R: restart }),
      },
    },
  });
  scene.create();
  return { scene, storage, net, onFinish, onStart, pointers, scale, restart };
}

it("resumes a match and reports the crossing only once, even after R", () => {
  const { scene, storage, net, onStart, onFinish, restart } = mount(
    TRACK.length - 1
  );
  scene.update(16, 16);
  restart.pressed = true;
  scene.update(32, 16);
  scene.update(48, 16);
  expect(onStart).not.toHaveBeenCalled();
  expect(storage.getItem).toHaveBeenCalledWith("bbr:dist:avenida-run");
  expect(storage.removeItem).toHaveBeenCalledExactlyOnceWith(
    "bbr:dist:avenida-run"
  );
  expect(storage.setItem).not.toHaveBeenCalled();
  expect(onFinish).toHaveBeenCalledExactlyOnceWith({
    points: 500,
    time: 0.016,
  });
  expect(net.publishSelf).toHaveBeenCalledExactlyOnceWith({
    progress: 1,
    lane: 2,
    speed: 0,
    energy: 0.5,
    poison: 0,
    status: "finished",
    points: 500,
  });
  expect(net.finish).toHaveBeenCalledExactlyOnceWith({
    points: 500,
    finishTime: expect.any(Number),
  });
  expect(net.frame).toHaveBeenCalledTimes(3);
});

it("steers once while holding sprint across a resize and saves progress", () => {
  const { scene, pointers, net, onStart, scale, storage } = mount(null);
  scene.update(1200, 1200);
  expect(onStart).toHaveBeenCalledOnce();
  function press() {
    pointers.length = 0;
    for (const button of raceLayout(scale.width, scale.height, true)
      .touchButtons) {
      if (button.kind !== "right")
        pointers.push({ isDown: true, x: button.cx, y: button.cy });
    }
  }
  press();
  scene.update(1320, 120);
  expect(net.publishSelf).toHaveBeenLastCalledWith(
    expect.objectContaining({ speed: 370, lane: 1 })
  );
  scale.width = 844;
  scale.height = 390;
  const [, resize, context] = scale.on.mock.calls[0];
  resize.call(context);
  press();
  scene.update(1440, 120);
  expect(net.publishSelf).toHaveBeenLastCalledWith(
    expect.objectContaining({
      speed: 370,
      lane: 1,
      progress: 88.8 / TRACK.length,
    })
  );
  pointers.length = 0;
  scene.update(2200, 760);
  expect(storage.setItem).toHaveBeenCalledExactlyOnceWith(
    "bbr:dist:avenida-run",
    "226"
  );
});

it("keeps sprint held when a steering finger lifts and stops on release", () => {
  const { scene, pointers, net, scale } = mount(null);
  const [left, right, accel] = raceLayout(
    scale.width,
    scale.height,
    true,
    true
  ).touchButtons;
  const finger = (button: typeof left) => ({
    isDown: true,
    x: button.cx,
    y: button.cy,
  });
  scene.update(1200, 1200);
  pointers.push(finger(accel), finger(right));
  scene.update(1320, 120);
  expect(net.publishSelf).toHaveBeenLastCalledWith(
    expect.objectContaining({ lane: 3, speed: 370 })
  );
  pointers.pop();
  scene.update(1440, 120);
  expect(net.publishSelf).toHaveBeenLastCalledWith(
    expect.objectContaining({ lane: 3, speed: 370 })
  );
  pointers.push(finger(left));
  scene.update(1560, 120);
  expect(net.publishSelf).toHaveBeenLastCalledWith(
    expect.objectContaining({ lane: 2, speed: 370 })
  );
  pointers[0].isDown = false;
  scene.update(1680, 120);
  expect(net.publishSelf).toHaveBeenLastCalledWith(
    expect.objectContaining({ lane: 2, speed: 180 })
  );
});
