/**
 * NIP-46 (Nostr Connect) login utilities.
 *
 * Two flows are supported:
 *   1. QR scan — we generate a `nostrconnect://` URI and the user
 *      scans it with their signer app (nsec.app, Amber, …).
 *   2. Bunker paste — the user pastes a `bunker://` URL their
 *      signer app produced.
 *
 * Both establish an encrypted relay channel; the remote signer
 * signs the NIP-98 challenge event without exposing the private
 * key to the browser. This module is purely client-side; the
 * server contract is unchanged (still NIP-98 over
 * `/api/auth/nostr`).
 */

import { generateSecretKey, getPublicKey } from "nostr-tools/pure";
import { bytesToHex, hexToBytes } from "nostr-tools/utils";
import {
  BunkerSigner,
  type BunkerPointer,
  parseBunkerInput,
  createNostrConnectURI,
} from "nostr-tools/nip46";
import { type SignerHandle, makeNip46Signer } from "@/lib/nostr/signers";
import { getSiteUrl } from "@/lib/env";

// Mobile signers (Amber over nostrconnect://) round-trip through
// public relays that can take a while to connect on cellular links;
// 60s was too tight and surfaced a spurious "couldn't connect" toast
// before the approval came back. 120s gives slow relays room.
export const NIP46_TIMEOUT_MS = 120_000;

export type BunkerLoginErrorCode = "bunker_invalid_url";

export class BunkerLoginError extends Error {
  constructor(public readonly code: BunkerLoginErrorCode) {
    super(code);
    this.name = "BunkerLoginError";
  }
}

/**
 * Relays used for the NIP-46 rendezvous channel.
 * `relay.nsec.app` MUST come first: nsec.app and most bunker apps
 * listen on it by default, and if the app-side URI doesn't
 * advertise it they never see the connect request.
 */
const NIP46_CONNECT_RELAYS = [
  "wss://relay.nsec.app",
  "wss://relay.damus.io",
  "wss://relay.primal.net",
  "wss://relay.nostr.band",
];

const LOCAL_CLIENT_KEY_STORAGE = "bbr-nip46-client-key";
const BUNKER_POINTER_STORAGE = "bbr-nip46-bunker";

/** How long a silent reload-restore may spend connecting before we give up and
 *  fall back to the reconnect prompt. Shorter than the login timeout — a reload
 *  shouldn't block the play surface for two minutes. */
const RESTORE_TIMEOUT_MS = 12_000;

/**
 * Remember the remote signer pointer so we can rebuild the bunker connection
 * after a reload (the session cookie outlives the in-memory `BunkerSigner`).
 * Pairing secrets are single-use and must never be stored or replayed.
 */
export function persistBunkerPointer(bp: BunkerPointer): void {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(
      BUNKER_POINTER_STORAGE,
      JSON.stringify({ pubkey: bp.pubkey, relays: bp.relays, secret: null })
    );
  } catch {
    // Storage unavailable — auto-restore just won't be possible.
  }
}

export function clearBunkerPointer(): void {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.removeItem(LOCAL_CLIENT_KEY_STORAGE);
    localStorage.removeItem(BUNKER_POINTER_STORAGE);
  } catch {
    // Ignore.
  }
}

function loadBunkerPointer(): BunkerPointer | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const raw = localStorage.getItem(BUNKER_POINTER_STORAGE);
    if (!raw) return null;
    const bp = JSON.parse(raw) as BunkerPointer;
    if (validPointer(bp)) {
      if (bp.secret !== null) persistBunkerPointer(bp);
      return { ...bp, secret: null };
    }
  } catch {
    // Malformed — fall through.
  }
  return null;
}

/**
 * Rebuild a NIP-46 signer after a reload from the persisted pointer + client
 * key. Amber/nsec.app recognise the reused client key, so this reconnects
 * silently (no re-approval). Returns null — and clears the stale pointer — if
 * there's nothing to restore, the connect times out, or the restored identity
 * doesn't match the session pubkey. The caller then offers a reconnect prompt.
 */
export async function restoreNip46Signer(
  expectedPubkey: string
): Promise<SignerHandle | null> {
  const bp = loadBunkerPointer();
  if (!bp) return null;

  const clientSecretKey = getLocalClientSecret();
  let bunker: BunkerSigner | null = null;
  try {
    bunker = BunkerSigner.fromBunker(clientSecretKey, bp);
    const pubkey = await withTimeout(
      (async () => {
        await bunker!.connect(clientMetadata());
        return bunker!.getPublicKey();
      })(),
      RESTORE_TIMEOUT_MS
    );
    if (pubkey !== expectedPubkey) {
      await closeQuietly(bunker);
      clearBunkerPointer();
      return null;
    }
    return makeNip46Signer(bunker, pubkey);
  } catch {
    if (bunker) await closeQuietly(bunker);
    return null;
  }
}

async function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("restore_timeout")), ms);
  });
  try {
    return await Promise.race([promise, timeout]);
  } finally {
    clearTimeout(timer!);
  }
}

async function closeQuietly(bunker: BunkerSigner): Promise<void> {
  try {
    await bunker.close();
  } catch {
    // Ignore — we're tearing down anyway.
  }
}

/**
 * Get (or lazily create) the persistent client secret key used to
 * pair with a remote signer. Reusing the same key across connect
 * attempts lets a signer app recognise us on retry and avoids a
 * fresh handshake every time the panel re-mounts.
 */
function getLocalClientSecret(): Uint8Array {
  if (typeof localStorage === "undefined") return generateSecretKey();

  try {
    const saved = localStorage.getItem(LOCAL_CLIENT_KEY_STORAGE);
    if (saved && /^[0-9a-f]{64}$/i.test(saved)) {
      return hexToBytes(saved);
    }
  } catch {
    // Storage unavailable — fall through to a fresh key.
  }

  const key = generateSecretKey();
  try {
    localStorage.setItem(LOCAL_CLIENT_KEY_STORAGE, bytesToHex(key));
  } catch {
    // Ignore write failures; the in-memory key still works.
  }
  return key;
}

export interface BunkerLoginOptions {
  /**
   * Called when the remote signer returns an approval URL (Amber,
   * nsec.app when auth_url is required). The UI should render a
   * link/button that opens this URL so the user can approve.
   */
  onAuthUrl?: (url: string) => void;
}

function clientMetadata() {
  return {
    name: "BitByBit RUN",
    url:
      typeof window !== "undefined"
        ? window.location.origin
        : process.env.NEXT_PUBLIC_BASE_URL || getSiteUrl(),
  };
}

export function safeAuthUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function validPointer(bp: BunkerPointer | null): bp is BunkerPointer {
  return (
    !!bp &&
    typeof bp.pubkey === "string" &&
    /^[a-f0-9]{64}$/.test(bp.pubkey) &&
    Array.isArray(bp.relays) &&
    bp.relays.length > 0 &&
    bp.relays.every((relay) => {
      if (typeof relay !== "string" || !URL.canParse(relay)) return false;
      const url = new URL(relay);
      return url.protocol === "wss:" && !url.username && !url.password;
    })
  );
}

interface NostrConnectSession {
  uri: string;
  clientSecretKey: Uint8Array;
}

/**
 * Generate a `nostrconnect://` URI for QR display. Returns the URI
 * and the client secret key needed to complete the connection.
 */
export function createConnectSession(): NostrConnectSession {
  const clientSecretKey = getLocalClientSecret();
  const clientPubkey = getPublicKey(clientSecretKey);
  const secret = bytesToHex(generateSecretKey()).slice(0, 16);

  const uri = createNostrConnectURI({
    clientPubkey,
    relays: NIP46_CONNECT_RELAYS,
    secret,
    ...clientMetadata(),
  });

  return { uri, clientSecretKey };
}

/**
 * Wait for a remote signer to connect via the `nostrconnect://`
 * URI. Resolves when the signer approves; rejects on timeout or
 * abort.
 */
export async function waitForConnection(
  session: NostrConnectSession,
  options: BunkerLoginOptions & { abortSignal?: AbortSignal } = {}
): Promise<BunkerSigner> {
  const { abortSignal, onAuthUrl } = options;

  const timeout = AbortSignal.timeout(NIP46_TIMEOUT_MS);
  const signal = abortSignal
    ? AbortSignal.any([abortSignal, timeout])
    : timeout;
  signal.throwIfAborted();
  const signer = await BunkerSigner.fromURI(
    session.clientSecretKey,
    session.uri,
    { onauth: onAuthUrl },
    signal
  );
  signer.bp.secret = null;
  if (signal.aborted) {
    await closeQuietly(signer);
    signal.throwIfAborted();
  }
  return signer;
}

/**
 * Connect via a `bunker://` URL or a NIP-05 signer identifier.
 */
export async function connectWithBunkerURL(
  bunkerInput: string,
  options: BunkerLoginOptions & { abortSignal?: AbortSignal } = {}
): Promise<BunkerSigner> {
  const input = bunkerInput.trim();
  if (
    !input.startsWith("bunker://") &&
    !/^[a-z0-9._-]+@[a-z0-9.-]+$/i.test(input)
  ) {
    throw new BunkerLoginError("bunker_invalid_url");
  }
  const bp = await parseBunkerInput(input);
  if (!validPointer(bp)) {
    throw new BunkerLoginError("bunker_invalid_url");
  }

  const signal = options.abortSignal;
  signal?.throwIfAborted();
  const clientSecretKey = getLocalClientSecret();
  const signer = BunkerSigner.fromBunker(clientSecretKey, bp, {
    onauth: options.onAuthUrl,
  });

  const abort = () => void closeQuietly(signer);
  signal?.addEventListener("abort", abort, { once: true });
  try {
    await signer.connect(clientMetadata());
    signer.bp.secret = null;
    signal?.throwIfAborted();
    return signer;
  } catch (error) {
    await closeQuietly(signer);
    throw error;
  } finally {
    signal?.removeEventListener("abort", abort);
  }
}
