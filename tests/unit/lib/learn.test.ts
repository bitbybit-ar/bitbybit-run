import { renderToStaticMarkup } from "react-dom/server";
import { existsSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FAKE_AD_IDS } from "@/lib/fake-ads/ads";
import {
  articlesFor,
  effectiveUpdate,
  publishedOn,
  catalog,
  findArticle,
  readingMinutes,
  readyForRelease,
  isPublished,
  type Article,
} from "@/lib/learn/catalog";
import { articleMetadata, articleJsonLd } from "@/lib/learn/metadata";
import sitemap from "@/app/sitemap";
import esMessages from "@/messages/es.json";
import enMessages from "@/messages/en.json";

afterEach(() => vi.unstubAllEnvs());

describe("Learn editorial gates", () => {
  it("requires an approved Spanish article and a verified translation for every ad", () => {
    const es = FAKE_AD_IDS.map(
      (id): Article => ({
        ...catalog.es[0],
        id,
        category: "wallet",
        status: "approved",
      })
    );
    const en = es.map((item): Article => ({ ...item, status: "verified" }));
    expect(readyForRelease({ es, en })).toBe(true);
    expect(readyForRelease({ es, en: [] })).toBe(false);
    expect(readyForRelease({ es: [es[1], ...es.slice(1)], en })).toBe(false);
    expect(readyForRelease({ es, en: [en[1], ...en.slice(1)] })).toBe(false);
    expect(readyForRelease({ es, en: es })).toBe(false);
    expect(readyForRelease({ es: en, en })).toBe(false);
    expect(
      readyForRelease({
        es: [{ ...es[0], status: "draft" }, ...es.slice(1)],
        en,
      })
    ).toBe(false);
    expect(
      readyForRelease({
        es,
        en: [{ ...en[0], status: "draft" }, ...en.slice(1)],
      })
    ).toBe(false);
    expect(
      readyForRelease({
        es,
        en: [{ ...en[0], category: "history" }, ...en.slice(1)],
      })
    ).toBe(false);
  });
  it("publishes all 17 lessons in matching order for the 1.3 release", () => {
    expect(isPublished).toBe(true);
    expect(catalog.es).toHaveLength(17);
    expect(catalog.en.map((a) => a.id)).toEqual(catalog.es.map((a) => a.id));
    for (const locale of ["es", "en"] as const) {
      expect(articlesFor(locale)).toHaveLength(17);
      for (const id of FAKE_AD_IDS)
        expect(findArticle(locale, id)?.id).toBe(id);
    }
  });
  it("pairs each English translation with an approved Spanish original", () => {
    for (const translation of catalog.en) {
      const original = catalog.es.find(
        (article) => article.id === translation.id
      );
      expect(original?.status).toBe("approved");
      expect(original?.category).toBe(translation.category);
    }
  });
  it("keeps localized ads, Gotchas and Learn articles aligned with the ad pool", () => {
    for (const { fakeAds, learn } of [esMessages, enMessages]) {
      expect(learn.example.trim()).not.toBe("");
      expect(learn.back.trim()).not.toBe("");
      for (const id of FAKE_AD_IDS) {
        expect(fakeAds.ads[id].title.trim(), id).not.toBe("");
        expect(fakeAds.ads[id].cta.trim(), id).not.toBe("");
      }
      expect(Object.keys(fakeAds.ads).sort()).toEqual([...FAKE_AD_IDS].sort());
      expect(Object.keys(fakeAds.gag).sort()).toEqual(
        [...FAKE_AD_IDS, "fallback"].sort()
      );
    }
    for (const article of [...catalog.es, ...catalog.en]) {
      expect(FAKE_AD_IDS).toContain(article.id);
    }
  });
  it("keeps ad IDs unique and backed by art", () => {
    expect(new Set(FAKE_AD_IDS).size).toBe(FAKE_AD_IDS.length);
    for (const id of FAKE_AD_IDS)
      expect(existsSync("public/ads/" + id + ".png")).toBe(true);
  });
  it("rejects unknown articles and invalid locales", () => {
    vi.stubEnv("NODE_ENV", "development");
    expect(findArticle("es", "cloud-seed")?.id).toBe("cloud-seed");
    expect(findArticle("es", "unknown")).toBeUndefined();
    expect(articlesFor("fr")).toEqual([]);
    expect(findArticle("en", "wallet-airdrop")).toBeUndefined();
  });
  it("aligns published pages, alternate links, structured data and the sitemap", () => {
    const rows = sitemap().filter(({ url }) =>
      new URL(url).pathname.includes("/learn")
    );
    if (!isPublished) {
      expect(rows).toEqual([]);
      return;
    }
    expect(rows).toHaveLength(2 * (1 + FAKE_AD_IDS.length));
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const locale of ["es", "en"] as const) {
      const prefix = locale === "es" ? "" : "/en";
      for (const article of catalog[locale]) {
        const path = "/learn/" + article.id;
        const row = rows.find(
          ({ url }) => new URL(url).pathname === prefix + path
        );
        const meta = articleMetadata(locale, article);
        const [post, crumbs] = JSON.parse(
          articleJsonLd(locale, article, "Learn")
        )["@graph"];
        const languages = row?.alternates?.languages;
        expect(row?.url).toBe(post.url);
        expect(languages).toEqual({
          es: new URL(path, post.url).href,
          en: new URL("/en" + path, post.url).href,
          "x-default": new URL(path, post.url).href,
        });
        expect(meta.alternates).toEqual({ canonical: post.url, languages });
        expect(post.datePublished).toBe(publishedOn);
        for (const timestamp of [post.datePublished, post.dateModified]) {
          expect(timestamp).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/);
          expect(Number.isFinite(Date.parse(timestamp))).toBe(true);
        }
        expect(Date.parse(post.dateModified)).toBeGreaterThanOrEqual(
          Date.parse(post.datePublished)
        );
        expect(row?.lastModified).toBe(post.dateModified);
        expect(meta.openGraph).toMatchObject({
          url: post.url,
          publishedTime: post.datePublished,
          modifiedTime: post.dateModified,
          locale,
        });
        expect(crumbs.itemListElement[1].item).toBe(post.url);
        expect(post.inLanguage).toBe(locale);
        expect(meta.robots).toBeUndefined();
        titles.add(post.headline);
        descriptions.add(post.description);
      }
    }
    expect(titles.size).toBe(2 * FAKE_AD_IDS.length);
    expect(descriptions.size).toBe(titles.size);
  });
  for (const locale of ["es", "en"] as const) {
    it(`keeps ${locale} articles within three minutes and gives each a distinct share image`, () => {
      const images = new Set<string>();
      for (const article of catalog[locale]) {
        const paragraphs =
          renderToStaticMarkup(article.content).match(/<p>[\s\S]*?<\/p>/g) ??
          [];
        expect(
          paragraphs.some((p) => p.includes("<strong>")),
          article.id
        ).toBe(true);
        expect(readingMinutes(article)).toBeLessThanOrEqual(3);
        expect(article.links.length).toBeGreaterThan(0);
        expect(existsSync("public/learn/" + article.category + ".webp")).toBe(
          true
        );
        for (const link of article.links) {
          for (const asset of [link.photo, link.illustration]) {
            if (asset) expect(existsSync("public" + asset)).toBe(true);
          }
        }
        const metadata = articleMetadata(locale, article);
        expect(metadata.title).toBe(article.title);
        expect(metadata.openGraph).toMatchObject({
          type: "article",
          images: [{ width: 1200, height: 630, alt: article.title }],
        });
        const image = JSON.stringify(metadata.openGraph?.images);
        expect(image).toContain(
          "/" + locale + "/learn/" + article.id + "/share.png"
        );
        images.add(image);
        expect(metadata.twitter?.images).toEqual(metadata.openGraph?.images);
        if (!isPublished)
          expect(metadata.robots).toMatchObject({ index: false });
        const graph = JSON.parse(articleJsonLd(locale, article, "Learn"))[
          "@graph"
        ];
        expect(graph[0].url).toBe(metadata.openGraph?.url);
        expect(graph[0].dateModified).toBe(effectiveUpdate(article));
      }
      expect(images.size).toBe(catalog[locale].length);
    });
  }
});
