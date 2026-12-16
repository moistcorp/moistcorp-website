import { ProductLinks } from "@/components/Discovery";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProjectCTA } from "@/components/System";
import { collections } from "@/lib/collections";


export const metadata: Metadata = {
  title: "Apparel Products We Manufacture | Moist Corp",
  description: "Explore T-shirts, hoodies, sweatshirts, cargo pants, shorts, tote bags and waffle full sleeves manufactured by Moist Corp.",
  alternates: { canonical: "/products" },
  openGraph: { title: "Apparel Products | Moist Corp", description: "Explore product categories, fabrics, fits, construction and finishing options.", url: "/products", images: ["/products/sweatshirt-4.webp"], type: "website" },
};

export default function ProductsPage(){return <main id="main-content">
  <section className="section"><div className="container">
    <header className="collection-heading"><h1>Collections</h1><p>Browse everyday clothing, activewear and bags.</p></header>
    <div className="collection-catalogue department-list">{collections.map(collection => <Link href={`/collections/${collection.slug}`} key={collection.slug} className="collection-product">
      <div className="collection-product-image"><Image src={collection.image} alt={collection.name} fill sizes="(max-width: 760px) 40vw, 33vw" /></div>
      <div className="collection-product-copy"><h2>{collection.name}</h2><p>{collection.description}</p></div>
    </Link>)}</div>
    <ProductLinks />
  </div></section>
  <ProjectCTA />
</main>}
