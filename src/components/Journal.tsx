import Link from "next/link";
import { articles, guides, journalPath, organizationId, site, type Article } from "@/lib/journal";

export function ArticleData({ article }: { article: Article }) {
  const url = site + journalPath(article);
  const organization = { "@type": "Organization", "@id": organizationId, name: "Moist Corp", url: site };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting", "@id": url + "#article", url, mainEntityOfPage: url,
        headline: article.title, description: article.description, datePublished: article.date,
        articleSection: article.category, identifier: article.id, inLanguage: "en-IN",
        author: organization, publisher: organization,
        image: "image" in article ? site + article.image.src : undefined,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site },
          { "@type": "ListItem", position: 2, name: "Journal", item: site + "/blog" },
          { "@type": "ListItem", position: 3, name: article.title, item: url },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function ReadingList({ current, all = false }: { current?: string; all?: boolean }) {
  const category = articles.find(post => post.id === current)?.category;
  const posts = all ? articles : guides.filter(post => post.id !== current)
    .sort((a,b) => Number(b.category === category) - Number(a.category === category)).slice(0,3);
  return (
    <section className="reading-list" aria-label="Manufacturing guides">
      {!all && <div className="reading-heading">
        <h2>{current ? "Related guides" : "Manufacturing guides"}</h2>
        <Link href="/blog">All articles</Link>
      </div>}
      {posts.map(post => (
        <Link key={post.id} href={journalPath(post)} className="reading-entry">
          <span>{post.category}</span>
          <div>
            {all ? <h2>{post.title}</h2> : <h3>{post.title}</h3>}
            {all && <p>{post.description}</p>}
          </div>
          <span aria-hidden="true">→</span>
        </Link>
      ))}
    </section>
  );
}
