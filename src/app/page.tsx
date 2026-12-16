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

    <section className="studio-section"><h2>Our process</h2><ol className="studio-steps">{steps.map(([title, copy], index) => <li key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></li>)}</ol></section>
    <section className="factory-feature">
      <Image src="/factory-6.jpeg" alt="Moist Corp garment production floor" fill sizes="(max-width: 700px) 100vw, 50vw" />
      <div><h2>Inside our factories</h2><Link href="/infrastructure">Visit our facilities ↗</Link></div>
    </section>
    <section className="studio-section">
      <div className="studio-heading"><h2>Selected work</h2><Link href="/case-studies">All case studies ↗</Link></div>
      <div className="story-pair">{caseStudies.map(study => <Link href={`/case-studies/${study.slug}`} key={study.slug}><div className="story-photo"><Image src={study.images[0].src} alt={study.images[0].alt} fill sizes="(max-width: 700px) 100vw, 50vw" /></div><h3>{study.client}</h3><p>{study.cardTitle}</p></Link>)}</div>
    </section>
    <section className="studio-section studio-faq"><div><h2>Questions</h2><p className="faq-intro">Answers to help you plan your first production run.</p><Link className="button button-secondary" href="/contact">Request an appointment ↗</Link></div>
      <div className="intake-questions">
        {[
          ["What is your minimum order?", "Our minimum order is 100 units per style."],
          ["How long does production take?", "Allow 45 days after tech pack approval for collection styles. Custom development and bulk production typically take 45–60 days, depending on the product."],
          ["How does pricing work?", "Each style is quoted individually. Materials, garment construction, trims and order volume determine the cost. Send your brief to request a quote."],
          ["Where do you produce?", "Production takes place across our own factories in Delhi NCR and our partner factories in Tirupur."],
          ["Where do you ship?", "We ship worldwide. Share your destination so we can discuss freight and delivery arrangements."],
          ["Do you work with new brands?", "Yes. We support emerging labels alongside established brands, from development through production."],
          ["Are your factories audited?", "Share your audit and certification requirements with our team. We will discuss the documentation and material options available for your project."],
        ].map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </div>
    </section>
    <ProjectCTA />
  </main>;
}
