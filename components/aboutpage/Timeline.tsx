"use client";

import { motion, useInView, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Rise } from "../Motion";
import AboutIntro from "./Intro";
import Facts from "./Facts";
import Strip from "./Strip";
import { about, timeline } from "@/lib/about";

/* The story year by year. The year stays pinned while its part scrolls past, and a line fills as you go. */
export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.55", "end 0.55"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <>
      <AboutIntro />
      <div ref={ref} className="wrap tl">
        <span className="tl-track" aria-hidden="true"><motion.span className="tl-fill" style={{ scaleY: fill }} /></span>
        <ol>{timeline.map((t, i) => <Item key={i} t={t} />)}</ol>
      </div>
      <div className="wrap ab-more">
        <Rise as="p" className="ab-off">{about.off}</Rise>
      </div>
      <Facts />
    </>
  );
}

function Item({ t }: { t: (typeof timeline)[number] }) {
  const ref = useRef<HTMLLIElement>(null);
  const on = useInView(ref, { margin: "-42% 0px -42% 0px" });
  return (
    <li ref={ref} className={`tl-item${on ? " on" : ""}`}>
      <div className="tl-year">{t.year}</div>
      <div className="tl-body">
        <h3>{t.title}</h3>
        <p>{t.text}</p>
        <Strip media={t.media} cover={t.cover} />
      </div>
    </li>
  );
}
