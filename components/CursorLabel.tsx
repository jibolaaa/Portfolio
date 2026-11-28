"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/* Laptops: a round label follows the cursor over anything marked with data-cursor ("View", "Drag", a project name). */
export default function CursorLabel() {
  const [fine, setFine] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [text, setText] = useState("");
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 600, damping: 42, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 600, damping: 42, mass: 0.4 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;
    setFine(true);
    let last: Element | null = null;
    const find = (t: EventTarget | null) => (t instanceof Element ? t.closest("[data-cursor]") : null);
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      const el = find(e.target);
      if (el !== last) {
        last = el;
        const v = el?.getAttribute("data-cursor") || null;
        setLabel(v);
        if (v) setText(v);
      }
    };
    const leave = () => { last = null; setLabel(null); };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  if (!fine) return null;
  return (
    <motion.div className={`cursor${label ? " on" : ""}`} style={{ x: sx, y: sy }} aria-hidden="true">
      <span>{text}</span>
    </motion.div>
  );
}
