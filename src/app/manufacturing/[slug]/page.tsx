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
          {service.slug === "activewear" && <Link href="/case-studies/farborn">Farborn’s sleeveless training tops</Link>}
          {service.slug === "streetwear" && <Link href="/case-studies/octoloom">How we made Octoloom’s Contour Flow Pants</Link>}
        </section>
        <section><h2>What to include in your brief</h2><p>{brief}</p>
          <ProjectLinks product={product} guide={guide} />
        </section>
      </div>
      {service.slug === "clothing-manufacturer-india" && <SupplierGuide />}
    </div>
  </main>;
}

function SupplierGuide() {
  return <div className="service-copy supplier-guide">
      <section>
        <h2>Can I split 100 pieces across styles?</h2>
        <p>Our minimum is 100 pieces per style. For example, 50 hoodies and 50 T-shirts count as two styles. Send the sizes and colours for each one so we can check the fabric mill’s dyeing minimum before you commit.</p>
        <Link href="/case-studies/grantiro">See Grantiro’s order of 100 pairs of sweatpants</Link>
        <Link href="/manufacturing/low-moq-clothing">Plan a small production run</Link>
      </section>
      <section>
        <h2>When does production time start?</h2>
        <p>Count from approval of the pre-production sample. Allow separate time for fabric sourcing, fitting and revisions. For Alienkind we spent nearly three months on development, then shipped over 2,000 T-shirts within 14 days of approval.</p>
        <Link href="/case-studies/alienkind">See the full Alienkind timeline</Link>
        <Link href="/manufacturing/sampling-development">Prepare for sampling</Link>
      </section>
      <section>
        <h2>Can you make garments under my label?</h2>
        <p>Yes. We develop patterns and samples, source fabric and trims, cut and sew garments, and handle printing, embroidery, quality checks and packing. Include neck labels, size labels, barcodes and packing instructions in your quote request.</p>
        <Link href="/manufacturing/private-label-clothing">Private label clothing</Link>
        <Link href="/infrastructure">Inside our Noida factories</Link>
      </section>
      <section>
        <h2>How do I compare supplier quotes?</h2>
        <p>Give every supplier the same fabric composition, weight in GSM, artwork dimensions and size breakdown. Ask which charges cover sampling, printing setup, labels, packing, taxes and freight. Confirm whether the date quoted is for dispatch or delivery.</p>
        <Link href="/blog/garment-costing-sheet">Build a garment costing sheet</Link>
        <Link href="/contact">Send Moist Corp your brief</Link>
      </section>
  </div>;
}
