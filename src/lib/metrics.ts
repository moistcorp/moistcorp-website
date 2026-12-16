import sitemap from "@/app/sitemap";
import { sources, type Source } from "./attribution";

const pages = new Set(sitemap().map(row => new URL(row.url).pathname));

export function knownPage(page: unknown) {
  return typeof page === "string" && pages.has(page) ? page : undefined;
}

export function knownSource(value: unknown) {
  return sources.includes(value as Source) ? value as Source : undefined;
}

export function enquirySource(input: unknown) {
  if (!input || typeof input !== "object") return;
  const info = input as Record<string, unknown>;
  const source = knownSource(info.source);
  if (source) return { source, landing: knownPage(info.landing), previous: knownPage(info.previous) };
}
