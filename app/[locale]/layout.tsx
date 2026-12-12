import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Bricolage_Grotesque, IBM_Plex_Mono, IBM_Plex_Sans_Arabic, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { alternatesFor } from "@/lib/i18nPages";
import { robotsFor } from "@/lib/seo";
import UntranslatedGuard from "@/components/UntranslatedGuard";
import { LOCALES, isLocale } from "@/i18n/routing";
import { CurrencyProvider } from "@/components/CurrencyProvider";
import HtmlLang from "@/components/HtmlLang";
import AdSenseLoader from "@/components/AdSenseLoader";
import PartnerRedirect from "@/components/PartnerRedirect";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnalyticsEvents from "@/components/AnalyticsEvents";
import { SITE } from "@/lib/config";
import "../globals.css";

const fontDisplay = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", variable: "--font-display-next" });
const fontBody = Inter({ subsets: ["latin"], display: "swap", variable: "--font-body-next" });
const fontMono = IBM_Plex_Mono({ subsets: ["latin"], display: "swap", weight: ["400", "500", "600"], variable: "--font-mono-next" });
const fontArabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], display: "swap", weight: ["400", "500", "600", "700"], variable: "--font-arabic-next" });

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const title = `${SITE.name} - ${t("tagline")}`;
  return {
    metadataBase: new URL(SITE.url),
    title: { default: title, template: `%s - ${SITE.name}` },
    description: t("description"),
    keywords: ["cheap flights", "flight comparison", "hotel deals", "car rental", "travel search engine"],
    alternates: alternatesFor(locale, "/"),
    openGraph: { type: "website", siteName: SITE.name, title, description: t("description"), locale: locale === "ar" ? "ar_AR" : locale === "nl" ? "nl_NL" : locale === "he" ? "he_IL" : "en_US" },
    other: { "google-adsense-account": "ca-pub-6572349186702622" },
    twitter: { card: "summary_large_image", title, description: t("description") },
    robots: robotsFor(locale) ?? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  };
}

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  alternateName: "TicketsJet Flights",
  url: SITE.url,
  email: SITE.email,
  logo: `${SITE.url}/icon-512.png`,
  description: SITE.description,
  slogan: "Compare cheap flights and car rentals",
  knowsAbout: ["cheap flights", "flight comparison", "car rental", "flight delay compensation"],
  sameAs: ["https://www.facebook.com/profile.php?id=61565939300853", "https://www.instagram.com/ticketsjet/", "https://www.linkedin.com/company/ticketsjet/"],
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: SITE.email },
};

function siteJsonLd(locale: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    alternateName: ["TicketsJet Flights", "TicketsJet.com"],
    url: SITE.url,
    description: SITE.description,
    inLanguage: locale,
  };
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  return (
    <html lang={locale} dir={locale === "ar" || locale === "fa" || locale === "he" ? "rtl" : "ltr"} className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable} ${fontArabic.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd(locale)) }} />
      </head>
      <body suppressHydrationWarning>
        <Analytics />
        <AnalyticsEvents />
        <HtmlLang locale={locale} />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <CurrencyProvider>
            <AdSenseLoader />
            <Header />
            <main><UntranslatedGuard>{children}</UntranslatedGuard></main>
            <Footer />
            <PartnerRedirect />
          </CurrencyProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
