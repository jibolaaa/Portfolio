"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import ProjectCover from "../ProjectCover";
import { Links, Meta, StackList } from "./parts";
import { projects } from "@/lib/site";

/* Big project names scroll past a picture that stays put; the picture changes to whichever name is in the middle. */
export default function Titles() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [seq, setSeq] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = items.current.indexOf(e.target as HTMLLIElement);
          if (i >= 0) setActive((a) => { if (a !== i) setSeq((s) => s + 1); return i; });
        });
      },
      { rootMargin: "-52% 0px -40% 0px" }
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const p = projects[active];
  return (
    <div className="wrap tt">
      <div className="tt-stage">
        <div className="tt-frame">
          <AnimatePresence initial={false}>
            <motion.div
              key={`${p.slug}-${seq}`}
              className="tt-cover"
              style={{ zIndex: seq + 1 }}
              initial={reduce ? { opacity: 0 } : { clipPath: "inset(100% 0% 0% 0%)" }}
              animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
              exit={{ opacity: 1, transition: { duration: 0.8 } }}
              transition={{ duration: 0.75, ease: [0.7, 0, 0.2, 1] }}
            >
              <ProjectCover slug={p.slug} sizes="(min-width: 900px) 560px, 92vw" />
            </motion.div>
          </AnimatePresence>
          <span className="tt-count">{p.no} / {String(projects.length).padStart(2, "0")}</span>
        </div>
      </div>
      <ol className="tt-list">
        {projects.map((q, i) => (
          <li key={q.slug} id={q.slug} ref={(el) => { items.current[i] = el; }} className={`tt-item${i === active ? " on" : ""}`}>
            <h2 className="tt-title">{q.title}</h2>
            <div className="tt-detail">
              <Meta p={q} />
              <p className="case-sum">{q.summary}</p>
              <StackList p={q} />
              <Links p={q} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
