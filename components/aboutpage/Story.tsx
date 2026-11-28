"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, type ReactNode } from "react";
import { Rise } from "../Motion";
import AboutIntro from "./Intro";
import Facts from "./Facts";
import { about } from "@/lib/about";

/* The story in big type; each word lights up as you scroll past it. */
export default function Story() {
  return (
    <>
      <AboutIntro />
      <div className="wrap"><Lit text={about.lit} /></div>
      <div className="wrap ab-more">
        <Rise as="p" className="ab-off">{about.off}</Rise>
        <Rise as="p" className="lede" delay={0.06}>{about.now}</Rise>
      </div>
      <Facts />
    </>
  );
}

function Lit({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="lit">
      {words.map((w, i) => <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>)}
    </p>
  );
}

function Word({ p, range, children }: { p: MotionValue<number>; range: [number, number]; children: ReactNode }) {
  const reduce = useReducedMotion();
  const opacity = useTransform(p, range, reduce ? [1, 1] : [0.14, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}
