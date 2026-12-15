import Image from "next/image";
import Link from "next/link";

export function SystemLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`system-label${light ? " system-label-light" : ""}`}>{children}</p>;
}

export function SectionHeader({ index, label, title, copy, light = false }: { index: string; label: string; title: React.ReactNode; copy?: string; light?: boolean }) {
  return <header className={`section-header${light ? " section-header-light" : ""}`}>
    <div className="section-index"><span>{index}</span><span>{label}</span></div><div className="section-rule" />
    <div className="section-heading-row"><h2>{title}</h2>{copy && <p>{copy}</p>}</div>
  </header>;
}

export function ArrowLink({ href, children, secondary = false }: { href: string; children: React.ReactNode; secondary?: boolean }) {
  return <Link href={href} className={secondary ? "button button-secondary" : "button button-primary"}><span>{children}</span><span aria-hidden="true">↗</span></Link>;
}

export function ImagePanel({ src, alt, code, caption, priority = false, className = "" }: { src: string; alt: string; code: string; caption: string; priority?: boolean; className?: string }) {
  return <figure className={`image-panel ${className}`}><div className="image-panel-code">{code}</div>
    <div className="image-panel-media"><Image src={src} alt={alt} fill preload={priority} sizes="(max-width: 768px) 100vw, 50vw" /></div>
    <figcaption><span>FIG.</span><span>{caption}</span></figcaption></figure>;
}

export function ProjectCTA() {
  return <section className="studio-cta">
    <h2>Start your next collection.</h2>
    <p>Tell us what you’re making. We’ll talk through fabrics, sampling and production with you.</p>
    <ArrowLink href="/contact">Request an appointment</ArrowLink>
  </section>;
}

export function StudioHero({ title, copy, image, alt }: { title: string; copy: string; image: string; alt: string }) {
  return <section className="studio-masthead">
    <Image src={image} alt={alt} fill preload sizes="100vw" />
    <div><h1>{title}</h1><p>{copy}</p></div>
  </section>;
}
