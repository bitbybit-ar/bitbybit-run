// @vitest-environment node
import { describe, it, expect, vi, afterEach } from "vitest";
import type { BunkerSigner } from "nostr-tools/nip46";
import { makeNip46Signer, makeExtensionSigner } from "@/lib/nostr/signers";

const PUBKEY = "a".repeat(64);

const EVENT = {
  kind: 1,
  created_at: 0,
  tags: [],
  content: "",
};

function signed() {
  return {
    id: "id",
    pubkey: PUBKEY,
    created_at: 0,
    kind: 1,
    tags: [],
    content: "",
    sig: "sig",
  };
}

/** Minimal BunkerSigner stand-in — only the methods makeNip46Signer touches. */
function fakeBunker(overrides: Partial<Record<string, unknown>> = {}) {
  return {
    signEvent: vi.fn(async () => signed()),
    connect: vi.fn(async () => {}),
    ping: vi.fn(async () => {}),
    close: vi.fn(async () => {}),
    ...overrides,
  } as unknown as BunkerSigner & {
    signEvent: ReturnType<typeof vi.fn>;
    connect: ReturnType<typeof vi.fn>;
    ping: ReturnType<typeof vi.fn>;
    close: ReturnType<typeof vi.fn>;
  };
}

describe("makeNip46Signer", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("signs through the bunker on the happy path", async () => {
    const bunker = fakeBunker();
    const signer = makeNip46Signer(bunker, PUBKEY);
    const out = await signer.sign(EVENT);
    expect(out.sig).toBe("sig");
    expect(bunker.signEvent).toHaveBeenCalledTimes(1);
    expect(bunker.connect).not.toHaveBeenCalled();
    await signer.close?.();
  });

  it("reconnects once and retries when the first sign fails", async () => {
    const signEvent = vi
      .fn()
      .mockRejectedValueOnce(
        new Error(
          "nostr-tools/nip46: subscription to the remote signer was closed"
        )
      )
      .mockResolvedValueOnce(signed());
    const bunker = fakeBunker({ signEvent });
    const signer = makeNip46Signer(bunker, PUBKEY);

    const out = await signer.sign(EVENT);
    expect(out.sig).toBe("sig");
    expect(bunker.connect).toHaveBeenCalledTimes(1);
    expect(signEvent).toHaveBeenCalledTimes(2);
    await signer.close?.();
  });

  it("propagates when the reconnect also fails", async () => {
    const bunker = fakeBunker({
      signEvent: vi
        .fn()
        .mockRejectedValue(
          new Error(
            "nostr-tools/nip46: subscription to the remote signer was closed"
          )
        ),
      connect: vi.fn().mockRejectedValue(new Error("relay unreachable")),
    });
    const signer = makeNip46Signer(bunker, PUBKEY);
    await expect(signer.sign(EVENT)).rejects.toThrow("relay unreachable");
    await signer.close?.();
  });

  it.each(["user denied", "request timed out"])(
    "does not repeat a signing request after %s",
    async (message) => {
      const bunker = fakeBunker({
        signEvent: vi.fn().mockRejectedValue(new Error(message)),
      });
      const signer = makeNip46Signer(bunker, PUBKEY);
      await expect(signer.sign(EVENT)).rejects.toThrow(message);
      expect(bunker.signEvent).toHaveBeenCalledTimes(1);
      expect(bunker.connect).not.toHaveBeenCalled();
      await signer.close?.();
    }
  );

  it("rejects an account switch in the extension", async () => {
    vi.stubGlobal("window", {
      nostr: {
        signEvent: async () => ({ ...signed(), pubkey: "b".repeat(64) }),
      },
    });
    try {
      await expect(makeExtensionSigner(PUBKEY).sign(EVENT)).rejects.toThrow(
        "signer_mismatch"
      );
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("pings to keep the tunnel warm and stops on close", async () => {
    vi.useFakeTimers();
    const bunker = fakeBunker();
    const signer = makeNip46Signer(bunker, PUBKEY);

    await vi.advanceTimersByTimeAsync(150_000);
    expect(bunker.ping).toHaveBeenCalledTimes(1);

    await signer.close?.();
    expect(bunker.close).toHaveBeenCalled();

    // No more pings fire after close.
    await vi.advanceTimersByTimeAsync(300_000);
    expect(bunker.ping).toHaveBeenCalledTimes(1);
  });

  it("reconnects from the keep-alive when a ping fails", async () => {
    vi.useFakeTimers();
    const bunker = fakeBunker({
      ping: vi.fn().mockRejectedValue(new Error("cold")),
    });
    const signer = makeNip46Signer(bunker, PUBKEY);

    await vi.advanceTimersByTimeAsync(150_000);
    expect(bunker.ping).toHaveBeenCalledTimes(1);
    expect(bunker.connect).toHaveBeenCalledTimes(1);
    await signer.close?.();
  });
});
