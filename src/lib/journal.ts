import { fieldGuides } from "./field-guides";
import type { Metadata } from "next";
import { caseStudies } from "./case-studies";

const campaign = (slug: string) => caseStudies.find(study => study.slug === slug)!.images[0];

export const guides = [
  {
    id: "MC-INT-003",
    slug: "how-to-choose-clothing-manufacturer-india",
    title: "How to choose a clothing manufacturer in India",
    category: "Sourcing",
    description: "Use a sample enquiry, a quote comparison checklist and a fit approval process to choose an Indian garment factory for your first collection.",
    image: { src: "/factory-6.jpeg", alt: "Screen printing equipment on the Moist Corp factory floor" },
    date: "2026-12-16",
  },
  {
    id: "MC-INT-004",
    slug: "clothing-moq-100-piece-production-run",
    title: "What does a 100-piece MOQ mean for a clothing brand?",
    category: "Order planning",
    description: "Plan a 100-piece clothing order with a worked size split, a two-colour example and questions to ask before approving production.",
    image: campaign("grantiro"),
    date: "2026-12-16",
  },
  {
    id: "MC-INT-005",
    slug: "t-shirt-gsm-fabric-weight-guide",
    title: "How to choose T-shirt GSM for your clothing brand",
    category: "Fabric",
    description: "Compare 180, 220 and 260 GSM T-shirt fabrics, check the fit after washing and see why Moist Corp used 260 GSM French terry for Alienkind.",
    image: campaign("alienkind"),
    date: "2026-12-16",
  },
  ...fieldGuides,
] as const;

export const inventory = {
  id: "MC-INT-001", slug: "inventory-financial-risk-apparel-brands",
  title: "Why Inventory Is One of the Biggest Financial Risks for Apparel Brands",
  category: "Supply chain", date: "2026-06-08",
  description: "How production schedules affect inventory commitments and the risk of unsold stock.",
};

export const supplyChain = {
  id: "MC-INT-002", slug: "ai-supply-chain-apparel-manufacturing",
  title: "Why AI Is Exposing the Broken Supply Chain Model in Apparel Manufacturing",
  category: "Manufacturing", date: "2026-06-08",
  description: "How forecasting, sourcing and manufacturing decisions affect a brand’s ability to respond to demand.",
};

export const articles = [...guides, inventory, supplyChain];
export type Article = typeof articles[number];
export const site = "https://moistcorp.com";
export const organizationId = site + "/#organization";
export const journalPath = (article: Article) => "/blog/" + article.slug;

export function articleMetadata(article: Article): Metadata {
  const { title, description, date } = article;
  const url = journalPath(article);
  const images = ["image" in article ? article.image.src : "/factory-6.jpeg"];
  return {
    title: title + " | Moist Corp", description, alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", siteName: "Moist Corp", locale: "en_IN", publishedTime: date, images },
    twitter: { title, description, card: "summary_large_image", images },
  };
}
