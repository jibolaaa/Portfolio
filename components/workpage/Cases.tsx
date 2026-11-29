"use client";

import ProjectCover from "../ProjectCover";
import { Line, Rise } from "../Motion";
import { Links, Meta, Photo, Points, Reveal, StackList } from "./parts";
import { projects } from "@/lib/site";

/* One large section per project: the cover, what it does, what I built, the stack and the links. */
export default function Cases() {
  return (
    <>
      <nav className="wrap case-index" aria-label="Projects on this page">
        {projects.map((p) => (
          <a key={p.slug} href={`#${p.slug}`} className="ci">
            <span className="ci-no">{p.no}</span>
            <span className="ci-t">{p.title}</span>
            <span className="ci-k">{p.kind}</span>
          </a>
        ))}
      </nav>
      {projects.map((p) => (
        <article key={p.slug} id={p.slug} className="wrap case">
          <Reveal className="case-cover"><ProjectCover slug={p.slug} sizes="(min-width: 900px) 1120px, 92vw" /></Reveal>
          <div className="case-body">
            <div className="case-main">
              <Meta p={p} />
              <h2 className="case-title"><Line inView>{p.title}</Line></h2>
              <Rise as="p" className="case-sum">{p.summary}</Rise>
              <Rise delay={0.08}><Links p={p} big /></Rise>
            </div>
            <Rise className="case-side" delay={0.12}>
              <p className="label">What I built</p>
              <Points p={p} />
              <p className="label">Built with</p>
              <StackList p={p} />
            </Rise>
          </div>
          {p.gallery.length > 0 && (
            <div className={`case-gallery${p.gallery.some((g) => g.screen) ? " screens" : ""}`}>
              {p.gallery.map((g) => (
                <Reveal key={g.src} className={`case-shot${g.wide ? " wide" : ""}`}>
                  <Photo id={g.src} alt={g.alt} sizes={g.screen ? (g.wide ? "(min-width: 900px) 1120px, 92vw" : "(min-width: 900px) 560px, 92vw") : "(min-width: 900px) 540px, 46vw"} />
                </Reveal>
              ))}
            </div>
          )}
        </article>
      ))}
    </>
  );
}
