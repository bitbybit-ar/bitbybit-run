"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import styles from "./leaderboard-table.module.scss";

export function PlayerAvatar({
  playerId,
  name,
  url,
}: {
  playerId?: string;
  name: string;
  url?: string | null;
}) {
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState<string>();
  const content = (
    <>
      {url && failed !== url ? (
        // eslint-disable-next-line @next/next/no-img-element -- Nostr profile images have arbitrary hosts.
        <img
          src={url}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(url)}
        />
      ) : (
        Array.from(name)[0]?.toUpperCase()
      )}
    </>
  );
  if (!playerId || reduce)
    return (
      <span className={styles.avatar} aria-hidden="true">
        {content}
      </span>
    );
  // Share the same identity across the podium and the table, even on a tie.
  return (
    <motion.span
      className={styles.avatar}
      aria-hidden="true"
      layoutId={`ranking-avatar-${playerId}`}
      transition={{ layout: { duration: 0.58, ease: [0.22, 0.8, 0.24, 1] } }}
    >
      {content}
    </motion.span>
  );
}
