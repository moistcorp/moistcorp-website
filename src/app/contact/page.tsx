import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import "./appointment.css";

const title = "Request an appointment | Moist Corp";
const description = "Talk to Moist Corp about apparel samples, pricing and production.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, url: "/contact", images: ["/factory-5.jpeg"], type: "website" },
};

export default async function ContactPage({ searchParams }: {
  searchParams: Promise<{ product?: string | string[] }>;
}) {
  const { product } = await searchParams;
  const selectedProduct = typeof product === "string" ? product.trim().slice(0, 150) : "";

  return (
    <main id="main-content" className="appointment">
      <div className="appointment-layout">
        <header>
          <h1>Request an appointment</h1>
          <p>Leave your name and email. We’ll get in touch to find a time to discuss your collection.</p>
        </header>
        <ContactForm key={selectedProduct} selectedProduct={selectedProduct} />
        <aside>
          <dl>
            <div><dt>Sample development</dt><dd>Within 72 hours</dd></div>
            <div><dt>Production</dt><dd>Under 30 days</dd></div>
          </dl>
          <p>Prefer email? <a href="mailto:info@moistcorp.com">info@moistcorp.com</a></p>
        </aside>
      </div>
    </main>
  );
}
