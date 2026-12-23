import { useLocale, useTranslations } from "next-intl";
import { GithubIcon } from "@/components/icons/github-icon";
import styles from "./footer.module.scss";

export function Footer() {
  const t = useTranslations("footer");
  const studioUrl = `https://bitbybit.com.ar/${useLocale() === "es" ? "es" : "en"}`;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.credit}>
          {t.rich("credit", {
            studio: (chunks) => (
              <a
                href={studioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                {chunks}
              </a>
            ),
          })}
        </p>

        <nav className={styles.links} aria-label={t("ariaLabel")}>
          <a
            href="https://cursats.bitbybit.com.ar"
            aria-label={t("cursats")}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            <span aria-hidden="true" className={styles.bit} />
            Cursats
          </a>
          <a
            href="https://habits.bitbybit.com.ar"
            aria-label={t("habits")}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            <span aria-hidden="true" className={styles.bit} />
            Habits
          </a>
          <a
            href="https://arena.bitbybit.com.ar"
            aria-label={t("arena")}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            <span aria-hidden="true" className={styles.bit} />
            Arena
          </a>
          <a
            href="https://github.com/bitbybit-ar/bitbybit-run"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
            aria-label={t("githubAria")}
          >
            <GithubIcon size={16} />
            {t("github")}
          </a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
