import { AsyncLocalStorage } from "node:async_hooks";
import { it, expect, vi } from "vitest";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { NextRequest } from "next/server";
import { generateSecretKey, getPublicKey } from "nostr-tools/pure";
import { POST as login } from "@/app/api/auth/nostr/route";
import { GET as session } from "@/app/api/auth/session/route";
import { POST as postMatch } from "@/app/api/matches/route";
import { makeNsecSigner } from "@/lib/nostr/signers";
import { MatchClient } from "@/lib/multiplayer/match-client";
import { NostrTransport } from "@/lib/multiplayer/nostr-transport";
import { getLeaderboard, getMatchResults } from "@/lib/multiplayer/store";
import { KIND } from "@/lib/multiplayer/events";
import { startRelay } from "./relay";

// Only replace the platform boundaries. The actual auth, JWT, profile,
// Nostr transport, result handlers and queries run with isolated state.
const jars = new AsyncLocalStorage<Map<string, string>>();
vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) => ({ value: jars.getStore()!.get(name) }),
    set: (name: string, value: string) => jars.getStore()!.set(name, value),
  }),
}));
const relays: string[] = [];
vi.mock("@/lib/nostr/relays", () => ({
  get PUBLIC_RELAYS() {
    return relays;
  },
}));
vi.mock("@/lib/db", () => ({ getDb: () => db }));
const pg = new PGlite();
const db = drizzle(pg);
const origin = "http://localhost";
const matchId = "bbr-qa-" + crypto.randomUUID();
const trackId = "classic-v1";

function player(name: string, lane: number) {
  const key = generateSecretKey();
  const signer = makeNsecSigner(key, getPublicKey(key));
  const jar = new Map<string, string>();
  const transport = new NostrTransport(relays);
  async function signIn() {
    await transport.publish(
      await signer.sign({
        kind: 0,
        created_at: Math.floor(Date.now() / 1000),
        tags: [],
        content: JSON.stringify({ display_name: name }),
      })
    );
    const url = origin + "/api/auth/nostr";
    const event = await signer.sign({
      kind: 27235,
      created_at: Math.floor(Date.now() / 1000),
      content: "",
      tags: [
        ["u", url],
        ["method", "POST"],
        ["bbr_signer", "nsec"],
        ["bbr_locale", "es"],
      ],
    });
    const authorization =
      "Nostr " + Buffer.from(JSON.stringify(event)).toString("base64");
    const res = await jars.run(jar, () =>
      login(
        new NextRequest(url, { method: "POST", headers: { authorization } })
      )
    );
    expect(res.status).toBe(200);
    const check = await jars.run(jar, session);
    expect((await check.json()).session).toMatchObject({
      pubkey: signer.pubkey,
      user: { display_name: name },
    });
  }
  return { signer, transport, signIn, jar, seat: { lane, name } };
}

it("two Nostr logins race over WebSocket and both submissions produce one ranked match", async () => {
  const relay = await startRelay();
  relays.splice(0, relays.length, relay.url);
  const host = player("Luna", 0),
    guest = player("Sol", 2);
  const clients: MatchClient[] = [];
  const connect = (p: ReturnType<typeof player>) => {
    const client = new MatchClient({
      matchId,
      trackId,
      signer: p.signer,
      transport: p.transport,
      isHost: p === host,
      host: host.signer.pubkey,
    });
    clients.push(client);
    return client;
  };
  try {
    await migrate(db, { migrationsFolder: "./drizzle" });
    await Promise.all([host.signIn(), guest.signIn()]);
    expect(host.signer.pubkey).not.toBe(guest.signer.pubkey);
    const a = connect(host);
    await a.announceSelf(host.seat);
    const b = connect(guest);
    await vi.waitFor(() => expect(b.getSnapshot().players).toHaveLength(1));
    await b.announceSelf(guest.seat);
    await vi.waitFor(() => {
      for (const c of clients) expect(c.getSnapshot().players).toHaveLength(2);
    });
    await a.start(250);
    await vi.waitFor(
      () => {
        for (const c of clients) expect(c.getSnapshot().status).toBe("playing");
      },
      { timeout: 4000 }
    );
    expect(a.getSnapshot().startAt).toBe(b.getSnapshot().startAt);
    for (const progress of [0.1, 0.5, 0.95]) {
      await Promise.all(
        clients.map((c, i) =>
          c.broadcastRunner(
            {
              progress,
              lane: i + 1,
              status: "running",
              speed: 250,
              energy: 0.5,
              poison: 0,
              points: 50,
            },
            { force: true }
          )
        )
      );
      await vi.waitFor(() => {
        expect(a.getSnapshot().runners[b.pubkey]?.progress).toBe(progress);
        expect(b.getSnapshot().runners[a.pubkey]?.progress).toBe(progress);
      });
    }
    await b.finish({ points: 610 });
    await vi.waitFor(() =>
      expect(a.getSnapshot().finishes[b.pubkey]).toBeDefined()
    );
    expect(a.getSnapshot().status).toBe("playing");
    await a.finish({ points: 570 });
    await vi.waitFor(() => expect(b.getSnapshot().status).toBe("finished"));
    const result = a.getSnapshot();
    expect(result.status).toBe("finished");
    expect(result.standings).toEqual(b.getSnapshot().standings);
    expect(result.standings.map((r) => r.pubkey)).toEqual([b.pubkey, a.pubkey]);
    expect(
      relay.events.filter((e) => e.kind === KIND.CONTROL).map((e) => e.pubkey)
    ).toEqual([a.pubkey]);
    for (const seat of result.players) {
      expect(seat.sessionKey).toBeTruthy();
      expect(seat.sessionKey).not.toBe(seat.pubkey);
      const signed = relay.events.filter((e) => e.pubkey === seat.sessionKey);
      expect(signed.filter((e) => e.kind === KIND.RUNNER)).toHaveLength(3);
      expect(signed.filter((e) => e.kind === KIND.FINISH)).toHaveLength(1);
    }
    const ids = await Promise.all(
      [host, guest].map(async (p, i) => {
        const snap = clients[i].getSnapshot();
        const response = await jars.run(p.jar, () =>
          postMatch(
            new NextRequest(origin + "/api/matches", {
              method: "POST",
              body: JSON.stringify({
                nostrId: matchId,
                trackId,
                host: a.pubkey,
                startedAt: snap.startAt,
                standings: snap.standings,
              }),
            })
          )
        );
        expect(response.status).toBe(200);
        return (await response.json()).id;
      })
    );
    expect(ids[0]).toBe(ids[1]);
    expect(await getMatchResults(ids[0])).toHaveLength(2);
    expect(await getLeaderboard()).toMatchObject([
      { display_name: "Sol", wins: 1, races: 1 },
      { display_name: "Luna", wins: 0, races: 1 },
    ]);
  } finally {
    for (const c of clients) await c.leave({ announce: false });
    host.transport.close();
    guest.transport.close();
    await relay.close();
    await pg.close();
  }
}, 60000);

it("a returning player can send frames with a fresh session and leave without blocking the race", async () => {
  const relay = await startRelay();
  relays.splice(0, relays.length, relay.url);
  const host = player("Luna", 0);
  const guest = player("Sol", 2);
  const replacement = new NostrTransport(relays);
  const clients: MatchClient[] = [];
  function connect(p: ReturnType<typeof player>, transport = p.transport) {
    const client = new MatchClient({
      matchId,
      trackId,
      signer: p.signer,
      transport,
      isHost: p === host,
      host: host.signer.pubkey,
    });
    clients.push(client);
    return client;
  }
  try {
    const a = connect(host);
    await a.announceSelf(host.seat);
    const b = connect(guest);
    await b.announceSelf(guest.seat);
    const seat = () =>
      a.getSnapshot().players.find((p) => p.pubkey === b.pubkey);
    await vi.waitFor(() => expect(seat()?.sessionKey).toBeTruthy());
    const oldKey = seat()!.sessionKey;
    await a.start(250);
    await vi.waitFor(
      () =>
        expect(
          relay.events.some(
            (e) =>
              e.pubkey === b.pubkey &&
              e.tags.some((t) => t[0] === "status" && t[1] === "playing")
          )
        ).toBe(true),
      { timeout: 4000 }
    );
    await b.leave({ announce: false });
    guest.transport.close();
    const returned = connect(guest, replacement);
    await vi.waitFor(() => {
      expect(returned.getSnapshot().status).toBe("playing");
      expect(seat()).toMatchObject(guest.seat);
      expect(seat()?.sessionKey).not.toBe(oldKey);
    });
    await returned.broadcastRunner(
      {
        progress: 0.6,
        lane: 2,
        status: "running",
        speed: 250,
        energy: 0.5,
        poison: 0,
        points: 60,
      },
      { force: true }
    );
    await vi.waitFor(() =>
      expect(a.getSnapshot().runners[b.pubkey]?.progress).toBe(0.6)
    );
    await returned.leave();
    await vi.waitFor(() => expect(seat()?.left).toBe(true));
    await a.finish({ points: 500 });
    expect(a.getSnapshot().status).toBe("finished");
    expect(relay.events.filter((e) => e.kind === KIND.CONTROL)).toHaveLength(1);
  } finally {
    for (const c of clients) await c.leave({ announce: false });
    for (const t of [host.transport, guest.transport, replacement]) t.close();
    await relay.close();
  }
});
