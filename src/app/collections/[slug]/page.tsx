import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CollectionCatalogue from "@/components/CollectionCatalogue";
import { ProjectCTA } from "@/components/System";
import { collections } from "@/lib/collections";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return collections.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const collection = collections.find(item => item.slug === slug);
  if (!collection) return {};
  const title = `${collection.name} Collection | Moist Corp`;
  const preview = { title, description: collection.description, images: [collection.image] };
  return {
    title,
    openGraph: { ...preview, type: "website", url: `/collections/${slug}` },
    twitter: { ...preview, card: "summary_large_image" },
    description: collection.description,
    alternates: { canonical: `/collections/${slug}` },
  };
}

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  if (!collections.some(item => item.slug === slug)) notFound();
  return <main id="main-content"><CollectionCatalogue slug={slug} /><ProjectCTA /></main>;
}
