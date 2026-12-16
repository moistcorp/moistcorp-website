import type { Metadata } from "next";
import { SystemLabel } from "@/components/System";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Start an Apparel Production Project | Moist Corp", description: "Submit your apparel production requirements to Moist Corp.", alternates: { canonical: "/contact" }, openGraph: { title: "Start a Production Project | Moist Corp", description: "Submit your apparel production requirements for evaluation.", url: "/contact", images: ["/factory-5.jpeg"], type: "website" } };
export default async function ContactPage({ searchParams }: { searchParams: Promise<{ product?: string | string[] }> }) {
  const { product } = await searchParams;
  const selectedProduct = typeof product === "string" ? product.slice(0, 150) : "";
  return <main id="main-content" className="contact-page grid-dark"><section className="contact-hero"><div className="container"><h1>Request an appointment.</h1><p>Tell us about your collection and when you’d like to speak. Our team will follow up to arrange the details.</p></div></section><section className="contact-section"><div className="container contact-layout"><aside><SystemLabel light>APPAREL PRODUCTION ENQUIRIES</SystemLabel><p>Share your product category, expected quantity and current requirements. Our team will assess the project and respond through the details provided.</p><dl><div><dt>SAMPLE DEVELOPMENT</dt><dd>WITHIN 72 HOURS</dd></div><div><dt>PRODUCTION CYCLE</dt><dd>UNDER 35 DAYS</dd></div></dl></aside><div className="form-panel"><div className="form-panel-header"><span>Your project</span></div><ContactForm key={selectedProduct} selectedProduct={selectedProduct} /></div></div></section></main>}
