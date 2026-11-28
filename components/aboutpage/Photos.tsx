"use client";

import Image from "next/image";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useState } from "react";
import ProjectCover from "../ProjectCover";
import { Rise } from "../Motion";
import { Next } from "../Icons";
import Facts from "./Facts";
import { about, timeline } from "@/lib/about";
import type { Slug } from "@/lib/site";

type Card = { cap: string; src?: string; fit?: "contain"; slug?: Slug; tilt: number };
const cards: Card[] = [
  { cap: "That’s me", src: "/img/ibrahim-4x5.webp", tilt: -3 },
  { cap: "FireSafe, the app my friend and I built", src: "/img/firesafe-dashboard.webp", fit: "contain", tilt: 4 },
  { cap: "STRIDE, the store and its back office", slug: "stride", tilt: -5 },
  { cap: "Golden Hour, a café concept", slug: "golden-hour", tilt: 3 },
  { cap: "Terra House, a hotel concept", slug: "terra-house", tilt: -2 },
];

/* A pile of photos you can drag and flick away; the story sits beside it. */
export default function Photos() {
  const [order, setOrder] = useState(cards.map((_, i) => i));
  const next = () => setOrder((o) => [...o.slice(1), o[0]]);
  const top = cards[order[0]];
  return (
    <>
      <div className="wrap ps-wrap">
        <div className="ps-col">
          <div className="ps" aria-roledescription="photo stack">
            {[...order].reverse().map((idx) => <PhotoCard key={idx} c={cards[idx]} depth={order.indexOf(idx)} onGone={next} />)}
          </div>
          <div className="ps-foot">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={top.cap} className="ps-cap" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>{top.cap}</motion.p>
            </AnimatePresence>
            <span className="w-kind">{order[0] + 1} / {cards.length}</span>
            <button type="button" className="round" aria-label="Next photo" onClick={next}><Next /></button>
          </div>
          <p className="hint"><span className="hint-dot" aria-hidden="true" />Drag or tap the photo to flick through</p>
        </div>
        <div className="ps-text">
          <AboutIntroText />
        </div>
      </div>
      <Facts />
    </>
  );
}

function AboutIntroText() {
  return (
    <>
      <Rise inView={false} delay={0.4} as="p" className="lede ab-lede">{about.intro}</Rise>
      {timeline.slice(1).map((t, i) => (
        <Rise key={i} as="p" className="ps-p" delay={0.04 * i}><b>{t.year}. {t.title}.</b> {t.text}</Rise>
      ))}
      <Rise as="p" className="ab-off">{about.off}</Rise>
    </>
  );
}

function PhotoCard({ c, depth, onGone }: { c: Card; depth: number; onGone: () => void }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const spin = useTransform(x, [-300, 300], [-16, 16]);
  const isTop = depth === 0;
  const fling = (dir: number) => {
    animate(x, dir * 620, { duration: reduce ? 0 : 0.35, ease: [0.4, 0, 1, 1] }).then(() => { onGone(); x.set(0); });
  };
  return (
    <motion.div
      className="ps-card"
      style={{ x, rotate: isTop ? spin : 0, zIndex: 20 - depth, pointerEvents: isTop ? "auto" : "none" }}
      animate={{ scale: 1 - Math.min(depth, 3) * 0.045, y: Math.min(depth, 3) * 14, opacity: depth > 3 ? 0 : 1 }}
      transition={{ type: "spring", stiffness: 220, damping: 24 }}
      drag={isTop ? "x" : false}
      dragElastic={0.9}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={(_, info) => {
        if (Math.abs(info.offset.x) > 100 || Math.abs(info.velocity.x) > 600) fling(Math.sign(info.offset.x || info.velocity.x) || 1);
      }}
      onTap={() => { if (isTop) fling(1); }}
      data-cursor={isTop ? "Drag" : undefined}
    >
      <div className="ps-tilt" style={{ transform: `rotate(${isTop ? 0 : c.tilt}deg)` }}>
        <div className={`ps-media${c.fit ? " fit" : ""}`}>
          {c.src ? <Image src={c.src} alt={c.cap} fill sizes="(min-width: 900px) 380px, 70vw" style={{ objectFit: c.fit || "cover" }} draggable={false} /> : c.slug ? <ProjectCover slug={c.slug} sizes="(min-width: 900px) 380px, 70vw" /> : null}
        </div>
        <span className="ps-cap-in">{c.cap}</span>
      </div>
    </motion.div>
  );
}
