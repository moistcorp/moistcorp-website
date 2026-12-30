import { ServiceLinks } from "@/components/Discovery";
import type { Metadata } from "next";
import { ProjectCTA, SectionHeader } from "@/components/System";

export const metadata: Metadata = {
  title: "Apparel Manufacturing Capabilities | Moist Corp",
  description: "Product development, sourcing, apparel manufacturing, quality control and logistics coordinated through one production system.",
  alternates: { canonical: "/capabilities" },
  openGraph: { title: "Apparel Manufacturing Capabilities | Moist Corp", description: "Explore Indian clothing manufacturing, private label development, small production runs and sampling for your brand.", url: "/capabilities", images: ["/factory-4.jpg"], type: "website" },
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
  <h1 className="visually-hidden">Clothing manufacturing services in India</h1>
    <section className="section capability-overview"><div className="container"><SectionHeader title={"From sample to delivery"} copy="We source materials, refine the fit and check finished garments against your approved sample." /><dl className="capability-details">{capabilities.map(([title, copy]) => <div key={title}><dt>{title}</dt><dd>{copy}</dd></div>)}</dl><ServiceLinks /></div></section>
    <ProjectCTA />
  </main>;
}
