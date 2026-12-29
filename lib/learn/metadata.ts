import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/env";
import { languageAlternates, localizedUrl, NOINDEX } from "@/lib/seo";
import {
  effectiveUpdate,
  isPublished,
  publishedOn,
  type Article,
} from "./catalog";

type Locale = Parameters<typeof localizedUrl>[0];

export function articleMetadata(locale: Locale, article: Article): Metadata {
  const { title, description, id } = article;
  const path = `/learn/${id}`;
  const url = localizedUrl(locale, path);
  const image = {
    url: new URL(`/${locale}${path}/share.png`, getSiteUrl()).href,
    width: 1200,
    height: 630,
    type: "image/png",
    alt: title,
  };
  return {
    title,
    description,
    ...(isPublished
      ? { alternates: { canonical: url, languages: languageAlternates(path) } }
      : { robots: NOINDEX }),
    openGraph: {
      type: "article",
      title,
      description,
      siteName: "BitByBit RUN",
      locale,
      url,
      images: [image],
      publishedTime: publishedOn,
      modifiedTime: effectiveUpdate(article),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function articleJsonLd(
  locale: Locale,
  article: Article,
  section: string
) {
  const url = localizedUrl(locale, `/learn/${article.id}`);
  const author = {
    "@type": "Organization",
    name: "BitByBit RUN",
    url: localizedUrl(locale, "/"),
  };
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: article.title,
        description: article.description,
        mainEntityOfPage: url,
        url,
        inLanguage: locale,
        author,
        publisher: author,
        datePublished: publishedOn,
        dateModified: effectiveUpdate(article),
        image: new URL(`/ads/${article.id}.png`, getSiteUrl()).href,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: section,
            item: localizedUrl(locale, "/learn"),
          },
          { "@type": "ListItem", position: 2, name: article.title, item: url },
        ],
      },
    ],
  }).replace(/</g, "\\u003c");
}
