import type { LeaderboardRow, LeaderboardSort } from "@/lib/multiplayer/store";
import { shortPubkey } from "@/lib/utils";

// Split only after pagination. The podium consumes places within page one.
export function standings(
  rows: LeaderboardRow[],
  page: number,
  pageSize: number
) {
  const players = rows.map((row) => ({
    key: row.pubkey,
    name: row.display_name?.trim() || shortPubkey(row.pubkey),
    avatarUrl: row.avatar_url,
    stats: {
      wins: row.wins,
      best: row.bestPoints,
      races: row.races,
    } satisfies Record<LeaderboardSort, number>,
  }));
  const leaders = page === 1 ? players.slice(0, 3) : [];
  return {
    leaders,
    remaining: players.slice(leaders.length),
    rankOffset: (page - 1) * pageSize + leaders.length,
  };
}

export type RankedPlayer = ReturnType<typeof standings>["leaders"][number];
