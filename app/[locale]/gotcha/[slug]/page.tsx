import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button/button";
import { FAKE_AD_IDS } from "@/lib/fake-ads/ads";
import { routing } from "@/i18n/routing";
import { findArticle } from "@/lib/learn/catalog";
import styles from "./page.module.scss";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

// Pre-render one gag page per known ad slug, per locale. Unknown slugs still
// resolve at runtime (dynamicParams) and fall back to a generic gag.
export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    FAKE_AD_IDS.map((slug) => ({ locale, slug }))
  );
}

/** Resolve a gag field for the slug, falling back to the generic one. */
function gagKey(
  t: Awaited<ReturnType<typeof getTranslations>>,
  slug: string,
  field: "headline" | "body"
) {
  const key = `gag.${slug}.${field}`;
  return t.has(key) ? t(key) : t(`gag.fallback.${field}`);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "fakeAds" });
  return {
    title: findArticle(locale, slug)?.headline ?? gagKey(t, slug, "headline"),
    // Don't let the joke pages pollute search results.
    robots: { index: false, follow: false },
  };
}

export default async function GotchaPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("fakeAds");

  const article = findArticle(locale, slug);
  const learn = await getTranslations("learn");
  return (
    <section className={styles["reveal-shell"]}>
      <div className={styles["reveal-card"]}>
        <div className={styles["reveal-art"]} aria-hidden="true">
          <div className={styles.catch}>
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className={styles.explanation}>
          <p className={styles.kicker}>{t("gagKicker")}</p>
          <h1>{article?.headline ?? gagKey(t, slug, "headline")}</h1>
          <p>{article?.reveal ?? gagKey(t, slug, "body")}</p>
          {article && <p className={styles.question}>{article.hook}</p>}
          <div className={styles.choices}>
            {article && (
              <Button href={"/learn/" + article.id}>{learn("more")} →</Button>
            )}
            <Button href="/" variant={article ? "ghost" : "primary"}>
              {t("gagBackHome")}
            </Button>
            {!article && (
              <Button href="/how-to-play" variant="outline">
                {t("gagLearn")}
              </Button>
            )}
          </div>
          <small>{t("gagDisclaimer")}</small>
        </div>
      </div>
    </section>
  );
}
