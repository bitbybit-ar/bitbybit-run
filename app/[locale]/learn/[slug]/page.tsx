import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { SourceImage } from "@/components/learn/source-image";
import story from "@/components/learn/story.module.scss";
import {
  articlesFor,
  effectiveUpdate,
  findArticle,
  isPublished,
  readingMinutes,
} from "@/lib/learn/catalog";
import { articleMetadata, articleJsonLd } from "@/lib/learn/metadata";
import { FAKE_ADS } from "@/lib/fake-ads/ads";
import { isLocale } from "@/lib/seo";
import styles from "../learn.module.scss";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = findArticle(locale, slug);
  if (!article || !isLocale(locale)) notFound();
  return articleMetadata(locale, article);
}

export default async function ArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const article = findArticle(locale, slug);
  if (!article || !isLocale(locale)) notFound();
  const t = await getTranslations("learn");
  const ads = await getTranslations("fakeAds");
  const ad = FAKE_ADS.find(({ id }) => id === article.id);
  const articles = articlesFor(locale);
  const groups = Map.groupBy(articles, (a) => a.category);
  const next = articles[(articles.indexOf(article) + 1) % articles.length];
  const navigation = (
    <nav aria-label={t("index")}>
      {[...groups].map(([category, items]) => (
        <div key={category}>
          <h3>{t(`categories.${category}`)}</h3>
          {items.map((a) => (
            <Link
              key={a.id}
              href={`/learn/${a.id}`}
              aria-current={a.id === slug ? "page" : undefined}
            >
              {a.name}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
  const date = effectiveUpdate(article);
  const updated = new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(date));
  return (
    <section className={styles.reader}>
      <aside className={styles.topiclist}>
        <div className={styles.desktop}>
          <h2>{t("index")}</h2>
          {navigation}
        </div>
        <details key={slug} className={styles.mobile}>
          <summary>{t("index")}</summary>
          {navigation}
        </details>
      </aside>
      <article>
        {isPublished && (
          <script type="application/ld+json">
            {articleJsonLd(locale, article, t("title"))}
          </script>
        )}
        <div className={styles.crumb}>
          <Link href="/learn">{t("title")}</Link> /{" "}
          {t(`categories.${article.category}`)}
        </div>
        <h1>{article.title}</h1>
        <small>
          {t("updated")} · <time dateTime={date}>{updated}</time> ·{" "}
          {t("minutes", { count: readingMinutes(article) })}
          {!isPublished && " · " + t(article.status)}
        </small>
        <figure
          id="example"
          tabIndex={-1}
          className={styles.example}
          style={{ borderColor: ad && `var(--color-${ad.variant})` }}
        >
          <Image
            className={styles.art}
            src={`/ads/${slug}.png`}
            alt=""
            width={160}
            height={160}
            unoptimized
          />
          <figcaption>
            <small>{t("example")}</small>
            <strong>{ads(`ads.${article.id}.title`)}</strong>
            <span>{ads(`ads.${article.id}.cta`)}</span>
          </figcaption>
        </figure>
        <p className={styles.lead}>{article.intro}</p>
        <div className={story.story}>{article.content}</div>
        <h2>{t("reading")}</h2>
        <div className={styles["reading-links"]}>
          {article.links.map((link) => (
            <a
              key={link.url}
              className={styles["reading-link"]}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span
                className={styles.thumbnail}
                style={{
                  backgroundImage: `url("${link.illustration ?? `/learn/${article.category}.webp`}")`,
                }}
              >
                {link.photo && <SourceImage src={link.photo} />}
              </span>
              <span>
                <small>
                  {link.site} · {link.lang} ↗
                </small>
                <strong>{link.title}</strong>
              </span>
            </a>
          ))}
        </div>
        <div className={styles["article-nav"]}>
          <a href="#example">↑ {t("back")}</a>
          {next !== article && (
            <Link href={`/learn/${next.id}`}>{next.name} →</Link>
          )}
        </div>
      </article>
    </section>
  );
}
