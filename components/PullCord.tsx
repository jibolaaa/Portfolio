"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { currentTheme, switchTheme, type Theme } from "@/lib/theme";

const REST = 30;      // cord length at rest, px
const TRIGGER = 34;   // pull this far to switch
const MAX = 76;       // how far it stretches

/* A lamp cord hanging from the top of the screen. Pull it down and let go to switch the theme. */
export default function PullCord() {
  const pull = useMotionValue(0);
  const sway = useMotionValue(0);
  const length = useTransform(pull, (p) => REST + p);
  const beadY = useTransform(pull, (p) => REST + p);
  const bead = useRef<HTMLSpanElement>(null);
  const start = useRef<{ y: number; id: number } | null>(null);
  const moved = useRef(false);
  const [theme, setTheme] = useState<Theme>("dark");
  const [hint, setHint] = useState(false);

  useEffect(() => {
    setTheme(currentTheme());
    const on = (e: Event) => setTheme((e as CustomEvent<Theme>).detail);
    window.addEventListener("themechange", on);
    let seen = false;
    try { seen = localStorage.getItem("cord-seen") === "1"; } catch {}
    const t1 = seen ? 0 : window.setTimeout(() => setHint(true), 1800);
    const t2 = seen ? 0 : window.setTimeout(() => setHint(false), 6500);
    return () => { window.removeEventListener("themechange", on); clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const flip = () => {
    const r = bead.current?.getBoundingClientRect();
    const x = r ? r.left + r.width / 2 : innerWidth - 40;
    const y = r ? r.top + r.height / 2 : 40;
    setHint(false);
    try { localStorage.setItem("cord-seen", "1"); } catch {}
    switchTheme(x, y);
  };

  const release = (fromPull: number) => {
    animate(pull, 0, { type: "spring", stiffness: 520, damping: 11, mass: 0.6 });
    const kick = Math.min(fromPull, MAX) / MAX;
    animate(sway, [0, 9 * kick + 3, -6 * kick - 2, 3 * kick, 0], { duration: 1.1, ease: "easeOut" });
  };

  const tug = () => {
    animate(pull, [0, TRIGGER + 8, 0], { duration: 0.55, ease: [0.3, 0.7, 0.3, 1], times: [0, 0.35, 1] });
    animate(sway, [0, 7, -4, 2, 0], { duration: 1, ease: "easeOut" });
    window.setTimeout(flip, 180);
  };

  const onDown = (e: React.PointerEvent) => {
    start.current = { y: e.clientY, id: e.pointerId };
    moved.current = false;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!start.current) return;
    const dy = e.clientY - start.current.y;
    if (Math.abs(dy) > 3) moved.current = true;
    const d = Math.max(0, dy);
    pull.set(d <= MAX ? d : MAX + (d - MAX) * 0.15);
  };
  const onUp = () => {
    if (!start.current) return;
    const p = pull.get();
    start.current = null;
    if (!moved.current) { tug(); return; }
    if (p >= TRIGGER) flip();
    release(p);
  };

  const label = theme === "dark" ? "Pull for the light theme" : "Pull for the dark theme";

  return (
    <div className="cord">
      <motion.button
        type="button"
        className="cord-hit"
        aria-label={label}
        title={label}
        style={{ rotate: sway }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tug(); } }}
      >
        <motion.span className="cord-line" style={{ height: length }} aria-hidden="true" />
        <motion.span ref={bead} className="cord-bead" style={{ y: beadY }} aria-hidden="true" />
      </motion.button>
      <span className={`cord-hint${hint ? " on" : ""}`} aria-hidden="true">Pull me</span>
    </div>
  );
}
