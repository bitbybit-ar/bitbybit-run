import { cn } from "@/lib/utils";
import styles from "./wordmark.module.scss";

export interface WordmarkProps {
  className?: string;
}

export function Wordmark({ className }: WordmarkProps) {
  return (
    <span className={cn(styles.wordmark, className)}>
      <span className={styles.primary}>BitByBit&nbsp;</span>
      <span className={styles.gradient}>RUN</span>
    </span>
  );
}

export default Wordmark;
