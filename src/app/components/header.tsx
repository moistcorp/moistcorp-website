"use client";

import Image from "next/image";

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
    <Link className="brand" href="/" aria-label="Moist Corp home"><Image src="/moist-wordmark.png" alt="Moist Corp" width={1851} height={323} preload /></Link>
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
      <Link href="/contact" className="nav-cta sketch-cta">
        <svg className="sketch-cta-frame" viewBox="0 0 300 52" preserveAspectRatio="none" aria-hidden="true">
          <defs><pattern id="appointment-hatching" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M-2 10 10-2 M3 14 14 3" stroke="white" strokeOpacity=".14" strokeWidth=".7" /></pattern></defs>
          <path d="M5 4 151 2 295 5 297 26 294 48 150 50 4 47 2 25Z" fill="currentColor" />
          <path d="M5 4 151 2 295 5 297 26 294 48 150 50 4 47 2 25Z" fill="url(#appointment-hatching)" />
          <path d="M3 7 148 4 297 3 295 25 297 46 150 48 3 50 5 26Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="sketch-cta-label">Request an appointment</span>
        <svg className="sketch-cta-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 19 14-14M7 5l12-.5L19 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </Link>
      <button ref={toggleRef} className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"}><span /><span /></button>
    </div></div>
    <nav id="mobile-navigation" className="mobile-nav" data-open={open} inert={!open} aria-label="Mobile navigation">
      {links.map(([label, href]) => <Link key={href} href={href} aria-current={isCurrent(href) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
      {collections.map(collection => <Link className="mobile-collection" key={collection.slug} href={`/collections/${collection.slug}`} aria-current={pathname === `/collections/${collection.slug}` ? "page" : undefined} onClick={() => setOpen(false)}>{collection.name}</Link>)}
      <Link href="/contact" onClick={() => setOpen(false)}>Request an appointment</Link>
    </nav></header>;
}
