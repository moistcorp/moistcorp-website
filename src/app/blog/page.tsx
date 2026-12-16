import type { Metadata } from "next";
import { ReadingList } from "@/components/Journal";

const title = "Clothing manufacturing guides for brands | Moist Corp";
const description = "Practical guides to finding a garment manufacturer in India, planning your first order, choosing T-shirt fabrics and managing inventory.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/blog", types: { "application/rss+xml": "/feed.xml" } },
  openGraph: { title, description, url: "/blog", type: "website", images: ["/factory-6.jpeg"] },
  twitter: { title, description, card: "summary_large_image", images: ["/factory-6.jpeg"] },
};

export default function BlogPage() {
  return <main id="main-content" className="journal-index">
    <header><h1>Clothing manufacturing guides</h1>
      <p>Plan your first production run with costing examples, sample checklists and lessons from Moist Corp’s work in India.</p>
    </header>
    <ReadingList all />
    <a className="feed-link" href="/feed.xml">Subscribe via RSS</a>
  </main>;
}
