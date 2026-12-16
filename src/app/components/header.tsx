"use client";

import Image from "next/image";
import { Button } from "@astryxdesign/core/Button";

import { useEffect, useRef, useState } from "react";
import { collections } from "@/lib/collections";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [["Collections", "/products"], ["Work", "/case-studies"], ["About", "/about"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const collectionRef = useRef<HTMLDivElement>(null);
  const collectionToggleRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`) || (href === "/products" && pathname.startsWith("/collections/"));
  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (event.key === "Tab") {
        const last = document.querySelector<HTMLAnchorElement>("#mobile-navigation a:last-child");
        if (event.shiftKey && document.activeElement === toggleRef.current) {
          event.preventDefault(); last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault(); toggleRef.current?.focus();
        }
      }
    };
    const onResize = () => { if (window.innerWidth > 1100) setOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  useEffect(() => {
    if (!collectionsOpen) return;
    const dismiss = (event: PointerEvent) => {
      if (!collectionRef.current?.contains(event.target as Node)) setCollectionsOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCollectionsOpen(false);
        collectionToggleRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [collectionsOpen]);

  return <header className="site-header"><div className="header-shell">
    <Link className="brand" href="/" onClick={() => setOpen(false)} aria-label="Moist Corp home"><Image src="/moist-wordmark.png" alt="Moist Corp" width={1851} height={323} sizes="(max-width:1000px) 150px, (max-width:1400px) 15vw, 210px" loading="eager" /></Link>
    <nav className="desktop-nav" aria-label="Primary navigation">
      {links.map(([label, href]) => <div className="nav-item" key={href}
        ref={href === "/products" ? collectionRef : undefined}
        onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setCollectionsOpen(false); }}>
        {href === "/products" ? <>
          <button ref={collectionToggleRef} className="collection-trigger" aria-expanded={collectionsOpen} aria-controls="collection-menu" data-current={isCurrent(href)} onClick={() => setCollectionsOpen(!collectionsOpen)}>
            {label}<span className="collection-chevron" aria-hidden="true" />
          </button>
          <div id="collection-menu" className="collection-panel" hidden={!collectionsOpen}>
            <div className="collection-panel-inner">
              <div className="collection-panel-links">
                {collections.map(collection => <Link key={collection.slug} className="collection-preview" href={`/collections/${collection.slug}`} aria-current={pathname === `/collections/${collection.slug}` ? "page" : undefined} onClick={() => setCollectionsOpen(false)}>
                  <div className="collection-preview-image"><Image src={collection.image} alt="" fill sizes="140px" /></div>
                  <div className="collection-preview-copy"><strong>{collection.name}<span aria-hidden="true">↗</span></strong><p>{collection.description}</p></div>
                </Link>)}
              </div>
              <Link className="collection-view-all" href="/products" onClick={() => setCollectionsOpen(false)}>View all collections <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </> : <Link href={href} aria-current={isCurrent(href) ? "page" : undefined}>{label}</Link>}
      </div>)}
    </nav>
    <div className="header-actions">
      <a
          href="https://wa.me/919971510083?text=Hi%2C%20I%20found%20Moist%20Corp%20online%20and%20would%20like%20to%20know%20more%20about%20your%20manufacturing%20services."
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-link"
          aria-label="Chat on WhatsApp"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            width="28"
            height="28"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          <span className="whatsapp-label">WhatsApp</span>
        </a>
      <Button href="/contact" className="nav-cta" variant="primary" label="Request an appointment" onClick={() => setOpen(false)} />
      <button ref={toggleRef} className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"}><span /><span /></button>
    </div></div>
    <nav id="mobile-navigation" className="mobile-nav" data-open={open} inert={!open} aria-label="Mobile navigation">
      <Link href="/products" aria-current={pathname === "/products" ? "page" : undefined} onClick={() => setOpen(false)}>Collections</Link>
      {collections.map(collection => <Link className="mobile-collection" key={collection.slug} href={`/collections/${collection.slug}`} aria-current={pathname === `/collections/${collection.slug}` ? "page" : undefined} onClick={() => setOpen(false)}>{collection.name}</Link>)}
      {links.slice(1).map(([label, href]) => <Link key={href} href={href} aria-current={isCurrent(href) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
      <Link href="/contact" onClick={() => setOpen(false)}>Request an appointment</Link>
    </nav></header>;
}
