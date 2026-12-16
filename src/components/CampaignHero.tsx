import Image from "next/image";
import Link from "next/link";
import { ArrowLink } from "./System";
import { caseStudies } from "@/lib/case-studies";

export default function CampaignHero() {
  const campaign = caseStudies.find(study => study.slug === "alienkind")!;
  const image = campaign.images[0];

  return (
    <section className="lookbook">
      <div className="lookbook-caption">
        <h1>Custom apparel for your brand</h1>
        <p>We develop samples, source fabrics and manufacture clothing and accessories in India. Orders start at 100 units per style.</p>
        <div className="campaign-actions">
          <ArrowLink href="/products">View collections</ArrowLink>
          <Link href="/contact">Request a quote</Link>
        </div>
      </div>
      <Link className="campaign-photo" href={`/case-studies/${campaign.slug}`}>
        <Image src={image.src} alt={image.alt} fill loading="eager" fetchPriority="high" sizes="(max-width: 760px) 100vw, 56vw" />
        <span>Alienkind <span>260 GSM cotton French terry</span></span>
      </Link>
    </section>
  );
}
