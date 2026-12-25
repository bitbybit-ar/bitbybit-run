import { renderToStaticMarkup } from "react-dom/server";
import { existsSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FAKE_AD_IDS } from "@/lib/fake-ads/ads";
import {
  articlesFor,
  catalog,
  findArticle,
  readingMinutes,
  readyForRelease,
  isPublished,
  type Article,
} from "@/lib/learn/catalog";
import { articleMetadata, articleJsonLd } from "@/lib/learn/metadata";
import sitemap from "@/app/sitemap";

afterEach(() => vi.unstubAllEnvs());

describe("Learn editorial gates", () => {
  it("requires all 18 distinct IDs in both languages, each approved", () => {
    const complete = FAKE_AD_IDS.map(
      (id): Article => ({ ...catalog.es[0], id, status: "approved" })
    );
    expect(readyForRelease({ es: complete, en: complete })).toBe(true);
    expect(readyForRelease({ es: complete, en: [] })).toBe(false);
    expect(
      readyForRelease({ es: [complete[1], ...complete.slice(1)], en: complete })
    ).toBe(false);
    expect(
      readyForRelease({
        es: complete,
        en: [{ ...complete[0], status: "draft" }, ...complete.slice(1)],
      })
    ).toBe(false);
  });
  it("pairs each English draft with an approved Spanish original", () => {
    for (const translation of catalog.en) {
      const original = catalog.es.find(
        (article) => article.id === translation.id
      );
      expect(original?.status).toBe("approved");
      expect(original?.category).toBe(translation.category);
    }
  });
  it("keeps ad IDs unique and backed by art", () => {
    expect(new Set(FAKE_AD_IDS).size).toBe(FAKE_AD_IDS.length);
    for (const id of FAKE_AD_IDS)
      expect(existsSync("public/ads/" + id + ".png")).toBe(true);
  });
  it("shows drafts locally and omits them from production routes and sitemap", () => {
    vi.stubEnv("NODE_ENV", "development");
    expect(findArticle("es", "cloud-seed")?.id).toBe("cloud-seed");
    expect(findArticle("es", "unknown")).toBeUndefined();
    vi.stubEnv("NODE_ENV", "production");
    if (!isPublished) {
      expect(articlesFor("es")).toEqual([]);
      expect(sitemap().some((row) => row.url.includes("/learn"))).toBe(false);
    }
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
        for (const link of article.links)
          if (link.photo) expect(existsSync("public" + link.photo)).toBe(true);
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
        expect(graph[0].dateModified).toBe(article.updated);
      }
      expect(images.size).toBe(catalog[locale].length);
    });
  }
});
