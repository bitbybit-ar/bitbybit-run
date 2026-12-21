import { once } from "node:events";
import { WebSocketServer, type WebSocket } from "ws";
import { matchFilters, type Filter } from "nostr-tools/filter";
import { verifyEvent, type Event } from "nostr-tools/pure";
import { KIND } from "@/lib/multiplayer/events";

// Minimal loopback NIP-01 relay. Profiles and presences are replayed to
// late subscribers, but control, movement and finish are live only.
export async function startRelay() {
  const server = new WebSocketServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const addr = server.address();
  if (!addr || typeof addr === "string") throw Error("Missing relay address");
  const subs = new Map<WebSocket, Map<string, Filter[]>>();
  const retained = new Map<string, Event>();
  const events: Event[] = [];
  server.on("connection", (socket) => {
    const active = new Map<string, Filter[]>();
    subs.set(socket, active);
    socket.on("close", () => subs.delete(socket));
    socket.on("message", (raw) => {
      const [op, arg, ...filters] = JSON.parse(raw.toString());
      if (op === "CLOSE") {
        active.delete(arg);
        return;
      }
      if (op === "REQ") {
        active.set(arg, filters);
        for (const event of retained.values()) {
          if (matchFilters(filters, event))
            socket.send(JSON.stringify(["EVENT", arg, event]));
        }
        socket.send(JSON.stringify(["EOSE", arg]));
        return;
      }
      if (op !== "EVENT") return;
      const event: Event = arg;
      const valid = verifyEvent(event);
      socket.send(
        JSON.stringify([
          "OK",
          event.id,
          valid,
          valid ? "" : "invalid: signature",
        ])
      );
      if (!valid) return;
      events.push(event);
      if (event.kind === 0 || event.kind === KIND.DISCOVERY) {
        const d = event.tags.find((t) => t[0] === "d")?.[1] ?? "";
        retained.set([event.kind, event.pubkey, d].join(":"), event);
      }
      for (const [peer, requests] of subs) {
        for (const [id, filter] of requests) {
          if (matchFilters(filter, event))
            peer.send(JSON.stringify(["EVENT", id, event]));
        }
      }
    });
  });
  return {
    url: "ws://127.0.0.1:" + addr.port,
    events,
    async close() {
      for (const socket of server.clients) socket.terminate();
      await new Promise<void>((resolve) => server.close(() => resolve()));
    },
  };
}
