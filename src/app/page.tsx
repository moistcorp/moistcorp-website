import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { collections } from "@/lib/collections";
import CampaignHero from "@/components/CampaignHero";
import { Collapsible } from "@/components/Astryx";
import { ArrowLink, ProjectCTA } from "@/components/System";
import { caseStudies } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Moist Corp | Custom Apparel Manufacturing in India",
  description: "Moist Corp makes custom apparel and accessories in India, from fabric sourcing and sampling to quality checks and delivery.",
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
  openGraph: { title: "Moist Corp | Custom Apparel Manufacturing in India", description: "Custom clothing and accessories made in India, from first sample to delivery.", url: "/", siteName: "Moist Corp", images: ["/factory-6.jpeg"], locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image", title: "Moist Corp | Custom Apparel Manufacturing in India", description: "Custom clothing and accessories made in India, from first sample to delivery.", images: ["/factory-6.jpeg"] },
};

const steps = [
  ["Design", "Set the silhouette, fabric and artwork with our team."],
  ["Develop", "Review a sample and refine the fit, trims and finish."],
  ["Produce", "We cut, sew and inspect the run against your approved sample."],
  ["Deliver", "Finished garments are packed and prepared for dispatch."],
];

export default function Home() {
  return <main id="main-content" className="studio-home">
    <CampaignHero />
    <section className="client-strip" aria-label="Clients">
      <span>Brands we work with</span>
      <div className="trust-logos">
        {[["alienkind", "Alienkind"], ["octoloom", "Octoloom"], ["grantiro", "Grantiro"], ["farborn", "Farborn"], ["vineyard", "Vineyard Vines"], ["kappa", "Kappa"], ["bluorng", "Bluorng"], ["superdry", "Superdry"], ["true-religion", "True Religion"]].map(([slug, name]) => (
          <div key={slug}><Image src={`/${slug}-trust.png`} alt={name} width={200} height={100} sizes="(max-width:900px) 25vw, 9vw" className={`trust-logo trust-logo-${slug}`} /></div>
        ))}
      </div>
    </section>
    <section className="studio-section">
      <div className="studio-heading"><h2>Collections</h2><Link href="/products" aria-label="View all collections">View all</Link></div>
      <p className="studio-intro">Choose a starting style, then customise the fit, fabric and finish.</p>
      <div className="department-rail">
        {collections.map(collection => <Link key={collection.slug} href={`/collections/${collection.slug}`}>
          <Image src={collection.image} alt="" fill sizes="(max-width: 700px) 100vw, 31vw" />
          <h3>{collection.name} ↗</h3>
        </Link>)}
      </div>
    </section>

    <section className="studio-section"><h2>From sketch to shipment</h2><ol className="studio-steps">{steps.map(([title, copy], index) => <li key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></li>)}</ol></section>
    <section className="factory-feature">
      <Image src="/factory-6.jpeg" alt="Moist Corp garment production floor" fill sizes="(max-width: 700px) 100vw, 50vw" />
      <div><h2>Inside our factories</h2><Link href="/infrastructure">See the factory floor ↗</Link></div>
    </section>
    <section className="studio-section">
      <div className="studio-heading"><h2>Selected work</h2><Link href="/case-studies" aria-label="View all case studies">View all</Link></div>
      <div className="story-pair">{caseStudies.map(study => <Link href={`/case-studies/${study.slug}`} key={study.slug}><div className="story-photo"><Image src={study.images[0].src} alt={study.images[0].alt} fill sizes="(max-width: 700px) 100vw, 50vw" /></div><h3>{study.client}</h3><p>{study.cardTitle}</p></Link>)}</div>
    </section>
    <section className="studio-section studio-faq"><div><h2>Production FAQs</h2><p className="faq-intro">Answers to help you plan your first production run.</p><ArrowLink secondary href="/contact">Request an appointment</ArrowLink></div>
      <div className="intake-questions">
        {[
          ["What is your minimum order?", "Our minimum order is 100 units per style."],
          ["How long does production take?", "Production takes under 30 days."],
          ["How does pricing work?", "Each style is quoted individually. Materials, garment construction, trims and order volume determine the cost. Send your brief to request a quote."],
          ["Where do you produce?", "Production takes place across our own factories in Delhi NCR and our partner factories in Tirupur."],
          ["Where do you ship?", "We ship worldwide. Share your destination so we can discuss freight and delivery arrangements."],
          ["Do you work with new brands?", "Yes. We support emerging labels alongside established brands, from development through production."],
          ["Are your factories audited?", "Share your audit and certification requirements with our team. We will discuss the documentation and material options available for your project."],
        ].map(([question, answer]) => <Collapsible key={question} trigger={question} defaultIsOpen={false}><p>{answer}</p></Collapsible>)}
      </div>
    </section>
    <ProjectCTA />
  </main>;
}
