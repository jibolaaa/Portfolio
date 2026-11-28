"use client";

import { Rise } from "../Motion";
import { Arrow } from "../Icons";
import { about, skills, stackWords } from "@/lib/about";
import { site } from "@/lib/site";

/* A moving line of the tools I use. */
export function Ticker() {
  const words = [...stackWords, ...stackWords];
  return (
    <div className="ticker" aria-label={`Tools I use: ${stackWords.join(", ")}`}>
      <div className="ticker-in" aria-hidden="true">
        {words.map((w, i) => <span key={i}>{w}<i>/</i></span>)}
      </div>
    </div>
  );
}

/* Education, experience, skills and the CV, the same on every About layout. */
export default function Facts() {
  return (
    <div className="facts">
      <Ticker />
      <div className="wrap facts-grid">
        <Rise className="fact">
          <p className="label">What I’m good at</p>
          <ul className="good">
            {about.goodAt.map((g) => <li key={g.t}><b>{g.t}</b><span>{g.d}</span></li>)}
          </ul>
        </Rise>
        <Rise className="fact" delay={0.06}>
          <p className="label">Education</p>
          <p className="fact-big">B.Sc. Software Engineering</p>
          <p className="fact-sub">Bowen University, Iwo, 2026</p>
          <p className="fact-sub">{about.nysc}</p>
        </Rise>
        <Rise className="fact" delay={0.1}>
          <p className="label">Experience</p>
          <p className="fact-big">IT Technician Assistant (SIWES)</p>
          <p className="fact-sub">SIFAX Group, Tin Can Island, Lagos. 2025, 6 months</p>
        </Rise>
        <Rise className="fact fact-wide" delay={0.06}>
          <p className="label">Skills</p>
          <dl className="skills">
            {skills.map((s) => <div key={s.k}><dt>{s.k}</dt><dd>{s.v}</dd></div>)}
          </dl>
        </Rise>
        <Rise className="fact fact-cv" delay={0.1}>
          <p className="label">CV</p>
          <a className="ul big" href={site.cv} download>Download my CV<Arrow down /></a>
          <p className="fact-sub">One page, PDF</p>
        </Rise>
      </div>
    </div>
  );
}
