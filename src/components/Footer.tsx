import Image from "next/image";
import Link from "next/link";

const groups = [
  { title: "Company", links: [["About us", "/about"], ["Our facilities", "/infrastructure"], ["Work", "/case-studies"], ["Journal", "/blog"]] },
  { title: "Explore", links: [["Custom", "/capabilities"], ["Collections", "/products"], ["Shop", "/shop"]] },
  { title: "Contact", links: [["Request an appointment", "/contact"], ["info@moistcorp.com", "mailto:info@moistcorp.com"], ["Instagram", "https://instagram.com/moist.corp"], ["LinkedIn", "https://linkedin.com/company/moist-corp"]] },
];

export default function Footer() {
  return <footer className="studio-footer"><div className="studio-footer-grid">
    <div><Link href="/" className="footer-wordmark" aria-label="Moist Corp home"><Image src="/Moist-Corp-Swiss.svg" alt="Moist Corp" width={1776} height={340} /></Link><p>Apparel development and manufacturing.<br />Greater Noida, India.</p></div>
    {groups.map(group => <nav key={group.title} aria-label={group.title}><h2>{group.title}</h2>{group.links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>)}
  </div><div className="studio-legal"><span>© {new Date().getFullYear()} Moist Corp</span><Link href="/privacy-policy">Privacy</Link><Link href="/terms">Terms</Link></div></footer>;
}
