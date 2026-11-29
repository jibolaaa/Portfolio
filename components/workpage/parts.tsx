"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { Arrow } from "../Icons";
import { unsplash, type Project } from "@/lib/site";

export function Meta({ p }: { p: Project }) {
  return (
    <p className="meta-line">
      <span className="w-kind">{p.no} / {p.kind}{p.year ? `, ${p.year}` : ""}</span>
      <span className="tag">{p.note}</span>
    </p>
  );
}

export function Links({ p, big = false }: { p: Project; big?: boolean }) {
  return (
    <div className="links">
      {p.links.map((l) => (
        <a key={l.href} className={`ul${big ? " big" : ""}`} href={l.href} target="_blank" rel="noopener">{l.label}<Arrow /></a>
      ))}
    </div>
  );
}

export function StackList({ p }: { p: Project }) {
  return <ul className="stack" aria-label="Built with">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>;
}

export function Points({ p }: { p: Project }) {
  return <ul className="points">{p.points.map((t) => <li key={t}>{t}</li>)}</ul>;
}

/* A picture uncovered from the bottom as it scrolls in, drifting a little while you scroll past it. */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-5%", "5%"]);
  return (
    <motion.div
      ref={ref}
      className={`reveal ${className}`}
      initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.1, ease: [0.7, 0, 0.2, 1] }}
    >
      <motion.div className="reveal-in" style={{ y, scale: reduce ? 1 : 1.04 }}>{children}</motion.div>
    </motion.div>
  );
}

export function Photo({ id, alt, sizes }: { id: string; alt: string; sizes: string }) {
  return <Image src={id.startsWith("/") ? id : unsplash(id, 1200)} alt={alt} fill sizes={sizes} style={{ objectFit: "cover" }} />;
}
