import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, servicePath } from "@/lib/services";
import { getProduct } from "@/lib/products";
import { ArrowLink } from "@/components/System";
import { PageTrail } from "@/components/Astryx";
import { ProductionFacts, ProjectLinks, SearchData } from "@/components/Discovery";

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };

async function details({ params }: Props) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug) ?? notFound();
  const product = getProduct(service.product)!;
  return { ...service, image: product.images[0], alt: product.name + " manufactured by Moist Corp", path: servicePath(slug) };
}

export async function generateMetadata(props: Props) {
  const { title, description, image, path } = await details(props);
  return {
    title: title + " | Moist Corp", description, alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [image], type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function ServicePage(props: Props) {
  const service = await details(props);
  const { title, description, image, alt, path, heading, process, brief, example, guide, product } = service;
  return <main id="main-content" className="service-page">
    <SearchData name={title} description={description} path={path} image={image} parent="Capabilities" href="/capabilities" />
    <div className="container">
      <PageTrail parent="Capabilities" href="/capabilities" current={title} />
      <div className="service-intro">
        <header>
          <h1>{title}</h1>
          <p>{description}</p>
          <ArrowLink href={`/contact?product=${encodeURIComponent(title)}`}>Discuss your project</ArrowLink>
        </header>
        <div><Image src={image} alt={alt} fill preload sizes="(max-width:760px) 92vw, 42vw" /></div>
      </div>
      <ProductionFacts />
      <div className="service-copy">
        <section><h2>{heading}</h2><p>{process}</p><p>{example}</p>
          {service.slug === "low-moq-clothing" && <Link href="/case-studies/grantiro">See the Grantiro order</Link>}
          {service.slug === "brand-merchandise" && <Link href="/case-studies/alienkind">See Alienkind’s collection</Link>}
          {service.slug === "activewear" && <Link href="/collections/active">Browse activewear</Link>}
          {service.slug === "delhi-ncr" && <Link href="/infrastructure">See our facilities</Link>}
        </section>
        <section><h2>What to include in your brief</h2><p>{brief}</p>
          <ProjectLinks product={product} guide={guide} />
        </section>
      </div>
    </div>
  </main>;
}
