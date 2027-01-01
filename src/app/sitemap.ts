import { services, servicePath } from "@/lib/services";
import { articles, journalPath, site } from "@/lib/journal";
import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/case-studies";
import { collections } from "@/lib/collections";
import { products } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const productPages = products.map(({ slug }) => ({ url: `https://moistcorp.com/products/${slug}`, lastModified: "2026-12-16", priority: 0.7 }));
  return [
    { url: "https://moistcorp.com/", lastModified: "2026-12-30", priority: 1.0 },
    { url: "https://moistcorp.com/about", lastModified: "2026-12-16", priority: 0.8 },
    { url: "https://moistcorp.com/capabilities", lastModified: "2026-12-30", priority: 0.8 },
    { url: "https://moistcorp.com/products", lastModified: "2026-12-16", priority: 0.9 },
    ...productPages,
    ...services.map(({ slug }) => ({ url: site + servicePath(slug), lastModified: ["clothing-manufacturer-india", "streetwear", "activewear"].includes(slug) ? "2026-12-30" : "2026-12-16" })),
    ...collections.map(({ slug }) => ({ url: `https://moistcorp.com/collections/${slug}`, priority: 0.8 })),
    { url: "https://moistcorp.com/infrastructure", lastModified: "2026-12-16", priority: 0.8 },
    { url: "https://moistcorp.com/case-studies", lastModified: "2026-12-30", priority: 0.8 },
    ...caseStudies.map(({ slug }) => ({ url: `https://moistcorp.com/case-studies/${slug}`, lastModified: slug === "alienkind" ? "2027-01-01" : "2026-12-30", priority: 0.7 })),
    { url: "https://moistcorp.com/contact", lastModified: "2026-12-16", priority: 0.7 },
    { url: site + "/blog", lastModified: "2026-12-16" },
    ...articles.map(article => ({ url: site + journalPath(article), lastModified: "image" in article ? article.date : "2026-12-16" })),
  ];
}
