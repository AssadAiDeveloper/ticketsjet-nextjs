export type Block =
  | { t: "p"; text: string }
  | { t: "h2" | "h3"; text: string; id?: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "callout"; title?: string; text: string }
  | { t: "image"; src: string; alt: string; caption?: string; credit?: string };

export type PostCategory = "airports" | "rules" | "rights" | "tips";

export const POST_CATEGORIES: PostCategory[] = ["tips", "rules", "rights", "airports"];

export type PostMeta = {
  slug: string;
  category: PostCategory;
  published: string;
  updated?: string;
  minutes: number;
  image?: { src: string; alt: string };
  heroPhoto?: string;
  related?: string[];
};

export type PostContent = {
  title: string;
  description: string;
  blocks: Block[];
  faq?: { q: string; a: string }[];
};
