import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { articlesFor, isPublished } from "@/lib/learn/catalog";
import { pageMetadata, NOINDEX } from "@/lib/seo";
import styles from "./learn.module.scss";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isPublished) return { robots: NOINDEX };
  const t = await getTranslations({ locale, namespace: "learn" });
  return pageMetadata({
    locale,
    path: "/learn",
    title: t("title"),
    description: t("description"),
  });
}

export default async function Learn({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const articles = articlesFor(locale);
  if (!articles.length) notFound();
  const t = await getTranslations("learn");
  return (
    <section className={styles.directory}>
      <h1>{t("title")}</h1>
      <div>
        {articles.map((a) => (
          <Link key={a.id} href={`/learn/${a.id}`}>
            <Image
              className={styles.art}
              src={`/ads/${a.id}.png`}
              width={160}
              height={160}
              alt=""
              unoptimized
            />
            <div>
              <small>{t(`categories.${a.category}`)}</small>
              <h2>{a.title}</h2>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
