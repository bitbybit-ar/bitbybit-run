"use client";

import { useEffect, useState } from "react";
import { SimplePool } from "nostr-tools/pool";
import { PUBLIC_RELAYS } from "@/lib/nostr/relays";
import { profilePicture } from "@/lib/nostr/metadata";

// Group the initial burst of presences into a single kind 0 lookup. A
// change in player count, sort order or search text needs no new requests.
export function usePlayerAvatars(pubkeys: string[]) {
  const [pictures, setPictures] = useState<Record<string, string | undefined>>(
    {}
  );
  const keys = [...new Set(pubkeys)].sort().join(",");
  useEffect(() => {
    if (!keys) return;
    const pool = new SimplePool();
    const authors = keys.split(",");
    let active = true;
    const timer = setTimeout(async () => {
      try {
        const events = await pool.querySync(
          [...PUBLIC_RELAYS],
          { kinds: [0], authors },
          { maxWait: 3500 }
        );
        if (!active) return;
        const next: Record<string, string | undefined> = {};
        for (const event of events.sort(
          (a, b) => b.created_at - a.created_at
        )) {
          if (!Object.hasOwn(next, event.pubkey))
            next[event.pubkey] = profilePicture(event.content);
        }
        setPictures(next);
      } catch {
        // Profile lookup is optional. Keep the fallback initials playable.
      } finally {
        pool.destroy();
      }
    }, 180);
    return () => {
      active = false;
      clearTimeout(timer);
      pool.destroy();
    };
  }, [keys]);
  return pictures;
}
