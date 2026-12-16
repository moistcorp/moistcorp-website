import { ProductionFacts, ProjectLinks, SearchData } from "@/components/Discovery";
import { briefs } from "@/lib/product-briefs";
import type { Metadata } from "next";
import Image from "next/image";
import { PageTrail } from "@/components/Astryx";
import { notFound } from "next/navigation";
import { ArrowLink, ProjectCTA, SectionHeader } from "@/components/System";
import { getProduct, products } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const title = briefs[slug].title + " | Moist Corp";
  const description = `${product.summary} Order from 100 units per style. Production takes under 30 days.`;
  return {
    title,
    description,
    alternates: { canonical: `/products/${product.slug}` },
    twitter: { title, description, card: "summary_large_image", images: [product.images[0]] },
    openGraph: { title, description, url: `/products/${product.slug}`, images: [product.images[0]], type: "website" },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const brief = briefs[slug];
  const specifications = [
    ["Fabric options", product.fabric],
    ["Fit options", product.fit],
    ["Construction", product.construction],
    ["Finishing + quality", product.finishing],
    ["Customisation", product.customisation],
  ] as const;

  return <main id="main-content" className="product-detail-page">
    <SearchData name={brief.title} description={product.summary} path={`/products/${slug}`} image={product.images[0]} parent="Collections" href="/products" />
    <section className="product-detail-hero grid-light"><div className="container">
      <div className="product-breadcrumb"><PageTrail parent="Collections" href="/products" current={product.name} /></div>
      <div className="product-detail-hero-grid"><div><h1>{product.name}</h1><p>{product.summary}</p><div className="button-row"><ArrowLink href={`/contact?product=${encodeURIComponent(product.name)}`}>Enquire about this style</ArrowLink><ArrowLink href="/products" secondary>All collections</ArrowLink></div></div><div className="product-detail-image"><Image src={product.images[0]} alt={`${product.name} manufacturing example`} fill preload sizes="(max-width: 760px) 100vw, 48vw" /></div></div>
    </div></section>
    <div className="container"><ProductionFacts /></div>
    <section className="section product-specifications"><div className="container"><SectionHeader title="Fabric, fit and finish" copy="Each program is developed against the brand's tech pack, target fit, material direction and performance requirements." />
      <div className="product-spec-layout"><div className="product-spec-image"><Image src={product.images[1]} alt={`${product.name} fabric and construction detail`} fill sizes="(max-width: 760px) 100vw, 42vw" /></div><dl className="product-spec-list">{specifications.map(([label, values], index) => <div key={label}><dt><span>0{index + 1}</span>{label}</dt><dd>{values.map((value) => <span key={value}>{value}</span>)}</dd></div>)}</dl></div>
      <p className="product-spec-note">The options shown are a development starting point. Final fabric, measurements, construction, trims and finishing are confirmed through sampling and approved specifications.</p>
    </div></section>
    {product.variants && product.variantSection && <section className="section product-variants"><div className="container"><SectionHeader title={product.variantSection.title} copy={product.variantSection.copy} /><div className="product-variant-grid">{product.variants.map((variant) => <article key={variant.name}><div><Image src={variant.image} alt={`${variant.name} ${product.name.toLowerCase()} example`} fill sizes="(max-width: 760px) 100vw, 33vw" /></div><span>PROGRAM {product.id}</span><h2>{variant.name}</h2><p>{variant.detail}</p></article>)}</div></div></section>}
    <div className="container service-copy">
      <section><h2>{brief.question}</h2><p>{brief.answer}</p></section>
      <ProjectLinks guide={brief.guide} service={brief.service} />
    </div>
    <ProjectCTA />
  </main>;
}
