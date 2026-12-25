import { Children, isValidElement, type ReactNode } from "react";
import { FAKE_AD_IDS, type FakeAd } from "@/lib/fake-ads/ads";
import walletEn from "./en/cloud-seed";
import wallet from "./es/cloud-seed";
import pizza from "./es/btc-pizza";
import nostr from "./es/nostr-verify";
import prizes from "./es/free-bitcoin";

type Source = {
  site: string;
  title: string;
  lang: string;
  url: `https://${string}`;
  photo?: `/learn/${string}`;
};

export type Article = {
  id: FakeAd["id"];
  category: "wallet" | "history" | "nostr" | "scams";
  name: string;
  headline: string;
  reveal: string;
  hook: string;
  title: string;
  description: string;
  intro: string;
  content: ReactNode;
  links: Source[];
  updated: string;
  status: "draft" | "approved";
};

type Catalog = Record<"es" | "en", Article[]>;
export const catalog: Catalog = {
  es: [wallet, pizza, nostr, prizes],
  en: [walletEn],
};

// Review each original before adding its translation. Publish both locales together.
export function readyForRelease(articles: Catalog) {
  return Object.values(articles).every(
    (list) =>
      list.length === FAKE_AD_IDS.length &&
      FAKE_AD_IDS.every((id) =>
        list.some(
          (article) => article.id === id && article.status === "approved"
        )
      )
  );
}

// Set the first publication date in the release commit after editorial sign-off.
export const publishedOn: string | undefined = undefined;
export const isPublished = Boolean(publishedOn) && readyForRelease(catalog);

export function articlesFor(locale: string): Article[] {
  if (!isPublished && process.env.NODE_ENV !== "development") return [];
  if (locale === "es" || locale === "en") return catalog[locale];
  return [];
}

export function findArticle(locale: string, slug: string) {
  return articlesFor(locale).find((article) => article.id === slug);
}

function words(node: ReactNode): number {
  if (typeof node === "string") return node.match(/\S+/g)?.length ?? 0;
  if (isValidElement<{ children?: ReactNode }>(node))
    return words(node.props.children);
  if (Array.isArray(node))
    return Children.toArray(node).reduce<number>(
      (total, child) => total + words(child),
      0
    );
  return 0;
}

export function readingMinutes(article: Article) {
  return Math.ceil(
    (words(article.title) + words(article.intro) + words(article.content)) / 180
  );
}
