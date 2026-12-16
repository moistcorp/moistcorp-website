import Link from "next/link";
import { products } from "@/lib/products";
import { articles, journalPath, organizationId, site } from "@/lib/journal";
import { services, servicePath } from "@/lib/services";

export function SearchData({ name, description, path, image, parent, href, type = "Service" }: {
  name: string; description: string; path: string; image: string; parent: string; href: string;
  type?: "Service" | "Article" | "CollectionPage";
}) {
  const url = site + path;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type, name, description, url, image: site + image,
        ...(type === "Service"
          ? { provider: { "@id": organizationId }, serviceType: name, areaServed: "Worldwide" }
          : { publisher: { "@id": organizationId }, ...(type === "Article" && { headline: name, author: { "@id": organizationId } }) }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [["Home", site], [parent, site + href], [name, url]].map(([label, item], i) =>
          ({ "@type": "ListItem", position: i + 1, name: label, item })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function ProductLinks({ department }: { department?: string }) {
  const visible = products.filter(({ slug }) => {
    if (department === "bags") return slug === "tote-bags";
    if (department === "active") return ["shorts", "t-shirts"].includes(slug);
    return !department || slug !== "tote-bags";
  });
  return <section className="discover">
    <h2>Explore by product</h2>
    <div className="discover-grid">{visible.map(product =>
      <Link key={product.slug} href={`/products/${product.slug}`}>{product.name}<span aria-hidden="true">→</span></Link>
    )}</div>
  </section>;
}

export function ServiceLinks() {
  return <section className="discover">
    <h2>Manufacturing services</h2>
    <div className="discover-grid">{services.map(service =>
      <Link key={service.slug} href={servicePath(service.slug)}>{service.title}<span aria-hidden="true">→</span></Link>
    )}</div>
  </section>;
}

export function ProductionFacts() {
  return <dl className="production-facts">
    <div><dt>Minimum order</dt><dd>100 units per style</dd></div>
    <div><dt>Sample development</dt><dd>Within 72 hours</dd></div>
    <div><dt>Production</dt><dd>Under 30 days</dd></div>
  </dl>;
}

export function ProjectLinks({ product, guide, service }: { product?: string; guide?: string; service?: string }) {
  const article = articles.find(item => item.slug === guide);
  const style = products.find(item => item.slug === product);
  const capability = services.find(item => item.slug === service);
  return <nav className="project-links" aria-label="Related resources">
    {style && <Link href={`/products/${style.slug}`}>{style.name} · Fabric and fit options</Link>}
    {capability && <Link href={servicePath(capability.slug)}>{capability.title}</Link>}
    {article && <Link href={journalPath(article)}>{article.title}</Link>}
  </nav>;
}
