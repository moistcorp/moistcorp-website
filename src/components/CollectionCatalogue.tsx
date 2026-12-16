import { ProductLinks, SearchData } from "./Discovery";
import Image from "next/image";
import Link from "next/link";
import { collections } from "@/lib/collections";
import { collectionProducts } from "@/lib/collection-products";

export default function CollectionCatalogue({ slug }: { slug: string }) {
  const collection = collections.find(item => item.slug === slug)!;
  const products = collectionProducts.filter(product => product.department === slug);

  return <section className="section collection-section"><div className="container">
    <SearchData type="CollectionPage" name={collection.name} description={collection.description} image={collection.image} path={`/collections/${slug}`} parent="Collections" href="/products" />
    <nav className="collection-tabs" aria-label="Collections">
      <Link href="/products">All collections</Link>
      {collections.map(item => <Link key={item.slug} href={`/collections/${item.slug}`} aria-current={item.slug === slug ? "page" : undefined}>{item.name}</Link>)}
    </nav>
    <header className="collection-heading"><h1>{collection.name}</h1><p>{collection.description}</p><span>{products.length} {products.length === 1 ? "style" : "styles"}</span></header>
    <div className="collection-catalogue">{products.map(product => <Link href={`/contact?product=${encodeURIComponent(product.name)}`} key={product.slug} className="collection-product">
      <div className="collection-product-image"><Image src={product.image} alt={product.name} fill sizes="(max-width: 760px) 50vw, 33vw" /></div>
      <div className="collection-product-copy"><h2>{product.name}</h2><p>Enquire about this style ↗</p></div>
    </Link>)}</div>
    <ProductLinks department={slug} />
  </div></section>;
}
