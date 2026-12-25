import { describe, expect, it } from "vitest";
import { standings } from "@/components/leaderboard/standings";
import { shortPubkey } from "@/lib/utils";

const rows = Array.from({ length: 10 }, (_, i) => ({
  pubkey: String(i).repeat(64),
  display_name: " Alice ",
  avatar_url: "https://example.com/a.png",
  wins: 10 - i,
  bestPoints: 230,
  races: 15,
}));

describe("global standings", () => {
  it("shows each player once, in order, with the next rank starting at four", () => {
    const { leaders, remaining, rankOffset } = standings(rows, 1, 10);
    expect(leaders).toHaveLength(3);
    expect(rankOffset).toBe(3);
    expect([...leaders, ...remaining].map((p) => p.key)).toEqual(
      rows.map((r) => r.pubkey)
    );
    expect(leaders[0]).toMatchObject({
      name: "Alice",
      avatarUrl: rows[0].avatar_url,
      stats: { wins: 10, best: 230, races: 15 },
    });
  });
  it("keeps the full table and global offset after page one", () => {
    const result = standings(rows, 2, 10);
    expect(result.leaders).toEqual([]);
    expect(result.remaining).toHaveLength(10);
    expect(result.rankOffset).toBe(10);
  });
  it.each([0, 1, 2, 3])(
    "handles %i players without fake placeholders",
    (count) => {
      const result = standings(rows.slice(0, count), 1, 10);
      expect(result.leaders).toHaveLength(count);
      expect(result.remaining).toEqual([]);
    }
  );
  it("falls back to a shortened key when the profile has no name", () => {
    const row = { ...rows[0], display_name: "  ", avatar_url: null };
    expect(standings([row], 1, 10).leaders[0].name).toBe(
      shortPubkey(row.pubkey)
    );
  });
});
