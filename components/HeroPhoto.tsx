"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/* Ibrahim's photo, printed and dropped beside the intro. It drifts up a little as you scroll. */
export default function HeroPhoto() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -70]);
  return (
    <motion.div className="hero-photo" style={{ y: drift }}>
      {/* It drops in with CSS (.drop-css), so it shows without waiting for the scripts; the tilt and hover are motion's. */}
      <motion.figure
        className="pol-frame print drop-css"
        style={{ "--d": ".55s", "--y": "70px", "--r": "3.2deg" } as CSSProperties}
        initial={false}
        animate={{ rotate: reduce ? 0 : 3.2 }}
        whileHover={reduce ? undefined : { rotate: 0, y: -10, scale: 1.02, transition: { type: "spring", stiffness: 260, damping: 18 } }}
        whileTap={{ scale: 0.98 }}
      >
        <span className="pol-media tall">
          <Image src="/img/ibrahim-4x5.webp" alt="Ibrahim Raji in an olive jacket and tie" fill priority sizes="(min-width: 900px) 30vw, 36vw" style={{ objectFit: "cover" }} />
        </span>
        <figcaption className="pol-cap">Ibrahim Raji</figcaption>
      </motion.figure>
    </motion.div>
  );
}
