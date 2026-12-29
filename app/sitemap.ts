import type { MetadataRoute } from "next";
import { catalog, effectiveUpdate, isPublished } from "@/lib/learn/catalog";
import { routing } from "@/i18n/routing";
import { PUBLIC_PATHS, languageAlternates, localizedUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = PUBLIC_PATHS.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: localizedUrl(locale, path),
      alternates: { languages: languageAlternates(path) },
    }))
  );
  if (isPublished) {
    for (const locale of routing.locales) {
      pages.push({
        url: localizedUrl(locale, "/learn"),
        alternates: { languages: languageAlternates("/learn") },
      });
      for (const article of catalog[locale]) {
        const path = "/learn/" + article.id;
        pages.push({
          url: localizedUrl(locale, path),
          lastModified: effectiveUpdate(article),
          alternates: { languages: languageAlternates(path) },
        });
      }
    }
  }
  return pages;
}
