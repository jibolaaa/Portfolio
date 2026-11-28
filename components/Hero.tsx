"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { LagosTime, Line, Magnetic, Rise } from "./Motion";
import { Arrow, Chat } from "./Icons";
import HeroPhoto from "./HeroPhoto";
import { site } from "@/lib/site";
import { usePick } from "@/lib/preview";

const spring = { type: "spring", stiffness: 70, damping: 14 } as const;

/* The first screen. The photo has three versions to choose from on the preview. */
export default function Hero() {
  const [photo] = usePick("photo");
  return (
    <section id="top" className={`hero wrap ph-${photo}`}>
      <Rise inView={false} delay={0.05} y={10} className="meta-row">
        <span>{site.fullName}</span>
        <span className="meta-place">{site.city}<LagosTime /></span>
      </Rise>
      <div className="hero-grid">
        <div className="hero-copy">
          {photo === "print" && <SmallPrint />}
          {photo === "cutout" && <Cutout />}
          <Rise inView={false} delay={0.15} y={12} as="p" className="eyebrow">My portfolio</Rise>
          <h1 className="display">
            <Line delay={0.2}>Hi, I’m{photo === "inline" && <> <Pill /></>}</Line>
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
        {photo === "print" && <HeroPhoto />}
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
  return (
    <motion.figure
      className="pol-frame print-sm"
      initial={{ opacity: 0, y: reduce ? 0 : 50, rotate: 0 }}
      animate={{ opacity: 1, y: 0, rotate: reduce ? 0 : 4.5 }}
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

/* The photo inside the name: a rounded window that opens after the words rise. */
function Pill() {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className="pill"
      initial={{ width: reduce ? "1.3em" : "0em" }}
      animate={{ width: "1.3em" }}
      transition={{ type: "spring", stiffness: 90, damping: 16, delay: reduce ? 0 : 0.95 }}
      whileHover={reduce ? undefined : { width: "1.62em" }}
    >
      <motion.span className="pill-in" initial={{ scale: reduce ? 1 : 1.35 }} animate={{ scale: 1 }} transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1], delay: reduce ? 0 : 0.95 }}>
        <Image src="/img/ibrahim-pill.webp" alt="" fill priority sizes="(min-width: 900px) 260px, 110px" style={{ objectFit: "cover", objectPosition: "52% 30%" }} />
      </motion.span>
    </motion.span>
  );
}

/* The cut-out photo stands beside the heading and steps in front of the end of the name. */
function Cutout() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -50]);
  return (
    <motion.div className="cut" style={{ y: drift }} aria-hidden="true">
      <motion.span
        className="cut-in"
        initial={{ opacity: 0, y: reduce ? 0 : 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1], delay: 0.45 }}
      >
        <Image src="/img/ibrahim-cut.webp" alt="" fill priority sizes="(min-width: 900px) 440px, 60vw" style={{ objectFit: "contain", objectPosition: "50% 100%" }} />
      </motion.span>
    </motion.div>
  );
}
