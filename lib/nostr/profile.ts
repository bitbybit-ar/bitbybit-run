import "server-only";
import { parseKind0, type Kind0Profile } from "./metadata";
import { SimplePool } from "nostr-tools/pool";
import { PUBLIC_RELAYS } from "@/lib/nostr/relays";

export type { Kind0Profile } from "./metadata";

/**
 * Server-side kind:0 profile fetch. Used at sign-in to pre-populate
 * the user row with the caller's existing Nostr identity (display
 * name, picture) instead of placeholder values. ADR 0014 — auto-create
 * with kind:0 metadata at sign-in.
 *
 * Best-effort. If the relay set is slow or has nothing for this
 * pubkey, returns an empty profile and the caller falls back to
 * placeholders. We never fail sign-in over a missing kind:0.
 */

const QUERY_TIMEOUT_MS = 6_000;

export async function fetchKind0Profile(pubkey: string): Promise<Kind0Profile> {
  const pool = new SimplePool();
  try {
    const event = await pool.get(
      [...PUBLIC_RELAYS],
      { kinds: [0], authors: [pubkey] },
      { maxWait: QUERY_TIMEOUT_MS }
    );
    if (!event) return {};
    return parseKind0(event.content);
  } catch {
    return {};
  } finally {
    pool.close([...PUBLIC_RELAYS]);
  }
}
