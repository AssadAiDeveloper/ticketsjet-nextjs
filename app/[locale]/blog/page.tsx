import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { allPosts, getPostContent, localesForPost, POST_CATEGORIES } from "@/lib/blog";
import { stripMarkdownLinks } from "@/lib/blog/inline";
import { SITE } from "@/lib/config";
import { getPhoto, photoAlt, photoFocus } from "@/lib/destinationPhotos";
import { alternatesFor } from "@/lib/i18nPages";
import { robotsFor } from "@/lib/seo";
import { fullDate } from "@/lib/format";

export const revalidate = 86400;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog" });
  return { title: t("metaTitle"), description: t("metaDesc"), alternates: alternatesFor(locale, "/blog"), robots: robotsFor(locale, "/blog") };
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("blog");
  const th = await getTranslations("home");
  const posts = allPosts().filter((p) => localesForPost(p.slug).includes(locale));
  const items = posts.map((p) => ({ meta: p, content: getPostContent(p.slug, locale).content }));
  const byCategory = POST_CATEGORIES.map((cat) => ({
    cat,
    items: items.filter((i) => i.meta.category === cat),
  })).filter((g) => g.items.length > 0);
  const prefix = locale === "en" ? "" : `/${locale}`;
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}${prefix}` },
      { "@type": "ListItem", position: 2, name: t("h1"), item: `${SITE.url}${prefix}/blog` },
    ],
  };
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE.url}${prefix}/blog/${p.meta.slug}`,
      name: stripMarkdownLinks(p.content.title),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />
      <section className="bg-ink py-14">
        <div className="mx-auto max-w-6xl px-4">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">{t("kicker")}</p>
          <h1 className="font-display mt-3 text-4xl font-extrabold tracking-tight text-white">
            {t("h1")}
          </h1>
          <p className="mt-4 max-w-xl text-white/70">
            {t("lead")}
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-2 pt-6">
        <p className="text-sm text-slate">
          <Link href="/eu261-calculator" className="font-semibold text-amber-deep underline">{th("eu261Title")}</Link>
        </p>
        <nav aria-label={t("categories.title")} className="mt-6 flex flex-wrap gap-2">
          {byCategory.map(({ cat, items: catItems }) => (
            <a
              key={cat}
              href={`#${cat}`}
              className="inline-flex items-center gap-2 rounded-full border border-mist bg-white px-4 py-2 text-sm font-medium text-ink transition hover:border-amber hover:text-amber-deep focus:outline-none focus:ring-2 focus:ring-amber"
            >
              <span>{t(`categories.${cat}.name`)}</span>
              <span className="rounded-full bg-sand px-2 py-0.5 font-mono text-[11px] text-slate">{catItems.length}</span>
            </a>
          ))}
        </nav>
      </section>

      <div className="mx-auto max-w-6xl scroll-smooth px-4 pb-14">
        <div className="space-y-14">
          {byCategory.map(({ cat, items: catItems }) => (
            <section key={cat} id={cat} className="scroll-mt-24 pt-10">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl font-bold tracking-tight text-ink">{t(`categories.${cat}.name`)}</h2>
                <p className="mt-2 text-sm text-slate">{t(`categories.${cat}.desc`)}</p>
              </div>
              <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {catItems.map(({ meta, content }) => {
                  const photo = meta.heroPhoto ? getPhoto(meta.heroPhoto) : null;
                  return (
                    <Link key={meta.slug} href={`/blog/${meta.slug}`} className="group flex flex-col rounded-2xl border border-mist bg-white p-6 transition hover:border-amber hover:shadow-lg">
                      {photo && photo.url && (
                        <div className="mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl bg-cloud">
                          <img src={`${photo.url}?w=600&h=375&fit=crop&q=75&auto=format`} alt={photoAlt(photo, locale) || content.title} className="h-full w-full object-cover" style={{ objectPosition: photoFocus(photo) }} loading="lazy" />
                        </div>
                      )}
                      <p className="font-mono text-[11px] uppercase tracking-widest text-slate">
                        {fullDate(meta.published, locale)} · {t("minutes", { n: meta.minutes })}
                      </p>
                      <h3 className="font-display mt-2 text-lg font-bold leading-snug text-ink group-hover:text-amber-deep">{stripMarkdownLinks(content.title)}</h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate">{stripMarkdownLinks(content.description)}</p>
                      <p className="mt-4 text-sm font-semibold text-amber-deep">{t("read")}</p>
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
