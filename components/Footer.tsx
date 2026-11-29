"use client";

import { Link } from "@/components/TLink";
import { nav, site } from "@/lib/site";

export default function Footer() {
  const toTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-id">
            <Link href="/" className="brand-name">{site.name}</Link>
            <p>Software engineer and web developer in Lagos.</p>
          </div>
          <nav className="foot-col" aria-label="Pages">
            {nav.map((n) => <Link key={n.href} href={n.href} className="ul">{n.label}</Link>)}
          </nav>
          <div className="foot-col">
            <a className="ul" href={site.whatsapp} target="_blank" rel="noopener">WhatsApp</a>
            <a className="ul" href={`mailto:${site.email}`}>Email</a>
            <a className="ul" href={site.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            <a className="ul" href={site.github} target="_blank" rel="noopener">GitHub</a>
          </div>
        </div>
        <div className="foot-bot">
          <span>© 2026 {site.name}</span>
          <button type="button" className="ul to-top" onClick={toTop}>Back to top<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg></button>
        </div>
      </div>
    </footer>
  );
}
