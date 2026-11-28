"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import ProjectCover from "../ProjectCover";
import { Links, Meta, StackList } from "./parts";
import { projects, type Project } from "@/lib/site";

/* Cards that stack as you scroll: each project slides over the last, which settles back behind it. */
export default function StackCards() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="wrap deck">
      {projects.map((p, i) => <Card key={p.slug} p={p} i={i} progress={scrollYProgress} />)}
    </div>
  );
}

function Card({ p, i, progress }: { p: Project; i: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion();
  const n = projects.length;
  const scale = useTransform(progress, [i / n, 1], [1, reduce ? 1 : 1 - (n - 1 - i) * 0.05]);
  const dim = useTransform(progress, [i / n, Math.min(1, (i + 1) / n)], [0, i === n - 1 || reduce ? 0 : 0.4]);
  return (
    <div id={p.slug} className="deck-slot" style={{ top: `calc(var(--deck-top) + ${i * 16}px)` }}>
      <motion.article className="deck-card" style={{ scale }}>
        <div className="deck-cover"><ProjectCover slug={p.slug} sizes="(min-width: 900px) 620px, 92vw" /></div>
        <div className="deck-text">
          <Meta p={p} />
          <h2 className="deck-title">{p.title}</h2>
          <p className="case-sum">{p.summary}</p>
          <StackList p={p} />
          <Links p={p} />
        </div>
        <motion.span className="deck-dim" style={{ opacity: dim }} aria-hidden="true" />
      </motion.article>
    </div>
  );
}
