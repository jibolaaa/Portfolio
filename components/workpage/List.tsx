"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import ProjectCover from "../ProjectCover";
import { Links, Meta, Points, StackList } from "./parts";
import { projects } from "@/lib/site";

/* A list of the projects. Tap a row to open it; on laptops the cover floats beside the cursor over closed rows. */
export default function List() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<string | null>(projects[0].slug);
  const [hover, setHover] = useState<string | null>(null);
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });

  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (projects.some((p) => p.slug === h)) setOpen(h);
  }, []);

  return (
    <div className="wrap wl" onPointerMove={(e) => { if (e.pointerType === "mouse") { x.set(e.clientX); y.set(e.clientY); } }} onPointerLeave={() => setHover(null)}>
      {projects.map((p) => {
        const isOpen = open === p.slug;
        return (
          <article key={p.slug} id={p.slug} className={`wl-row${isOpen ? " open" : ""}`}>
            <button
              type="button"
              className="wl-head"
              aria-expanded={isOpen}
              aria-controls={`${p.slug}-more`}
              onClick={() => setOpen(isOpen ? null : p.slug)}
              onPointerEnter={(e) => { if (e.pointerType === "mouse") setHover(p.slug); }}
              onPointerLeave={(e) => { if (e.pointerType === "mouse") setHover(null); }}
            >
              <span className="wl-no">{p.no}</span>
              <span className="wl-t">{p.title}</span>
              <span className="wl-k">{p.kind}</span>
              <span className="wl-y">{p.year ?? "Concept"}</span>
              <span className="wl-plus" aria-hidden="true" />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${p.slug}-more`}
                  className="wl-more"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <div className="wl-inner">
                    <div className="wl-cover"><ProjectCover slug={p.slug} sizes="(min-width: 900px) 520px, 92vw" /></div>
                    <div className="wl-text">
                      <Meta p={p} />
                      <p className="case-sum">{p.summary}</p>
                      <Points p={p} />
                      <StackList p={p} />
                      <Links p={p} />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </article>
        );
      })}
      <motion.div className={`peek${hover && hover !== open ? " on" : ""}`} style={{ x: sx, y: sy }} aria-hidden="true">
        {projects.map((p) => (
          <div key={p.slug} className={`peek-img${hover === p.slug ? " cur" : ""}`}><ProjectCover slug={p.slug} sizes="340px" /></div>
        ))}
      </motion.div>
    </div>
  );
}
