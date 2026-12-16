import type { Metadata } from "next";
import { ProjectCTA, SectionHeader } from "@/components/System";

export const metadata: Metadata = { title: "About Moist Corp | Apparel Production Infrastructure", description: "The Moist Corp operating model: coordinated development, sourcing, manufacturing, quality assurance and logistics.", alternates: { canonical: "/about" }, openGraph: { title: "About Moist Corp | Apparel Production Infrastructure", description: "A different apparel production model, built for control.", url: "/about", images: ["/factory-1.jpg"], type: "website" } };
const principles = [["01", "Precision", "Clear specifications, agreed parameters and repeatable production processes."], ["02", "Visibility", "Production status and changes communicated before they become business problems."], ["03", "Velocity", "Shorter development and production cycles help brands act closer to demand."], ["04", "Accountability", "One team coordinates every handoff across the production sequence."], ["05", "Adaptability", "Production and post-production options help brands respond as demand changes."]];

export default function AboutPage() { return <main id="main-content">
  <h1 className="visually-hidden">About Moist Corp</h1>
  <section className="section narrative"><div className="container"><SectionHeader title={"One team for your collection"} /><div className="narrative-grid"><p className="lead">We coordinate fabric sourcing, sampling, production and delivery for clothing brands.</p><div><p>When separate suppliers handle fabric, samples and sewing, a change in fit can mean several rounds of calls before anyone can confirm a delivery date.</p><p>At Moist Corp, the same team follows your garment from the first pattern through quality checks and dispatch.</p><p>We support independent labels, emerging designers and growing apparel businesses with responsive production planning, production cycles under 30 days and a 98% on-time delivery rate.</p></div></div></div></section>
  <section className="section principles grid-dark"><div className="container"><SectionHeader light title="How we work" /><div className="principle-grid">{principles.map(([id,title,copy]) => <article key={id}><span>{id}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
  <ProjectCTA />
</main>; }
