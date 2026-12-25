import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import type { LeaderboardRow, LeaderboardSort } from "@/lib/multiplayer/store";
import { RankingTable } from "./ranking-table";
import { LEADERBOARD_SORTS } from "@/lib/multiplayer/store";
import { standings } from "./standings";
import { Stadium } from "./stadium";
import styles from "./leaderboard-table.module.scss";

type Props = {
  rows: LeaderboardRow[];
  /** Current page (1-based). */
  page?: number;
  /** Total number of pages. */
  totalPages?: number;
  /** Players per page (for the global rank offset on page 2+). */
  pageSize?: number;
  /** Active sort column (the headers are sort toggles). */
  sort?: LeaderboardSort;
};

/**
 * Global ranking, rendered server-side from the aggregated `getLeaderboard()`
 * rows via the shared <RankingTable>. Paginated (10/page) with locale-aware
 * prev/next links. The empty state covers the reality where no results exist
 * yet (no DB, or no matches played).
 */
export async function LeaderboardTable({
  rows,
  page = 1,
  totalPages = 1,
  pageSize = 10,
  sort = "wins",
}: Props) {
  const t = await getTranslations("leaderboard");

  const { leaders, remaining, rankOffset } = standings(rows, page, pageSize);
  const columns = LEADERBOARD_SORTS.map((key) => ({
    label: t(key),
    shortLabel: t(`short.${key}`),
    active: sort === key,
    sortHref: {
      pathname: "/leaderboard" as const,
      query: { sort: key, page: 1 },
    },
    sortLabel: t("sortBy", { column: t(key) }),
  }));
  return (
    <section data-game-scene="" className={styles.page}>
      <div className={styles.heading}>
        <h1 className={styles.title}>{t("title")}</h1>
        {rows.length > 0 && (
          <nav className={styles.sorts} aria-label={t("sort")}>
            {columns.map((col) => (
              <Link
                key={col.label}
                href={col.sortHref}
                aria-current={col.active ? "page" : undefined}
              >
                {col.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
      {leaders.length > 0 && <Stadium leaders={leaders} sort={sort} />}
      <div className={styles.content}>
        {rows.length === 0 && <p className={styles.empty}>{t("empty")}</p>}
        {remaining.length > 0 && (
          <RankingTable
            animatePlayers
            rankLabel={t("rank")}
            playerLabel={t("player")}
            rankOffset={rankOffset}
            columns={columns}
            rows={remaining.map((player) => ({
              ...player,
              values: LEADERBOARD_SORTS.map((key) => player.stats[key]),
            }))}
          />
        )}
        {totalPages > 1 && (
          <nav
            className={styles.pagination}
            aria-label={t("pageOf", { page, total: totalPages })}
          >
            {page > 1 ? (
              <Link
                rel="prev"
                aria-label={t("prev")}
                href={{
                  pathname: "/leaderboard",
                  query: { page: page - 1, sort },
                }}
              >
                <span aria-hidden="true">‹</span>
              </Link>
            ) : (
              <span aria-hidden="true">‹</span>
            )}
            <span aria-current="page">
              {page} / {totalPages}
            </span>
            {page < totalPages ? (
              <Link
                rel="next"
                aria-label={t("next")}
                href={{
                  pathname: "/leaderboard",
                  query: { page: page + 1, sort },
                }}
              >
                <span aria-hidden="true">›</span>
              </Link>
            ) : (
              <span aria-hidden="true">›</span>
            )}
          </nav>
        )}
      </div>
    </section>
  );
}

export default LeaderboardTable;
