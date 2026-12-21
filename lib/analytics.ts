export const milestones = [
  "visit",
  "language_change",
  "demo_start",
  "demo_finish",
  "demo_repeat",
  "ad_shown",
  "ad_closed",
  "ad_clicked",
  "gotcha",
  "login_attempt",
  "login_success",
  "room_created",
  "room_joined",
  "rival_under_30s",
  "rival_30_119s",
  "rival_120s_plus",
  "room_started",
  "race_start",
  "race_finish",
  "practice_start",
] as const;
type EventName = (typeof milestones)[number];
const prefix = "bbr:metrics:v1:";

// Count milestones once per tab. Room metrics count each room locally;
// the room key never travels to the endpoint.
export function track(event: EventName, room?: string) {
  if (typeof window === "undefined" || navigator.doNotTrack === "1") return;
  try {
    const storage = window.sessionStorage;
    const key = prefix + event + (room ? ":" + room : "");
    if (storage.getItem(key)) {
      if (event === "demo_start" && storage.getItem(prefix + "demo_finish"))
        track("demo_repeat");
      return;
    }
    let context = storage.getItem(prefix + "entry");
    if (!context) {
      const campaign = new URLSearchParams(window.location.search).get(
        "utm_source"
      );
      context = JSON.stringify({
        source: campaign === "awesome-bitcoin-culture" ? campaign : "other",
        locale: document.documentElement.lang === "en" ? "en" : "es",
        device: window.innerWidth < 768 ? "small" : "large",
      });
      storage.setItem(prefix + "entry", context);
    }
    storage.setItem(key, "1");
    void fetch("/api/analytics", {
      method: "POST",
      credentials: "omit",
      referrerPolicy: "strict-origin",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...JSON.parse(context), event }),
    }).catch(() => {});
  } catch {
    // Storage may be blocked. Never interrupt a race or login.
  }
}

export function trackRoom(
  id: string,
  host: boolean,
  hasRival: boolean,
  started: boolean
) {
  if (!host) {
    track("room_joined", id);
    return;
  }
  track("room_created", id);
  try {
    const key = prefix + "wait:" + id;
    const saved = sessionStorage.getItem(key);
    if (saved === "done" || navigator.doNotTrack === "1") return;
    if (!saved) sessionStorage.setItem(key, String(Date.now()));
    if (hasRival) {
      sessionStorage.setItem(key, "done");
      if (saved || !started) {
        const seconds = saved ? (Date.now() - Number(saved)) / 1000 : 0;
        track(
          seconds < 30
            ? "rival_under_30s"
            : seconds < 120
              ? "rival_30_119s"
              : "rival_120s_plus",
          id
        );
      }
    }
  } catch {
    /* Storage unavailable */
  }
}
