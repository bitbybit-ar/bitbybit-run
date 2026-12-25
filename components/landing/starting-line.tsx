import { Skyline } from "@/components/common/skyline";
import type { ReactNode } from "react";
import { RunnerSprite } from "@/components/common/runner-sprite/runner-sprite";
import { cn } from "@/lib/utils";
import { CHARACTERS } from "@/lib/game/characters";
import styles from "./starting-line.module.scss";

type StartingLineProps =
  | { compact: true; children?: never; guideSigns?: never }
  | { compact?: never; children: ReactNode; guideSigns?: never }
  | { compact?: never; children?: never; guideSigns: [string, string] };

function FinishLine({ signs }: { signs: [string, string] }) {
  return (
    <>
      <div className={styles.finish} />
      <div className={styles.signs}>
        {signs.map((text, i) => (
          <span key={i}>{text}</span>
        ))}
      </div>
    </>
  );
}

export function StartingLine({
  children,
  guideSigns,
  compact,
}: StartingLineProps) {
  return (
    <div
      className={cn(
        styles.scene,
        guideSigns && styles.guide,
        compact && styles.compact
      )}
      data-game-scene={compact ? undefined : ""}
      aria-hidden={compact}
    >
      <div className={styles.sky}>
        <div className={styles.sun} aria-hidden="true" />
        <div className={styles.clouds} aria-hidden="true" />
        <Skyline className={styles.city} />
        {children}
      </div>
      <div className={styles.ground} aria-hidden="true">
        <div className={styles.track}>
          {/* Extend the home track behind the mobile ad. In the guide the lanes converge at the finish line. */}
          <svg viewBox="0 0 1000 150" preserveAspectRatio="none">
            <path
              fill="var(--track)"
              d={
                guideSigns
                  ? "M400 0H600L980 150H20Z"
                  : "M190 0H810L1190 300H-190Z"
              }
            />
            <path
              fill="none"
              stroke="var(--stripe)"
              strokeWidth="3"
              d={
                guideSigns
                  ? "M400 0L20 150M450 0L260 150M500 0V150M550 0L740 150M600 0L980 150"
                  : "M190 0L-190 300M345 0L155 300M500 0V300M655 0L845 300M810 0L1190 300"
              }
            />
          </svg>
          {guideSigns && <FinishLine signs={guideSigns} />}
          <div className={styles.runners}>
            {CHARACTERS.map((character) => (
              <div
                key={character.id}
                className={styles.lane}
                style={{ gridColumn: character.startLane + 1 }}
              >
                <RunnerSprite
                  facing={guideSigns ? "back" : "front"}
                  character={character}
                  className={styles.runner}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
