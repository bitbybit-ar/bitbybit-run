import { Children, isValidElement, type ReactNode } from "react";
import { FAKE_AD_IDS, type FakeAd } from "@/lib/fake-ads/ads";
import pizzaEn from "./en/btc-pizza";
import walletEn from "./en/cloud-seed";
import nostrEn from "./en/nostr-verify";
import prizesEn from "./en/free-bitcoin";
import zapsEn from "./en/hot-zaps";
import lamboEn from "./en/lambo-90-days";
import minerEn from "./en/browser-miner";
import faucetEn from "./en/sat-faucet";
import doubleBtcEn from "./en/double-btc";
import scarcityEn from "./en/scarcity-21m";
import giveawayEn from "./en/elon-giveaway";
import pumpEn from "./en/shitcoin-1000x";
import nftEn from "./en/nft-rare";
import signalsEn from "./en/telegram-signals";
import lightningEn from "./en/lightning-yield";
import rigEn from "./en/mining-rig";
import quantumEn from "./en/quantum-safe";
import wallet from "./es/cloud-seed";
import pizza from "./es/btc-pizza";
import nostr from "./es/nostr-verify";
import prizes from "./es/free-bitcoin";
import zaps from "./es/hot-zaps";
import lambo from "./es/lambo-90-days";
import miner from "./es/browser-miner";
import faucet from "./es/sat-faucet";
import doubleBtc from "./es/double-btc";
import scarcity from "./es/scarcity-21m";
import giveaway from "./es/elon-giveaway";
import pump from "./es/shitcoin-1000x";
import nft from "./es/nft-rare";
import signals from "./es/telegram-signals";
import lightning from "./es/lightning-yield";
import rig from "./es/mining-rig";
import quantum from "./es/quantum-safe";

type Source = {
  site: string;
  title: string;
  lang: string;
  url: `https://${string}`;
  illustration?: `/ads/${string}.png` | `/learn/${string}.webp`;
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
  status: "draft" | "approved" | "verified";
};

type Catalog = Record<"es" | "en", Article[]>;
export const catalog: Catalog = {
  es: [
    wallet,
    pizza,
    nostr,
    prizes,
    zaps,
    lambo,
    miner,
    faucet,
    doubleBtc,
    scarcity,
    giveaway,
    pump,
    nft,
    signals,
    lightning,
    rig,
    quantum,
  ],
  en: [
    walletEn,
    pizzaEn,
    nostrEn,
    prizesEn,
    zapsEn,
    lamboEn,
    minerEn,
    faucetEn,
    doubleBtcEn,
    scarcityEn,
    giveawayEn,
    pumpEn,
    nftEn,
    signalsEn,
    lightningEn,
    rigEn,
    quantumEn,
  ],
};

// Editorial approval applies to the original. Verify the translation separately.
export function readyForRelease({ es, en }: Catalog) {
  return (
    es.length === FAKE_AD_IDS.length &&
    en.length === FAKE_AD_IDS.length &&
    FAKE_AD_IDS.every((id) => {
      const original = es.find((article) => article.id === id);
      const translation = en.find((article) => article.id === id);
      return (
        original?.status === "approved" &&
        translation?.status === "verified" &&
        translation.category === original.category
      );
    })
  );
}

// First successful production deployment. Use a timezone-aware ISO timestamp
// for both publication and subsequent public revisions.
export const publishedOn: string | undefined = "2026-12-29T18:47:19Z";
export const isPublished = Boolean(publishedOn) && readyForRelease(catalog);

// Draft edits can predate first publication. Never advertise a modification
// before a reader could have seen the article.
export function effectiveUpdate(article: Article) {
  return isPublished && publishedOn && publishedOn > article.updated
    ? publishedOn
    : article.updated;
}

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
