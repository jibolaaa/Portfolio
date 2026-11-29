"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const ease = [0.2, 0.8, 0.2, 1] as const;

/* One line of a heading that rises out of a mask and comes into focus.
   On load it runs in CSS (.ln-css in globals.css), so it starts as soon as the page arrives instead of waiting for the scripts.
   Lines further down the page rise when scrolled into view. */
export function Line({ children, delay = 0, className = "", inView = false }: { children: ReactNode; delay?: number; className?: string; inView?: boolean }) {
  if (!inView) {
    return (
      <span className={`ln ${className}`}>
        <span className="ln-in ln-css" style={{ "--d": `${delay}s` } as CSSProperties}>{children}</span>
      </span>
    );
  }
  return <LineInView delay={delay} className={className}>{children}</LineInView>;
}

function LineInView({ children, delay, className }: { children: ReactNode; delay: number; className: string }) {
  const reduce = useReducedMotion();
  const hidden = { y: reduce ? 0 : "108%", opacity: reduce ? 0 : 1, filter: reduce ? "none" : "blur(10px)" };
  /* The blur is dropped once the line has landed: Safari clips a filtered line to its box, which cut off the tails of y, p and j. */
  const shown = { y: 0, opacity: 1, filter: reduce ? "none" : "blur(0px)", transitionEnd: { filter: "none" } };
  return (
    <span className={`ln ${className}`}>
      <motion.span
        className="ln-in"
        initial={hidden}
        whileInView={shown}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ duration: reduce ? 0.4 : 1, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

type RiseProps = { children: ReactNode; delay?: number; className?: string; inView?: boolean; y?: number; as?: "div" | "p" | "li" | "section" | "figure" };

/* Fades and lifts in: on load in CSS (.rise-css), or with scripts when scrolled into view. */
export function Rise({ children, delay = 0, className = "", inView = true, y = 28, as = "div" }: RiseProps) {
  if (!inView) {
    const Tag = as;
    return <Tag className={`rise-css ${className}`} style={{ "--d": `${delay}s`, "--y": `${y}px` } as CSSProperties}>{children}</Tag>;
  }
  return <RiseInView delay={delay} className={className} y={y} as={as}>{children}</RiseInView>;
}

function RiseInView({ children, delay = 0, className = "", y = 28, as = "div" }: RiseProps) {
  const reduce = useReducedMotion();
  const M = motion[as] as typeof motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </M>
  );
}

/* Buttons that lean towards the cursor on laptops. */
export function Magnetic({ children, strength = 0.28 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const [fine, setFine] = useState(false);
  useEffect(() => {
    setFine(window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  return (
    <motion.span
      ref={ref}
      className="mag"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (!fine || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength * 1.3);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.span>
  );
}

/* The time in Lagos, with a softly blinking colon. */
export function LagosTime() {
  const [parts, setParts] = useState<[string, string] | null>(null);
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-US", { timeZone: "Africa/Lagos", hour: "numeric", minute: "2-digit" });
    const tick = () => { const s = f.format(new Date()); const i = s.indexOf(":"); setParts([s.slice(0, i), s.slice(i + 1)]); };
    tick();
    const id = window.setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  if (!parts) return <span className="clock" aria-hidden="true">&nbsp;</span>;
  return (
    <span className="clock">
      {parts[0]}<span className="colon">:</span>{parts[1]}
    </span>
  );
}
