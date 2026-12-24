import { describe, it, expect, vi } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "@/app/api/lud16/route";

const lookup = vi.hoisted(() => vi.fn());
vi.mock("@/lib/creator/users", () => ({ getUserByPubkey: lookup }));

function request() {
  return GET(
    new NextRequest("http://localhost/api/lud16?pubkey=" + "a".repeat(64))
  );
}

describe("winner Lightning address", () => {
  it("only returns the address from the winner profile", async () => {
    lookup.mockResolvedValueOnce({
      lud16: "winner@example.org",
      name: "Winner",
    });
    const response = await request();
    expect(lookup).toHaveBeenCalledWith("a".repeat(64));
    expect(await response.json()).toEqual({ lud16: "winner@example.org" });
  });
  it("treats missing profile data as no address", async () => {
    lookup.mockResolvedValueOnce(null);
    const response = await request();
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ lud16: null });
  });
  it("distinguishes a lookup failure so the player can retry", async () => {
    lookup.mockRejectedValueOnce(new Error("unavailable"));
    const response = await request();
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ error: "lookup_failed" });
  });
});
