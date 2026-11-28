"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { LagosTime, Line, Magnetic, Rise } from "./Motion";
import { Arrow, Chat } from "./Icons";
import HeroPhoto from "./HeroPhoto";
import { site } from "@/lib/site";
import { useReady } from "@/lib/intro";

const spring = { type: "spring", stiffness: 70, damping: 14 } as const;

/* The first screen. On phones a small print of the photo sits beside the heading; on laptops it has its own column. */
export default function Hero() {
  return (
    <section id="top" className="hero wrap ph-print">
      <Rise inView={false} delay={0.05} y={10} className="meta-row">
        <span>{site.fullName}</span>
        <span className="meta-place">{site.city}<LagosTime /></span>
      </Rise>
      <div className="hero-grid">
        <div className="hero-copy">
          <SmallPrint />
          <Rise inView={false} delay={0.15} y={12} as="p" className="eyebrow">My portfolio</Rise>
          <h1 className="display">
            <Line delay={0.2}>Hi, I’m</Line>
            <Line delay={0.32} className="serif accent name">Ibrahim.</Line>
          </h1>
          <Rise inView={false} delay={0.55} as="p" className="lede">
            I’m a software engineer in Lagos. I build websites, online stores and the systems behind them, so businesses can take orders, bookings and payments online.
          </Rise>
          <Rise inView={false} delay={0.68} className="cta">
            <a className="ul big" href="#selected">See my work<Arrow down /></a>
            <ChatButton />
          </Rise>
        </div>
        <HeroPhoto />
      </div>
    </section>
  );
}

/* Round button that opens WhatsApp. The label slides out on laptops. */
export function ChatButton({ label = "Message me on WhatsApp" }: { label?: string }) {
  return (
    <Magnetic strength={0.4}>
      <a className="chat-btn" href={site.whatsapp} target="_blank" rel="noopener" aria-label={label} data-tip="WhatsApp">
        <Chat />
      </a>
    </Magnetic>
  );
}

/* Phones: a small print of the photo beside "Hi, I'm", so it shows without scrolling. */
function SmallPrint() {
  const reduce = useReducedMotion();
  const ready = useReady();
  return (
    <motion.figure
      className="pol-frame print-sm"
      initial={{ opacity: 0, y: reduce ? 0 : 50, rotate: 0 }}
      animate={ready ? { opacity: 1, y: 0, rotate: reduce ? 0 : 4.5 } : { opacity: 0, y: reduce ? 0 : 50, rotate: 0 }}
      transition={{ ...spring, delay: 0.5 }}
      whileTap={{ rotate: 0, scale: 1.04 }}
    >
      <span className="pol-media tall">
        <Image src="/img/ibrahim-4x5.webp" alt="Ibrahim Raji in an olive jacket and tie" fill priority sizes="(min-width: 900px) 30vw, 36vw" style={{ objectFit: "cover" }} />
      </span>
      <figcaption className="pol-cap">Ibrahim</figcaption>
    </motion.figure>
  );
}
