import type { Metadata } from "next";
import { ProjectCTA, SectionHeader, StudioHero } from "@/components/System";

export const metadata: Metadata = {
  title: "Apparel Manufacturing Capabilities | Moist Corp",
  description: "Product development, sourcing, apparel manufacturing, quality control and logistics coordinated through one production system.",
  alternates: { canonical: "/capabilities" },
  openGraph: { title: "Apparel Manufacturing Capabilities | Moist Corp", description: "Development and production capability from Greater Noida, India.", url: "/capabilities", images: ["/factory-4.jpg"], type: "website" },
};

const capabilities = [
  ["Product development", "Sampling, technical development, fit refinement and construction guidance."],
  ["Sourcing", "Fabric, trims and material coordination through one sourcing network."],
  ["Manufacturing", "Cutting, sewing and finishing against approved specifications."],
  ["Quality control", "Inline quality checks and final inspection before release."],
  ["Logistics", "Packing, documentation and dispatch coordination."],
];

export default function CapabilitiesPage() {
  return <main id="main-content">
    <StudioHero title="Custom development" copy="Bring a sketch, reference or tech pack. We develop the fit, source fabrics and trims, and sample your design before production." image="/factory-4.jpg" alt="Printed garment panels in production" />
    <section className="section capability-overview"><div className="container"><SectionHeader index="01" label="CAPABILITIES" title={<>DEVELOPMENT<br />TO DELIVERY.</>} copy="A connected operating model reduces handoffs and keeps product, quality and timelines aligned." /><dl className="capability-details">{capabilities.map(([title, copy]) => <div key={title}><dt>{title}</dt><dd>{copy}</dd></div>)}</dl></div></section>
    <ProjectCTA />
  </main>;
}
