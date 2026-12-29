import type { Metadata } from "next";
import Image from "next/image";
import { ProjectCTA, SectionHeader } from "@/components/System";

export const metadata: Metadata = { title: "Apparel Production Infrastructure | Moist Corp", description: "Explore Moist Corp's 46,000+ sq ft apparel production infrastructure supporting cutting, stitching, finishing, quality and packing.", alternates: { canonical: "/infrastructure" }, openGraph: { title: "Production Infrastructure | Moist Corp", description: "46,000+ sq ft of coordinated apparel production infrastructure.", url: "/infrastructure", images: ["/factory-4.jpg"], type: "website" } };
const archive = [
  { src: "/factory-1.jpg", alt: "Glass-fronted factory entrance in Noida" },
  { src: "/factory-2.jpg", alt: "Printed garment panels on a work surface" },
  { src: "/factory-4.jpg", alt: "Printed garments during production" },
  { src: "/factory-5.jpeg", alt: "Garment panels laid out on long production tables" },
  { src: "/factory-6.jpeg", alt: "Screen printing press on the factory floor" },
  { src: "/studio/photos/screens-outside.webp", alt: "Rows of mesh printing screens outside the workshop" },
  { src: "/studio/photos/screen-racks.webp", alt: "Screen printing frames stored beneath a ventilation duct" },
  { src: "/studio/photos/print-frames.webp", alt: "Skull artwork on a mesh screen in the frame rack" },
  { src: "/studio/photos/sewing.webp", alt: "A machinist stitching a blue Octoloom garment" },
];
const operations = [
  ["Cutting", "Material preparation and cutting organized against approved production specifications."],
  ["Assembly", "Garment construction managed through the approved sequence and production schedule."],
  ["Finishing", "Finished pieces prepared for inspection, presentation and packing."],
  ["Quality control", "Inline checks and final inspection applied before finished goods are released."],
  ["Packing & dispatch", "Packing, documentation and freight handoff coordinated for delivery."],
];
export default function InfrastructurePage(){return <main id="main-content">
  <h1 className="visually-hidden">Our facilities</h1>
  <section className="section"><div className="container"><SectionHeader title={"On the factory floor"} copy="Follow a garment from the cutting table to the packing line." /><dl className="capability-details">{operations.map(([title,copy])=><div key={title}><dt>{title}</dt><dd>{copy}</dd></div>)}</dl></div></section>
  <section className="section"><div className="container"><SectionHeader title="Inside production" copy="Our three factories in Noida are Q5, K320 and E121." /><div className="facility-photo-grid">{archive.map(image => <div className="facility-photo" key={image.src}><Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 100vw, 33vw" /></div>)}</div></div></section>
  <ProjectCTA />
</main>}
