import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { getPostMeta, getPostContent, localesForPost } from "@/lib/blog";
import { SITE, AUTHOR } from "@/lib/config";
import AdSlot from "@/components/AdSlot";
import Faq from "@/components/Faq";
import PostBody from "@/components/PostBody";
import { renderInline, stripMarkdownLinks } from "@/lib/blog/inline";
import { alternatesFor } from "@/lib/i18nPages";
import { fullDate } from "@/lib/format";
import { isIndexed } from "@/lib/seo";
import { getPhoto, unsplashSized } from "@/lib/destinationPhotos";

export const revalidate = 86400;

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  const slugs = ["how-to-find-cheap-flights", "hotel-booking-mistakes", "car-rental-guide"];
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const meta = getPostMeta(slug);
  if (!meta) return {};
  const { content, locale: actualLocale } = getPostContent(slug, locale);
  const title = stripMarkdownLinks(content.title);
  const description = stripMarkdownLinks(content.description);
  const isFallback = actualLocale !== locale;
  const prefix = locale === "en" ? "" : `/${locale}`;
  const locs = localesForPost(slug);
  const photo = meta.heroPhoto ? getPhoto(meta.heroPhoto) : null;
  const languages = Object.fromEntries(locs.map((l) => [l, l === "en" ? `/blog/${slug}` : `/${l}/blog/${slug}`]));
  languages["x-default"] = `/blog/${slug}`;
  return {
    title,
    description,
    alternates: isFallback
      ? { canonical: `/${actualLocale === "en" ? "" : actualLocale + "/"}blog/${slug}`.replace("//", "/"), languages }
      : { canonical: `/${locale === "en" ? "" : locale + "/"}blog/${slug}`.replace("//", "/"), languages },
    robots: isFallback ? { index: false, follow: true } : undefined,
    openGraph: { type: "article", title, description, publishedTime: meta.published, modifiedTime: meta.updated ?? meta.published, images: photo && photo.url ? [{ url: unsplashSized(photo.url, 1200, 630), width: 1200, height: 630, alt: photo.alt || title }] : (meta.image ? [meta.image.src] : [`${prefix}/opengraph-image`]) },
    twitter: { card: "summary_large_image", title, description, images: photo && photo.url ? [unsplashSized(photo.url, 1200, 630)] : undefined },
  };
}

export default async function PostPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const meta = getPostMeta(slug);
  if (!meta) notFound();

  const { content, locale: actualLocale } = getPostContent(slug, locale);
  const t = await getTranslations("blog");
  const photo = meta.heroPhoto ? getPhoto(meta.heroPhoto) : null;
  const title = content.title;
  const description = content.description;
  const prefix = locale === "en" ? "" : `/${locale}`;
  const canonicalPrefix = actualLocale === "en" ? "" : `/${actualLocale}`;
  const isEu261Article = ["flight-delay-compensation-eu261", "eu261-flight-delay-compensation", "cancelled-flight-rights-europe", "denied-boarding-overbooking-rights"].includes(slug);
  const calcLinks = locale === "nl"
    ? { top: "Bereken of je recht hebt op vergoeding met onze EU261-rekenmachine", bottom: "Check direct je mogelijke vergoeding met onze EU261-rekenmachine" }
    : locale === "ar"
      ? { top: "احسب ما إذا كان لك حق في تعويض باستخدام حاسبة EU261", bottom: "تحقق من تعويضك المحتمل باستخدام حاسبة EU261" }
      : { top: "Check if you qualify with our EU261 calculator", bottom: "Check your possible compensation with our EU261 calculator" };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    inLanguage: actualLocale,
    datePublished: meta.published,
    dateModified: meta.updated ?? meta.published,
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
    mainEntityOfPage: `${SITE.url}${canonicalPrefix}/blog/${slug}`,
    ...(photo && photo.url ? { image: unsplashSized(photo.url, 1600) } : (meta.image ? { image: meta.image.src } : {})),
  };
  const faqLd = content.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: content.faq.map((f) => ({ "@type": "Question", name: stripMarkdownLinks(f.q), acceptedAnswer: { "@type": "Answer", text: stripMarkdownLinks(f.a) } })),
      }
    : null;

  const relatedSlugs = meta.related && meta.related.length ? meta.related : (await import("@/lib/blog")).allPosts().filter((p) => p.slug !== slug).slice(0, 2).map((p) => p.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}${prefix}` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}${prefix}/blog` },
          { "@type": "ListItem", position: 3, name: title, item: `${SITE.url}${prefix}/blog/${slug}` },
        ],
      }) }} />
      <article className="mx-auto max-w-3xl px-4 py-14">
        {meta.image && (
          <img src={meta.image.src} alt={meta.image.alt} width={1200} height={630} className="mb-6 w-full rounded-2xl" loading="eager" />
        )}
        <p className="font-mono text-[11px] uppercase tracking-widest text-slate">
          {fullDate(meta.published, locale)}
          {meta.updated && ` · ${t("updated", { date: fullDate(meta.updated, locale) })}`}
          {" · "}
          {t("minutes", { n: meta.minutes })}
        </p>
        <h1 className="font-display mt-3 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 text-lg text-slate">{description}</p>
        {photo && photo.url && (
          <figure className="my-6">
            <Image
              src={`${photo.url}?w=1600&q=80&auto=format&fit=crop`}
              alt={photo.alt || title}
              width={photo.width || 1600}
              height={photo.height || 900}
              sizes="(min-width: 768px) 768px, 50vw"
              priority
              fetchPriority="high"
              decoding="sync"
              quality={70}
              className="w-full rounded-2xl"
              style={{ backgroundColor: photo.color || undefined }}
            />
            {photo.author && (
              <figcaption className="mt-2 text-xs text-slate">
                Photo:{" "}
                <a href={photo.authorUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-amber-deep">
                  {photo.author}
                </a>{" "}
                on Unsplash
              </figcaption>
            )}
          </figure>
        )}
        {isEu261Article && (
          <p className="my-6 rounded-2xl border border-amber/30 bg-amber/10 p-4 text-sm">
            <Link href="/eu261-calculator" className="font-semibold text-amber-deep underline">{calcLinks.top}</Link>
          </p>
        )}
        <PostBody blocks={content.blocks} />
        {content.faq && content.faq.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-2xl font-bold text-ink">{t("faqTitle")}</h2>
            <div className="mt-4"><Faq items={content.faq.map((f) => ({ q: stripMarkdownLinks(f.q), a: renderInline(f.a) }))} /></div>
          </section>
        )}
        <AdSlot slot="6666666666" className="my-10 !px-0" />
        <div className="mt-10 rounded-2xl bg-cloud p-6">
          <p className="font-display text-lg font-bold text-ink">{t("authorName")}</p>
          <p className="mt-2 text-xs text-slate">
            {t("contactLine")}{" "}
            <Link href="/contact" className="font-semibold text-amber-deep underline">{t("contactLink")}</Link>
          </p>
        </div>
        <p className="mt-6 text-xs text-slate">
          {t("affiliateLine")}{" "}
          <Link href="/affiliate-disclosure" className="font-semibold text-amber-deep underline">{t("affiliateLink")}</Link>
        </p>
        {isEu261Article && (
          <p className="mt-4 text-sm">
            <Link href="/eu261-calculator" className="font-semibold text-amber-deep underline">{calcLinks.bottom}</Link>
          </p>
        )}
        {relatedSlugs.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-2xl font-bold text-ink">{t("relatedTitle")}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {relatedSlugs.map((rs) => {
                const rm = getPostMeta(rs);
                if (!rm) return null;
                const rc = getPostContent(rs, locale).content;
                return (
                  <Link key={rs} href={`/blog/${rs}`} className="group rounded-2xl border border-mist bg-white p-5 transition hover:border-amber">
                    <p className="font-display text-base font-bold text-ink group-hover:text-amber-deep">{rc.title}</p>
                    <p className="mt-2 text-xs text-slate">{rc.description}</p>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
        <div className="mt-10 rounded-2xl bg-ink p-7 text-white">
          <h2 className="font-display text-xl font-bold">{t("ctaTitle")}</h2>
          <p className="mt-2 text-sm text-white/70">{t("ctaText")}</p>
          <Link href="/flights" className="mt-5 inline-block rounded-xl bg-amber px-6 py-3 text-sm font-bold text-ink hover:bg-amber-deep">
            {t("ctaBtn")}
          </Link>
        </div>
      </article>
    </>
  );
}
