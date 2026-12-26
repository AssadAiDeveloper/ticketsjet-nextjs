import type { PostMeta, PostContent, PostCategory } from "./types";
export type { PostCategory } from "./types";
export { POST_CATEGORIES } from "./types";

// Registry of post metadata (one per slug).
import { meta as m1 } from "../../content/posts/how-to-find-cheap-flights/meta";
import { meta as m2 } from "../../content/posts/hotel-booking-mistakes/meta";
import { meta as m3 } from "../../content/posts/car-rental-guide/meta";
import { meta as m4 } from "../../content/posts/flight-delay-compensation-eu261/meta";
import { meta as m5 } from "../../content/posts/esim-vs-local-sim-vs-roaming/meta";
import { meta as m6 } from "../../content/posts/schiphol-airport-guide/meta";
import { meta as m7 } from "../../content/posts/baggage-fees-cabin-bag-guide/meta";
import { meta as m8 } from "../../content/posts/train-vs-flight-europe/meta";
import { meta as m9 } from "../../content/posts/multi-city-open-jaw-flights/meta";
import { meta as m10 } from "../../content/posts/first-hour-after-landing/meta";
import { meta as m11 } from "../../content/posts/eu261-flight-delay-compensation/meta";
import { meta as m12 } from "../../content/posts/cancelled-flight-rights-europe/meta";
import { meta as m13 } from "../../content/posts/denied-boarding-overbooking-rights/meta";
import { meta as m14 } from "../../content/posts/lost-delayed-damaged-luggage-what-to-do/meta";
import { meta as m15 } from "../../content/posts/eindhoven-airport-guide/meta";
import { meta as m16 } from "../../content/posts/rotterdam-the-hague-airport-guide/meta";
import { meta as m17 } from "../../content/posts/brussels-airport-from-the-netherlands/meta";
import { meta as m18 } from "../../content/posts/cabin-baggage-rules-avoid-fees/meta";
import { meta as m19 } from "../../content/posts/missed-connection-flight-rights/meta";
import { meta as m20 } from "../../content/posts/power-banks-batteries-on-planes/meta";
import { meta as m21 } from "../../content/posts/liquids-in-hand-luggage-eu/meta";
import { meta as m22 } from "../../content/posts/compare-flight-prices-total-cost/meta";
import { meta as m23 } from "../../content/posts/flight-booking-name-mistake/meta";
import { meta as m24 } from "../../content/posts/online-check-in-vs-airport-check-in/meta";
import { meta as m25 } from "../../content/posts/travel-documents-checklist-europe/meta";
import { meta as m26 } from "../../content/posts/airport-security-tips-faster/meta";
import { meta as m27 } from "../../content/posts/self-transfer-flights-separate-tickets/meta";

export const POST_SLUGS = ["how-to-find-cheap-flights", "hotel-booking-mistakes", "car-rental-guide", "flight-delay-compensation-eu261", "esim-vs-local-sim-vs-roaming", "schiphol-airport-guide", "baggage-fees-cabin-bag-guide", "train-vs-flight-europe", "multi-city-open-jaw-flights", "first-hour-after-landing", "eu261-flight-delay-compensation", "cancelled-flight-rights-europe", "denied-boarding-overbooking-rights", "lost-delayed-damaged-luggage-what-to-do", "eindhoven-airport-guide", "rotterdam-the-hague-airport-guide", "brussels-airport-from-the-netherlands", "cabin-baggage-rules-avoid-fees", "missed-connection-flight-rights", "power-banks-batteries-on-planes", "liquids-in-hand-luggage-eu", "compare-flight-prices-total-cost", "flight-booking-name-mistake", "online-check-in-vs-airport-check-in", "travel-documents-checklist-europe", "airport-security-tips-faster", "self-transfer-flights-separate-tickets"] as const;

export const HOME_SLUGS = ["how-to-find-cheap-flights", "baggage-fees-cabin-bag-guide", "flight-delay-compensation-eu261"] as const;

const METAS: Record<string, PostMeta> = {
  "how-to-find-cheap-flights": m1,
  "hotel-booking-mistakes": m2,
  "car-rental-guide": m3,
  "flight-delay-compensation-eu261": m4,
  "esim-vs-local-sim-vs-roaming": m5,
  "schiphol-airport-guide": m6,
  "baggage-fees-cabin-bag-guide": m7,
  "train-vs-flight-europe": m8,
  "multi-city-open-jaw-flights": m9,
  "first-hour-after-landing": m10,
  "eu261-flight-delay-compensation": m11,
  "cancelled-flight-rights-europe": m12,
  "denied-boarding-overbooking-rights": m13,
  "lost-delayed-damaged-luggage-what-to-do": m14,
  "eindhoven-airport-guide": m15,
  "rotterdam-the-hague-airport-guide": m16,
  "brussels-airport-from-the-netherlands": m17,
  "cabin-baggage-rules-avoid-fees": m18,
  "missed-connection-flight-rights": m19,
  "power-banks-batteries-on-planes": m20,
  "liquids-in-hand-luggage-eu": m21,
  "compare-flight-prices-total-cost": m22,
  "flight-booking-name-mistake": m23,
  "online-check-in-vs-airport-check-in": m24,
  "travel-documents-checklist-europe": m25,
  "airport-security-tips-faster": m26,
  "self-transfer-flights-separate-tickets": m27,
};

// Content registry: slug -> locale -> PostContent
import { content as c1_en } from "../../content/posts/how-to-find-cheap-flights/en";
import { content as c1_ar } from "../../content/posts/how-to-find-cheap-flights/ar";
import { content as c1_nl } from "../../content/posts/how-to-find-cheap-flights/nl";

import { content as c2_en } from "../../content/posts/hotel-booking-mistakes/en";
import { content as c2_ar } from "../../content/posts/hotel-booking-mistakes/ar";
import { content as c2_nl } from "../../content/posts/hotel-booking-mistakes/nl";

import { content as c3_en } from "../../content/posts/car-rental-guide/en";
import { content as c3_ar } from "../../content/posts/car-rental-guide/ar";
import { content as c3_nl } from "../../content/posts/car-rental-guide/nl";

import { content as c4_en } from "../../content/posts/flight-delay-compensation-eu261/en";
import { content as c4_ar } from "../../content/posts/flight-delay-compensation-eu261/ar";
import { content as c4_nl } from "../../content/posts/flight-delay-compensation-eu261/nl";

import { content as c5_en } from "../../content/posts/esim-vs-local-sim-vs-roaming/en";
import { content as c5_ar } from "../../content/posts/esim-vs-local-sim-vs-roaming/ar";
import { content as c5_nl } from "../../content/posts/esim-vs-local-sim-vs-roaming/nl";

import { content as c6_en } from "../../content/posts/schiphol-airport-guide/en";
import { content as c6_ar } from "../../content/posts/schiphol-airport-guide/ar";
import { content as c6_nl } from "../../content/posts/schiphol-airport-guide/nl";

import { content as c7_en } from "../../content/posts/baggage-fees-cabin-bag-guide/en";
import { content as c7_ar } from "../../content/posts/baggage-fees-cabin-bag-guide/ar";
import { content as c7_nl } from "../../content/posts/baggage-fees-cabin-bag-guide/nl";

import { content as c8_en } from "../../content/posts/train-vs-flight-europe/en";
import { content as c8_ar } from "../../content/posts/train-vs-flight-europe/ar";
import { content as c8_nl } from "../../content/posts/train-vs-flight-europe/nl";

import { content as c9_en } from "../../content/posts/multi-city-open-jaw-flights/en";
import { content as c9_ar } from "../../content/posts/multi-city-open-jaw-flights/ar";
import { content as c9_nl } from "../../content/posts/multi-city-open-jaw-flights/nl";

import { content as c10_en } from "../../content/posts/first-hour-after-landing/en";
import { content as c10_ar } from "../../content/posts/first-hour-after-landing/ar";
import { content as c10_nl } from "../../content/posts/first-hour-after-landing/nl";

import { content as c11_en } from "../../content/posts/eu261-flight-delay-compensation/en";
import { content as c11_ar } from "../../content/posts/eu261-flight-delay-compensation/ar";
import { content as c11_nl } from "../../content/posts/eu261-flight-delay-compensation/nl";

import { content as c12_en } from "../../content/posts/cancelled-flight-rights-europe/en";
import { content as c12_ar } from "../../content/posts/cancelled-flight-rights-europe/ar";
import { content as c12_nl } from "../../content/posts/cancelled-flight-rights-europe/nl";

import { content as c13_en } from "../../content/posts/denied-boarding-overbooking-rights/en";
import { content as c13_ar } from "../../content/posts/denied-boarding-overbooking-rights/ar";
import { content as c13_nl } from "../../content/posts/denied-boarding-overbooking-rights/nl";

import { content as c14_en } from "../../content/posts/lost-delayed-damaged-luggage-what-to-do/en";
import { content as c14_ar } from "../../content/posts/lost-delayed-damaged-luggage-what-to-do/ar";
import { content as c14_nl } from "../../content/posts/lost-delayed-damaged-luggage-what-to-do/nl";

import { content as c15_en } from "../../content/posts/eindhoven-airport-guide/en";
import { content as c15_ar } from "../../content/posts/eindhoven-airport-guide/ar";
import { content as c15_nl } from "../../content/posts/eindhoven-airport-guide/nl";

import { content as c16_en } from "../../content/posts/rotterdam-the-hague-airport-guide/en";
import { content as c16_ar } from "../../content/posts/rotterdam-the-hague-airport-guide/ar";
import { content as c16_nl } from "../../content/posts/rotterdam-the-hague-airport-guide/nl";

import { content as c17_en } from "../../content/posts/brussels-airport-from-the-netherlands/en";
import { content as c17_ar } from "../../content/posts/brussels-airport-from-the-netherlands/ar";
import { content as c17_nl } from "../../content/posts/brussels-airport-from-the-netherlands/nl";

import { content as c18_en } from "../../content/posts/cabin-baggage-rules-avoid-fees/en";
import { content as c18_ar } from "../../content/posts/cabin-baggage-rules-avoid-fees/ar";
import { content as c18_nl } from "../../content/posts/cabin-baggage-rules-avoid-fees/nl";

import { content as c19_en } from "../../content/posts/missed-connection-flight-rights/en";
import { content as c19_ar } from "../../content/posts/missed-connection-flight-rights/ar";
import { content as c19_nl } from "../../content/posts/missed-connection-flight-rights/nl";

import { content as c20_en } from "../../content/posts/power-banks-batteries-on-planes/en";
import { content as c20_ar } from "../../content/posts/power-banks-batteries-on-planes/ar";
import { content as c20_nl } from "../../content/posts/power-banks-batteries-on-planes/nl";

import { content as c21_en } from "../../content/posts/liquids-in-hand-luggage-eu/en";
import { content as c21_ar } from "../../content/posts/liquids-in-hand-luggage-eu/ar";
import { content as c21_nl } from "../../content/posts/liquids-in-hand-luggage-eu/nl";

import { content as c22_en } from "../../content/posts/compare-flight-prices-total-cost/en";
import { content as c22_ar } from "../../content/posts/compare-flight-prices-total-cost/ar";
import { content as c22_nl } from "../../content/posts/compare-flight-prices-total-cost/nl";

import { content as c23_en } from "../../content/posts/flight-booking-name-mistake/en";
import { content as c23_ar } from "../../content/posts/flight-booking-name-mistake/ar";
import { content as c23_nl } from "../../content/posts/flight-booking-name-mistake/nl";

import { content as c24_en } from "../../content/posts/online-check-in-vs-airport-check-in/en";
import { content as c24_ar } from "../../content/posts/online-check-in-vs-airport-check-in/ar";
import { content as c24_nl } from "../../content/posts/online-check-in-vs-airport-check-in/nl";

import { content as c25_en } from "../../content/posts/travel-documents-checklist-europe/en";
import { content as c25_ar } from "../../content/posts/travel-documents-checklist-europe/ar";
import { content as c25_nl } from "../../content/posts/travel-documents-checklist-europe/nl";

import { content as c26_en } from "../../content/posts/airport-security-tips-faster/en";
import { content as c26_ar } from "../../content/posts/airport-security-tips-faster/ar";
import { content as c26_nl } from "../../content/posts/airport-security-tips-faster/nl";

import { content as c27_en } from "../../content/posts/self-transfer-flights-separate-tickets/en";
import { content as c27_ar } from "../../content/posts/self-transfer-flights-separate-tickets/ar";
import { content as c27_nl } from "../../content/posts/self-transfer-flights-separate-tickets/nl";
import { content as c3_he } from "../../content/posts/car-rental-guide/he";
import { content as c2_he } from "../../content/posts/hotel-booking-mistakes/he";

import { content as c10_he } from "../../content/posts/first-hour-after-landing/he";
import { content as c1_he } from "../../content/posts/how-to-find-cheap-flights/he";
import { content as c9_he } from "../../content/posts/multi-city-open-jaw-flights/he";
import { content as c5_he } from "../../content/posts/esim-vs-local-sim-vs-roaming/he";
import { content as c8_he } from "../../content/posts/train-vs-flight-europe/he";

import { content as c4_he } from "../../content/posts/flight-delay-compensation-eu261/he";
import { content as c11_he } from "../../content/posts/eu261-flight-delay-compensation/he";
import { content as c12_he } from "../../content/posts/cancelled-flight-rights-europe/he";
import { content as c13_he } from "../../content/posts/denied-boarding-overbooking-rights/he";
import { content as c14_he } from "../../content/posts/lost-delayed-damaged-luggage-what-to-do/he";

import { content as c6_he } from "../../content/posts/schiphol-airport-guide/he";
import { content as c7_he } from "../../content/posts/baggage-fees-cabin-bag-guide/he";
import { content as c15_he } from "../../content/posts/eindhoven-airport-guide/he";
import { content as c16_he } from "../../content/posts/rotterdam-the-hague-airport-guide/he";
import { content as c17_he } from "../../content/posts/brussels-airport-from-the-netherlands/he";
import { content as c18_he } from "../../content/posts/cabin-baggage-rules-avoid-fees/he";

import { content as c19_he } from "../../content/posts/missed-connection-flight-rights/he";
import { content as c20_he } from "../../content/posts/power-banks-batteries-on-planes/he";
import { content as c21_he } from "../../content/posts/liquids-in-hand-luggage-eu/he";
import { content as c22_he } from "../../content/posts/compare-flight-prices-total-cost/he";
import { content as c23_he } from "../../content/posts/flight-booking-name-mistake/he";
import { content as c24_he } from "../../content/posts/online-check-in-vs-airport-check-in/he";
import { content as c25_he } from "../../content/posts/travel-documents-checklist-europe/he";
import { content as c26_he } from "../../content/posts/airport-security-tips-faster/he";
import { content as c27_he } from "../../content/posts/self-transfer-flights-separate-tickets/he";


const CONTENT: Record<string, Record<string, PostContent>> = {
  "how-to-find-cheap-flights": { en: c1_en, ar: c1_ar, nl: c1_nl, he: c1_he },
  "hotel-booking-mistakes": { en: c2_en, ar: c2_ar, nl: c2_nl, he: c2_he },
  "car-rental-guide": { en: c3_en, ar: c3_ar, nl: c3_nl, he: c3_he },
  "flight-delay-compensation-eu261": { en: c4_en, ar: c4_ar, nl: c4_nl, he: c4_he },
  "esim-vs-local-sim-vs-roaming": { en: c5_en, ar: c5_ar, nl: c5_nl, he: c5_he },
  "schiphol-airport-guide": { en: c6_en, ar: c6_ar, nl: c6_nl, he: c6_he },
  "baggage-fees-cabin-bag-guide": { en: c7_en, ar: c7_ar, nl: c7_nl, he: c7_he },
  "train-vs-flight-europe": { en: c8_en, ar: c8_ar, nl: c8_nl, he: c8_he },
  "multi-city-open-jaw-flights": { en: c9_en, ar: c9_ar, nl: c9_nl, he: c9_he },
  "first-hour-after-landing": { en: c10_en, ar: c10_ar, nl: c10_nl, he: c10_he },
  "eu261-flight-delay-compensation": { en: c11_en, ar: c11_ar, nl: c11_nl, he: c11_he },
  "cancelled-flight-rights-europe": { en: c12_en, ar: c12_ar, nl: c12_nl, he: c12_he },
  "denied-boarding-overbooking-rights": { en: c13_en, ar: c13_ar, nl: c13_nl, he: c13_he },
  "lost-delayed-damaged-luggage-what-to-do": { en: c14_en, ar: c14_ar, nl: c14_nl, he: c14_he },
  "eindhoven-airport-guide": { en: c15_en, ar: c15_ar, nl: c15_nl, he: c15_he },
  "rotterdam-the-hague-airport-guide": { en: c16_en, ar: c16_ar, nl: c16_nl, he: c16_he },
  "brussels-airport-from-the-netherlands": { en: c17_en, ar: c17_ar, nl: c17_nl, he: c17_he },
  "cabin-baggage-rules-avoid-fees": { en: c18_en, ar: c18_ar, nl: c18_nl, he: c18_he },
  "missed-connection-flight-rights": { en: c19_en, ar: c19_ar, nl: c19_nl, he: c19_he },
  "power-banks-batteries-on-planes": { en: c20_en, ar: c20_ar, nl: c20_nl, he: c20_he },
  "liquids-in-hand-luggage-eu": { en: c21_en, ar: c21_ar, nl: c21_nl, he: c21_he },
  "compare-flight-prices-total-cost": { en: c22_en, ar: c22_ar, nl: c22_nl, he: c22_he },
  "flight-booking-name-mistake": { en: c23_en, ar: c23_ar, nl: c23_nl, he: c23_he },
  "online-check-in-vs-airport-check-in": { en: c24_en, ar: c24_ar, nl: c24_nl, he: c24_he },
  "travel-documents-checklist-europe": { en: c25_en, ar: c25_ar, nl: c25_nl, he: c25_he },
  "airport-security-tips-faster": { en: c26_en, ar: c26_ar, nl: c26_nl, he: c26_he },
  "self-transfer-flights-separate-tickets": { en: c27_en, ar: c27_ar, nl: c27_nl, he: c27_he },
};

export function allPosts() {
  return Object.values(METAS).sort((a, b) => (a.published < b.published ? 1 : -1));
}

export function postsByCategory(category: PostCategory) {
  return allPosts().filter((p) => p.category === category);
}

export function getPostMeta(slug: string): PostMeta | undefined {
  return METAS[slug];
}

export function getPostContent(slug: string, locale: string): { content: PostContent; locale: string } {
  const map = CONTENT[slug];
  if (!map) return { content: {} as PostContent, locale: "en" };
  if (map[locale]) return { content: map[locale], locale };
  return { content: map.en, locale: "en" };
}

export function localesForPost(slug: string): string[] {
  const map = CONTENT[slug];
  return map ? Object.keys(map) : ["en"];
}
