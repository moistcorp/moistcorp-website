import Image from "next/image";
import { Button } from "./Astryx";

export function SectionHeader({ title, copy, light = false }: { title: React.ReactNode; copy?: string; light?: boolean }) {
  return <header className={`section-header${light ? " section-header-light" : ""}`}>
    <div className="section-heading-row"><h2>{title}</h2>{copy && <p>{copy}</p>}</div>
  </header>;
}

export function ArrowLink({ href, children, secondary = false }: { href: string; children: string; secondary?: boolean }) {
  return (
    <Button
      href={href}
      label={children}
      size="lg"
      variant={secondary ? "secondary" : "primary"}
      className={secondary ? "button button-secondary" : "button button-primary"}
      endContent={<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M2 8h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
      </svg>}
    />
  );
}

export function ImagePanel({ src, alt, code, caption, priority = false, className = "" }: { src: string; alt: string; code: string; caption: string; priority?: boolean; className?: string }) {
  return <figure className={`image-panel ${className}`}><div className="image-panel-code">{code}</div>
    <div className="image-panel-media"><Image src={src} alt={alt} fill preload={priority} sizes="(max-width: 768px) 100vw, 50vw" /></div>
    <figcaption><span>FIG.</span><span>{caption}</span></figcaption></figure>;
}

export function ProjectCTA() {
  return <section className="studio-cta">
    <h2>Plan your next collection</h2>
    <p>Share your designs, quantities and target delivery date so we can discuss fabrics, samples and pricing.</p>
    <ArrowLink href="/contact">Request an appointment</ArrowLink>
  </section>;
}
