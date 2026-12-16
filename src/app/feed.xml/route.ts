import { articles, journalPath, site } from "@/lib/journal";

export const dynamic = "force-static";
function escapeXml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function GET() {
  const items = articles.map(article => {
    const url = site + journalPath(article);
    return `<item>
      <title>${escapeXml(article.title)}</title>
      <link>${url}</link><guid>${url}</guid>
      <description>${escapeXml(article.description)}</description>
      <category>${escapeXml(article.category)}</category>
      <pubDate>${new Date(article.date).toUTCString()}</pubDate>
    </item>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Moist Corp Journal</title><link>${site}/blog</link>
    <description>Apparel manufacturing guides for clothing brands</description>
    <atom:link href="${site}/feed.xml" rel="self" type="application/rss+xml"/>
    <language>en-IN</language>${items.join("\n")}
  </channel>
</rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
