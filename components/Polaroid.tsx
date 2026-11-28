"use client";

import { motion, useReducedMotion } from "motion/react";
import { Link } from "next-view-transitions";
import ProjectCover from "./ProjectCover";
import type { Project } from "@/lib/site";

/* A project printed like a photo and dropped on the table at an angle. It straightens when you reach for it. */
export default function Polaroid({ p, i }: { p: Project; i: number }) {
  const reduce = useReducedMotion();
  return (
    <article className={`pol pol-${i % 2 ? "r" : "l"}`}>
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 70, rotate: 0 }}
        whileInView={{ opacity: 1, y: 0, rotate: reduce ? 0 : p.tilt }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ type: "spring", stiffness: 70, damping: 14, mass: 0.9 }}
      >
        <motion.div whileHover={reduce ? undefined : { rotate: -p.tilt, y: -10, scale: 1.015 }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
          <Link href={`/work#${p.slug}`} className="pol-frame" data-cursor="View" aria-label={`${p.title}, ${p.kind}`}>
            <span className="pol-media" style={{ viewTransitionName: `cover-${p.slug}` }}>
              <ProjectCover slug={p.slug} />
            </span>
            <span className="pol-cap">{p.no} / {p.kind}</span>
          </Link>
        </motion.div>
      </motion.div>
      <motion.div
        className="pol-meta"
        initial={{ opacity: 0, y: reduce ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1], delay: 0.15 }}
      >
        <h3>{p.title}{p.year && <span>{p.year}</span>}</h3>
        <p>{p.line}</p>
      </motion.div>
    </article>
  );
}
