import { getTranslations } from "next-intl/server";
import type { LeaderboardSort } from "@/lib/multiplayer/store";
import type { RankedPlayer } from "./standings";
import { PlayerAvatar } from "@/components/common/player-avatar/player-avatar";
import styles from "./stadium.module.scss";

function Grandstand() {
  return (
    <svg
      className={styles.grandstand}
      viewBox="0 0 320 220"
      preserveAspectRatio="xMinYMax meet"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path
        fill="var(--stand)"
        d="M46 19h6v97h-6zM17 6h64v33H17zM128 45h4v80h-4z"
      />
      <path
        stroke="var(--lamps)"
        strokeWidth="9"
        strokeDasharray="9 4"
        d="M21 16h56M21 29h56"
      />
      <path fill="var(--track-action)" d="M132 46h38v5h-6v6h6v6h-38z" />
      <path
        fill="var(--stand)"
        d="M0 85h46v12h46v12h46v12h46v12h46v12h46v12h44v63H0z"
      />
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i} transform={`translate(${46 * i} ${92 + 12 * i})`}>
          {Array.from({ length: 8 - i }, (_, j) => (
            <g key={j} transform={`translate(${(j % 2) * 4} ${j * 12})`}>
              <path fill="var(--seats)" d="M0 0h7v6H0zM30 0h8v6h-8z" />
              <path
                fill={
                  (i + j) % 3 === 0 ? "var(--track-action)" : "var(--lamps)"
                }
                d="M15 0h8v6h-8z"
              />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

export async function Stadium({
  leaders,
  sort,
}: {
  leaders: RankedPlayer[];
  sort: LeaderboardSort;
}) {
  const t = await getTranslations("leaderboard");
  return (
    <div className={styles.stadium}>
      <Grandstand />
      <Grandstand />
      <ol className={styles.podium} aria-label={t("podium")}>
        {leaders.map((player, i) => (
          <li key={player.key} className={styles.place}>
            <PlayerAvatar
              playerId={player.key}
              name={player.name}
              url={player.avatarUrl}
            />
            <div key={sort} className={styles.tag}>
              <bdi title={player.name}>{player.name}</bdi>
              <strong>
                {t(`score.${sort}`, { count: player.stats[sort] })}
              </strong>
            </div>
            <span className={styles.step}>{i + 1}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
