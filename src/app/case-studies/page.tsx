import type { Metadata } from "next";
import { CaseStudyCard } from "@/components/CaseStudy";
import { ProjectCTA } from "@/components/System";
import { caseStudies } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Apparel Manufacturing Case Studies | Moist Corp",
  description: "Selected merchandise development and apparel manufacturing projects executed by Moist Corp.",
  alternates: { canonical: "/case-studies" },
  openGraph: {
    title: "Apparel Manufacturing Case Studies | Moist Corp",
    description: "Selected project records from Moist Corp.",
    url: "/case-studies",
    images: [caseStudies[0].images[0].src],
    type: "website",
  },
};

export default function CaseStudiesPage() {
  return <main id="main-content">
    <section className="simple-hero case-studies-intro grid-light"><div className="container">
      <h1>Selected work</h1>
      <p>Explore the fabrics, artwork and construction behind our clients’ collections.</p>
    </div></section>
    <section className="section case-studies-index"><div className="container">
      <div className="case-study-grid">{caseStudies.map((study) => <CaseStudyCard key={study.projectId} study={study} />)}</div>
    </div></section>
    <ProjectCTA />
  </main>;
}
