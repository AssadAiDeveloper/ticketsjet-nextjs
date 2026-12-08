import React from "react";
import { Link } from "@/i18n/navigation";

const LOCALE_PREFIX = /^\/(en|nl|ar|de|fr|es|it|pt|ru|pl|tr|fa|he)(\/|$)/;

export function stripMarkdownLinks(text: string): string {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");
}

function normalizeHref(href: string): string {
  // If content already contains a locale prefix, strip it so next-intl Link can localize correctly.
  const m = href.match(LOCALE_PREFIX);
  if (!m) return href;
  const rest = href.slice(m[1].length + 1); // remove "/{locale}"
  return rest === "" ? "/" : rest;
}

export function renderInline(text: string): React.ReactNode {
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  const out: React.ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let k = 0;
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) out.push(text.slice(last, match.index));
    const label = match[1];
    const href = match[2];
    if (href.startsWith("/")) {
      out.push(
        <Link key={k++} href={normalizeHref(href)} className="font-semibold text-amber-deep underline">
          {label}
        </Link>
      );
    } else {
      // Non-internal links stay plain text (label only would lose info; keep original)
      out.push(match[0]);
    }
    last = match.index + match[0].length;
  }
  if (last === 0) return text;
  if (last < text.length) out.push(text.slice(last));
  return out;
}
