import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { collections } from "@/lib/collections";
import CampaignHero from "@/components/CampaignHero";
import { ProjectCTA } from "@/components/System";
import { caseStudies } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Moist Corp | We Make Products for Clothing Brands",
  description: "Moist Corp develops and manufactures clothing products for clothing brands, from product development and sampling through production, quality control and delivery.",
  alternates: { canonical: "/" },
  openGraph: { title: "Moist Corp | We Make Products for Clothing Brands", description: "Product development and clothing manufacturing for clothing brands, from first sample through production and delivery.", url: "/", siteName: "Moist Corp", images: ["/factory-6.jpeg"], locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image", title: "Moist Corp | We Make Products for Clothing Brands", description: "Product development and clothing manufacturing for clothing brands, from first sample through production and delivery.", images: ["/factory-6.jpeg"] },
};

const steps = [
  ["Design", "Set the silhouette, fabric and artwork with our team."],
  ["Develop", "Review a sample and refine the fit, trims and finish."],
  ["Produce", "We cut, sew and inspect the run against your approved sample."],
  ["Deliver", "Finished garments are packed and prepared for dispatch."],
];

export default function Home() {
  const [alienkind] = caseStudies;
  return <main id="main-content" className="studio-home">
    <CampaignHero image={alienkind.images[0]} />
    <section className="client-strip" aria-label="Trusted by our clients"><span>Trusted by 20+ brands</span>
      <div className="trust-marquee" tabIndex={0} aria-label="Client logos. Focus or hover to pause."><div className="trust-track">
        {[0, 1].map(copy => <div className="trust-logos" key={copy} aria-hidden={copy === 1}>
          {[["alienkind", "Alienkind"], ["octoloom", "Octoloom"], ["grantiro", "Grantiro"], ["farborn", "Farborn"], ["vineyard", "Vineyard Vines"], ["kappa", "Kappa"], ["bluorng", "Bluorng"], ["superdry", "Superdry"], ["true-religion", "True Religion"]].map(([slug, name]) => <div key={slug}><Image src={`/${slug}-trust.png`} alt={copy === 0 ? name : ""} width={200} height={100} className={`trust-logo trust-logo-${slug}`} /></div>)}
        </div>)}
      </div></div>
    </section>
    <section className="studio-section">
      <div className="studio-heading"><h2>Our departments</h2><Link href="/products">All collections ↗</Link></div>
      <p className="studio-intro">Find your starting style. Explore fabrics, fits and finishes across our apparel and accessories range.</p>
      <div className="department-rail">
        {collections.map(collection => <Link key={collection.slug} href={`/collections/${collection.slug}`}>
          <Image src={collection.image} alt="" fill sizes="(max-width: 700px) 100vw, 31vw" />
          <h3>{collection.name} ↗</h3>
        </Link>)}
      </div>
    </section>
    <section className="studio-section">
      <h2>How to work with us</h2>
      <div className="story-pair">
        {[
          ["Collections", "/products", "/products/sweatshirt-4.png", "Choose a style, add your artwork and approve a sample for production."],
          ["Custom", "/capabilities", "/factory-4.jpg", "Bring us sketches or a tech pack. We develop the pattern, source materials and refine the fit with you."],
        ].map(([name, href, image, copy]) => <Link href={href} key={name}><div className="story-photo"><Image src={image} alt="" fill sizes="(max-width: 700px) 100vw, 50vw" /></div><h3>{name}</h3><p>{copy}</p><u>Explore {name}</u></Link>)}
      </div>
    </section>
    <section className="studio-section"><h2>Our process</h2><ol className="studio-steps">{steps.map(([title, copy], index) => <li key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></li>)}</ol></section>
    <section className="factory-feature">
      <Image src="/factory-6.jpeg" alt="Moist Corp garment production floor" fill sizes="(max-width: 700px) 100vw, 50vw" />
      <div><h2>Inside our factories</h2><p>Explore the cutting tables, sewing lines and finishing floors across our two Greater Noida facilities.</p><Link href="/infrastructure">Visit our facilities ↗</Link></div>
    </section>
    <section className="studio-section">
      <div className="studio-heading"><h2>Selected work</h2><Link href="/case-studies">All case studies ↗</Link></div>
      <div className="story-pair">{caseStudies.map(study => <Link href={`/case-studies/${study.slug}`} key={study.slug}><div className="story-photo"><Image src={study.images[0].src} alt={study.images[0].alt} fill sizes="(max-width: 700px) 100vw, 50vw" /></div><h3>{study.client}</h3><p>{study.cardTitle}</p></Link>)}</div>
    </section>
    <section className="studio-section studio-faq"><div><h2>Questions</h2><Link href="/contact">Talk to our team ↗</Link></div>
      <div className="intake-questions">
        {[
          ["What should I include in my brief?", "Share the product, target quantity and delivery date. Fabric references, sketches, artwork and tech packs help us understand the details."],
          ["Can I customise a collection style?", "Yes. Open a product in the collections to see its fabric, fit and finishing options. Include the style you have in mind when you contact us."],
          ["How do I get pricing and timings?", "Send your brief through project intake. Our team reviews materials, construction and volume to scope the sample and production run."],
        ].map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </div>
    </section>
    <ProjectCTA />
  </main>;
}
