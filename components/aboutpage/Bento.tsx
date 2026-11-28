"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { Link } from "../TLink";
import { LagosTime } from "../Motion";
import { Arrow } from "../Icons";
import { Ticker } from "./Facts";
import { about, skills } from "@/lib/about";
import { site } from "@/lib/site";

/* Everything about me as tiles of different sizes. */
export default function Bento() {
  return (
    <div className="wrap bento">
      <Tile i={0} className="b-photo">
        <Image src="/img/ibrahim-full.webp" alt="Ibrahim Raji seated on a wooden stool in an olive jacket and tie" fill priority sizes="(min-width: 900px) 46vw, 92vw" style={{ objectFit: "cover", objectPosition: "50% 22%" }} />
        <span className="b-cap">{site.city}<LagosTime /></span>
      </Tile>
      <Tile i={1} className="b-intro"><p className="b-big">{about.intro}</p></Tile>
      <Tile i={2} className="b-now">
        <p className="label"><span className="live" aria-hidden="true" />Open to work</p>
        <p>{about.now}</p>
        <p className="fact-sub">{about.nysc}</p>
      </Tile>
      <Tile i={3} className="b-fire">
        <p className="label">Final-year project</p>
        <p className="b-grade">A</p>
        <p>FireSafe, built with a friend. We made a lot of memories building it.</p>
        <Link href="/work#firesafe" className="ul">See FireSafe<Arrow /></Link>
      </Tile>
      <Tile i={4} className="b-good">
        <p className="label">What I’m good at</p>
        <ul className="good">{about.goodAt.map((g) => <li key={g.t}><b>{g.t}</b><span>{g.d}</span></li>)}</ul>
      </Tile>
      <Tile i={5} className="b-edu">
        <p className="label">Education</p>
        <p className="fact-big">B.Sc. Software Engineering</p>
        <p className="fact-sub">Bowen University, 2026</p>
      </Tile>
      <Tile i={6} className="b-exp">
        <p className="label">Experience</p>
        <p className="fact-big">SIWES at SIFAX Group</p>
        <p className="fact-sub">IT support, 2025, 6 months</p>
      </Tile>
      <Tile i={7} className="b-stack"><p className="label">Tools I use</p><Ticker /></Tile>
      <Tile i={8} className="b-off">
        <p className="label">Off the clock</p>
        <p className="b-games"><span>CODM</span><span>FC</span><span>Doom-scrolling</span></p>
      </Tile>
      <Tile i={9} className="b-skills">
        <p className="label">Skills</p>
        <dl className="skills">{skills.map((s) => <div key={s.k}><dt>{s.k}</dt><dd>{s.v}</dd></div>)}</dl>
      </Tile>
      <motion.a href={site.cv} download className="tile b-cv" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1], delay: 0.1 }} whileHover={{ y: -6 }}>
        <p className="label">CV</p>
        <p className="b-big">Download my CV</p>
        <span className="b-cv-ar"><Arrow down /></span>
      </motion.a>
    </div>
  );
}

function Tile({ i, className, children }: { i: number; className: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`tile ${className}`}
      initial={{ opacity: 0, y: reduce ? 0 : 30, scale: reduce ? 1 : 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1], delay: (i % 4) * 0.06 }}
      whileHover={reduce ? undefined : { y: -6 }}
    >
      {children}
    </motion.div>
  );
}
