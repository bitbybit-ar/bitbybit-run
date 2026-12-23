import type { ReactNode } from "react";
import { RunnerSprite } from "@/components/common/runner-sprite/runner-sprite";
import { CHARACTERS } from "@/lib/game/characters";
import styles from "./starting-line.module.scss";

function Skyline() {
  return (
    <svg className={styles.city} aria-hidden="true">
      <defs>
        <pattern
          id="windows"
          width="32"
          height="28"
          patternUnits="userSpaceOnUse"
        >
          <path fill="var(--building)" d="M0 0h32v28H0z" />
          <path
            fill="var(--window)"
            d="M5 4h7v5H5zM5 18h7v5H5zM20 18h7v5h-7z"
          />
          <path fill="var(--lit)" d="M20 4h7v5h-7z" />
        </pattern>
        <pattern
          id="blocks"
          width="416"
          height="96"
          patternUnits="userSpaceOnUse"
        >
          <path
            fill="url(#windows)"
            d="M0 96V41H32V26H64V57H96V14H128V49H160V68H192V31H224V12H256V56H288V38H320V3H352V62H384V47H416V96Z"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#blocks)" />
    </svg>
  );
}

export function StartingLine({ children }: { children: ReactNode }) {
  return (
    <div className={styles.scene} data-game-scene="">
      <div className={styles.sky}>
        <div className={styles.sun} aria-hidden="true" />
        <div className={styles.clouds} aria-hidden="true" />
        <Skyline />
        {children}
      </div>
      <div className={styles.ground} aria-hidden="true">
        <div className={styles.track}>
          {/* Continue the lane markings below the start line behind the mobile ad. */}
          <svg viewBox="0 0 1000 150" preserveAspectRatio="none">
            <path fill="var(--track)" d="M190 0H810L1190 300H-190Z" />
            <path
              fill="none"
              stroke="var(--stripe)"
              strokeWidth="3"
              d="M190 0L-190 300M345 0L155 300M500 0V300M655 0L845 300M810 0L1190 300"
            />
          </svg>
          <div className={styles.runners}>
            {CHARACTERS.map((character) => (
              <div
                key={character.id}
                className={styles.lane}
                style={{ gridColumn: character.startLane + 1 }}
              >
                <RunnerSprite character={character} className={styles.runner} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
