import { afterEach, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { track, trackRoom } from "@/lib/analytics";
import { POST } from "@/app/api/analytics/route";
import { getDb } from "@/lib/db";

vi.mock("@/lib/db", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/db")>()),
  getDb: vi.fn(),
}));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.useRealTimers();
  vi.clearAllMocks();
});
const entry = {
  source: "awesome-bitcoin-culture",
  locale: "en",
  device: "small",
};

function browser() {
  const storage = new Map<string, string>();
  const session = {
    getItem: (key: string) => storage.get(key),
    setItem: (key: string, value: string) => storage.set(key, value),
  };
  vi.stubGlobal("sessionStorage", session);
  vi.stubGlobal("navigator", { doNotTrack: "0" });
  vi.stubGlobal("window", {
    sessionStorage: session,
    innerWidth: 390,
    location: {
      search: "?utm_source=awesome-bitcoin-culture&m=private&h=private",
    },
  });
  vi.stubGlobal("document", { documentElement: { lang: "en" } });
  const events: Record<string, string>[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url, init) => {
      events.push(JSON.parse(init.body));
    })
  );
  return events;
}

it("keeps the first attribution across navigation and counts milestones once", () => {
  const events = browser();
  track("visit");
  track("visit");
  window.location.search = "";
  document.documentElement.lang = "es";
  track("demo_start");
  track("demo_finish");
  track("demo_start");
  track("demo_start");
  expect(events).toEqual(
    ["visit", "demo_start", "demo_finish", "demo_repeat"].map((event) => ({
      ...entry,
      event,
    }))
  );
});
it("counts wait once per host room and never sends its identifier", () => {
  vi.useFakeTimers();
  const events = browser();
  trackRoom("private", true, false, false);
  vi.advanceTimersByTime(40000);
  trackRoom("private", true, true, false);
  trackRoom("private", true, true, true);
  trackRoom("other", false, true, false);
  expect(events).toEqual(
    ["room_created", "rival_30_119s", "room_joined"].map((event) => ({
      ...entry,
      event,
    }))
  );
});
it("respects Do Not Track and blocked storage", () => {
  const events = browser();
  vi.stubGlobal("navigator", { doNotTrack: "1" });
  track("visit");
  vi.stubGlobal("navigator", {});
  vi.stubGlobal("window", {
    get sessionStorage() {
      throw Error();
    },
  });
  track("visit");
  expect(events).toHaveLength(0);
});
function post(data: unknown, origin = "https://example.com") {
  vi.stubEnv("VERCEL_ENV", "production");
  return POST(
    new NextRequest("https://example.com/api/analytics", {
      method: "POST",
      headers: {
        origin,
        "content-type": "application/json",
        "content-length": String(JSON.stringify(data).length),
      },
      body: JSON.stringify(data),
    })
  );
}
it("rejects external requests, arbitrary labels and extra fields before accessing the database", async () => {
  const data = { ...entry, event: "visit" };
  expect((await post(data, "https://other.com")).status).toBe(403);
  expect((await post({ ...data, source: "unknown" })).status).toBe(400);
  expect((await post({ ...data, pubkey: "private" })).status).toBe(400);
  expect(getDb).not.toHaveBeenCalled();
});
it("increments one UTC bucket and handles database failure", async () => {
  const onConflictDoUpdate = vi
    .fn()
    .mockResolvedValueOnce([])
    .mockRejectedValueOnce(Error());
  const values = vi.fn(() => ({ onConflictDoUpdate }));
  vi.mocked(getDb).mockReturnValue({
    insert: () => ({ values }),
  } as unknown as ReturnType<typeof getDb>);
  const data = { ...entry, event: "visit" };
  expect((await post(data)).status).toBe(204);
  expect(values).toHaveBeenCalledWith({
    ...data,
    day: new Date().toISOString().slice(0, 10),
  });
  expect((await post(data)).status).toBe(503);
});
