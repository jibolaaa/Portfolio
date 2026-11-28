"use client";

import { motion, useReducedMotion } from "motion/react";
import ProjectCover from "../ProjectCover";
import { Links, Meta, StackList } from "./parts";
import { projects, type Project } from "@/lib/site";

/* The tilted photo prints in two columns, with the details and links under each. */
export default function PrintsGrid() {
  return <div className="wrap pols wp-pols">{projects.map((p, i) => <Print key={p.slug} p={p} i={i} />)}</div>;
}

function Print({ p, i }: { p: Project; i: number }) {
  const reduce = useReducedMotion();
  const main = p.links[0];
  return (
    <article id={p.slug} className={`pol pol-${i % 2 ? "r" : "l"}`}>
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 70, rotate: 0 }}
        whileInView={{ opacity: 1, y: 0, rotate: reduce ? 0 : p.tilt }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ type: "spring", stiffness: 70, damping: 14, mass: 0.9 }}
      >
        <motion.div whileHover={reduce ? undefined : { rotate: -p.tilt, y: -10, scale: 1.015 }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
          <a href={main.href} target="_blank" rel="noopener" className="pol-frame" data-cursor="Open" aria-label={`${p.title}: ${main.label}`}>
            <span className="pol-media"><ProjectCover slug={p.slug} sizes="(min-width: 900px) 520px, 90vw" /></span>
            <span className="pol-cap">{p.no} / {p.kind}</span>
          </a>
        </motion.div>
      </motion.div>
      <motion.div
        className="pol-meta wp-meta"
        initial={{ opacity: 0, y: reduce ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1], delay: 0.15 }}
      >
        <h2 className="wp-title">{p.title}{p.year && <span>{p.year}</span>}</h2>
        <Meta p={p} />
        <p className="case-sum">{p.summary}</p>
        <StackList p={p} />
        <Links p={p} />
      </motion.div>
    </article>
  );
}
