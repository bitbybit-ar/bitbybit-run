import { useTranslations } from "next-intl";
import { MAX_PLAYERS } from "@/lib/multiplayer/types";
import { cn } from "@/lib/utils";
import styles from "./player-count.module.scss";

export function PlayerCount({
  count,
  className,
}: {
  count: number;
  className?: string;
}) {
  const t = useTranslations("play.browser");
  return (
    <span className={cn(styles.count, className)}>
      <span className={styles.slots} aria-hidden="true">
        {Array.from({ length: MAX_PLAYERS }, (_, i) => (
          <i key={i} data-taken={i < count} />
        ))}
      </span>
      <span>{t("players", { count, max: MAX_PLAYERS })}</span>
    </span>
  );
}
