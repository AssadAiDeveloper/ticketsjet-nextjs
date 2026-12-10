import { LOCALES } from "@/i18n/routing";

/** Locales that are indexed by search engines. All 13 locales still work for visitors. */
export const INDEXED_LOCALES = ["en", "ar", "nl"] as const;
export type IndexedLocale = (typeof INDEXED_LOCALES)[number];

// Hebrew is indexable for non-blog pages that pass the quality gate (scripts/check-he-pages.mjs).
// Blog routes stay noindex for Hebrew because there is no Hebrew blog content.
export const HE_LOCALE = "he" as const;

export const isBlogPath = (path: string): boolean =>
  path === "/blog" || path.startsWith("/blog/");

// Hebrew pages that failed the quality gate (visible English fallback content).
// Keep these noindex,follow and out of sitemap until their Hebrew content passes scripts/check-he-pages.mjs.
export const HE_NOINDEX_PATHS = new Set([
  "/stays",
  "/destinations/amsterdam",
  "/destinations/athens",
  "/destinations/barcelona",
  "/destinations/dubai",
  "/destinations/istanbul",
  "/destinations/lisbon",
  "/destinations/london",
  "/destinations/madrid",
  "/destinations/paris",
  "/destinations/rome",
  "/eu261-calculator",
  "/help",
]);

export const isIndexed = (locale: string, path?: string): boolean => {
  if ((INDEXED_LOCALES as readonly string[]).includes(locale)) return true;
  if (locale === HE_LOCALE) {
    if (path && isBlogPath(path)) return false;
    if (path && HE_NOINDEX_PATHS.has(path)) return false;
    return true;
  }
  return false;
};

/** robots metadata for a locale: noindex,follow for non-indexed locales. */
export function robotsFor(locale: string, path?: string): { index: boolean; follow: boolean } | undefined {
  if (isIndexed(locale, path)) return undefined;
  return { index: false, follow: true };
}

/** Filtered locale list for hreflang/alternates: only indexed locales. */
export const indexedLocales = (): string[] => [...INDEXED_LOCALES];

/** Locales that should appear in hreflang/sitemap for a given path. */
export function indexedLocalesForPath(path: string): string[] {
  if (isBlogPath(path)) return [...INDEXED_LOCALES];
  if (HE_NOINDEX_PATHS.has(path)) return [...INDEXED_LOCALES];
  return [...INDEXED_LOCALES, HE_LOCALE];
}
