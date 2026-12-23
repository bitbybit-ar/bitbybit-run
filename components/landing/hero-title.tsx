import styles from "./hero-title.module.scss";

export function HeroTitle({ label }: { label: string }) {
  return (
    <h1 className={styles.title} aria-label={label}>
      ₿it₿y₿it <span>RUN</span>
    </h1>
  );
}
