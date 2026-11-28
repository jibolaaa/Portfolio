"use client";

import { Link } from "next-view-transitions";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import PullCord from "./PullCord";
import { nav, pageNames, site } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 });
  const page = pageNames[pathname];

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("menu-open", open);
    if (open) window.__lenis?.stop(); else window.__lenis?.start();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <header className={`top${scrolled ? " lined" : ""}`}>
        <div className="wrap top-in">
          <Link href="/" className="brand" aria-label={`${site.name}, home`}>
            <span className="brand-name">{site.name}</span>
            {page && <span className="brand-page">/ {page}</span>}
          </Link>
          <nav className="nav" aria-label="Pages">
            {nav.slice(1).map((n) => (
              <Link key={n.href} href={n.href} className={`nav-link${pathname === n.href ? " on" : ""}`} aria-current={pathname === n.href ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="top-tools">
            <PullCord />
            <button className="burger" type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
              <span /><span />
            </button>
          </div>
        </div>
        <motion.span className="progress" style={{ scaleX: progress }} aria-hidden="true" />
      </header>

      <div className={`menu${open ? " open" : ""}`} id="menu" aria-hidden={!open} inert={!open}>
        <nav className="menu-links" aria-label="Menu">
          {nav.map((n, i) => (
            <Link key={n.href} href={n.href} style={{ transitionDelay: open ? `${i * 60}ms` : "0ms" }} aria-current={pathname === n.href ? "page" : undefined} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="menu-foot">
          <a href={site.whatsapp} target="_blank" rel="noopener">WhatsApp</a>
          <a href={`mailto:${site.email}`}>Email</a>
          <a href={site.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          <a href={site.github} target="_blank" rel="noopener">GitHub</a>
        </div>
      </div>
    </>
  );
}
