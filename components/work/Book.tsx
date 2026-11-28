"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { Link } from "next-view-transitions";
import { useRef, useState, type ReactNode } from "react";
import ProjectCover from "../ProjectCover";
import { Arrow } from "../Icons";
import { AllWork } from "./Showcase";
import Prints from "./Prints";
import { projects, type Project } from "@/lib/site";

/* A book of the projects. Scrolling turns the pages: notes on the left, the project's photo on the right. */
const N = projects.length;
const FAN = 2.2;
const pad = (n: number) => String(n).padStart(2, "0");
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function Book() {
  const reduce = useReducedMotion();
  return reduce ? <Prints /> : <OpenBook />;
}

function OpenBook() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const turns = useSpring(useTransform(scrollYProgress, [0.04, 0.96], [0, N]), { stiffness: 110, damping: 24, mass: 0.5 });
  const [spread, setSpread] = useState(0);
  useMotionValueEvent(turns, "change", (v) => setSpread(Math.min(N, Math.max(0, Math.round(v)))));

  const p = projects[Math.min(spread, N - 1)];
  return (
    <>
      <div ref={ref} className="book-scroll" style={{ height: `calc(100svh + ${N} * var(--turn))` }}>
        <div className="book-pin">
          <div className="wrap book-top">
            <span className="w-kind">{spread < N ? `${pad(spread + 1)} / ${pad(N)}` : "The end"}</span>
            <span className={`w-kind book-cue${spread > 0 ? " gone" : ""}`}>Scroll to turn the page</span>
          </div>
          <div className="book-stage">
            <div className="book">
              <div className="book-shadow" aria-hidden="true" />
              <Cover turns={turns} side="inside"><div className="face back"><Note p={projects[0]} /></div></Cover>
              <Cover turns={turns} side="back"><div className="face front"><End /></div></Cover>
              {projects.map((q, i) => <Leaf key={q.slug} i={i} turns={turns} p={q} next={projects[i + 1]} />)}
            </div>
          </div>
          <div className="wrap book-foot">
            <Link href={spread < N ? `/work#${p.slug}` : "/work"} className="ul">{spread < N ? `Open ${p.title}` : "Open the Work page"}<Arrow /></Link>
          </div>
        </div>
      </div>
      <AllWork hint="Scroll to turn the pages, tap a photo to open it" />
    </>
  );
}

/* The inside of the front cover (left) and the back cover (right) never turn; they only settle as pages land on them. */
function Cover({ turns, side, children }: { turns: MotionValue<number>; side: "inside" | "back"; children: ReactNode }) {
  const rotateY = useTransform(turns, (s) => (side === "inside" ? -180 - Math.min(N, Math.max(0, s)) * FAN : Math.max(0, N - s) * FAN));
  return <motion.div className="leaf fixed" style={{ rotateY }}>{children}</motion.div>;
}

/* Each page rests flat when it is on top of its pile; the pages under it fan out a little. */
function Leaf({ i, turns, p, next }: { i: number; turns: MotionValue<number>; p: Project; next?: Project }) {
  const t = useTransform(turns, [i + 0.18, i + 0.82], [0, 1], { clamp: true });
  const rotateY = useTransform([turns, t], ([s, v]) => {
    const right = Math.max(0, i - (s as number)) * FAN;
    const left = -180 - Math.max(0, (s as number) - 1 - i) * FAN;
    return right + (left - right) * ease(v as number);
  });
  /* Light falls off the page as it lifts, and comes back as it lands. */
  const frontShade = useTransform(t, [0, 0.5], [0, 0.55], { clamp: true });
  const backShade = useTransform(t, [0.5, 1], [0.55, 0], { clamp: true });
  return (
    <motion.div className="leaf" style={{ rotateY, zIndex: N - i }}>
      <Link className="face front" href={`/work#${p.slug}`} data-cursor="View" aria-label={`${p.title}, ${p.kind}`} draggable={false}>
        <ProjectCover slug={p.slug} sizes="(min-width: 900px) 340px, 44vw" />
        <span className="page-cap">{p.no} / {p.kind}</span>
        <motion.span className="shade" style={{ opacity: frontShade }} aria-hidden="true" />
      </Link>
      <div className="face back">
        {next ? <Note p={next} /> : <Index />}
        <motion.span className="shade" style={{ opacity: backShade }} aria-hidden="true" />
      </div>
    </motion.div>
  );
}

function Note({ p }: { p: Project }) {
  return (
    <div className="note">
      <span className="note-no">{p.no}</span>
      <span className="note-kind">{p.kind}{p.year ? `, ${p.year}` : ""}</span>
      <span className="note-title">{p.title}</span>
      <span className="note-line">{p.line}</span>
      <Link href={`/work#${p.slug}`} className="note-go">View project<Arrow /></Link>
    </div>
  );
}

function Index() {
  return (
    <div className="note">
      <span className="note-kind">In this book</span>
      <ol className="note-list">
        {projects.map((p) => (
          <li key={p.slug}><Link href={`/work#${p.slug}`}><span>{p.no}</span>{p.title}</Link></li>
        ))}
      </ol>
    </div>
  );
}

function End() {
  return (
    <Link href="/work" className="note end-page" data-cursor="Open">
      <span className="note-kind">More on the Work page</span>
      <span className="end-big">All {N} projects, with what each one does.</span>
      <span className="note-go">See all work<Arrow /></span>
    </Link>
  );
}
