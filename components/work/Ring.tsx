"use client";

import { AnimatePresence, animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from "motion/react";
import { Link } from "next-view-transitions";
import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import ProjectCover from "../ProjectCover";
import { Arrow, Next, Pause } from "../Icons";
import { AllWork } from "./Showcase";
import { projects } from "@/lib/site";

/* The covers stand in a ring and turn, one project at a time. Twelve places, so each project appears three times around the ring. */
const SLOTS = 12;
const STEP = 360 / SLOTS;
const HOLD = 3800;
const slots = Array.from({ length: SLOTS }, (_, i) => projects[i % projects.length]);
const wrap = (n: number, m: number) => ((n % m) + m) % m;

export default function Ring() {
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { margin: "-15% 0px -15% 0px" });
  const rot = useMotionValue(0);
  const radius = useMotionValue(340);
  const transform = useTransform([rot, radius], ([r, R]) => `translateZ(${-(R as number)}px) rotateY(${-(r as number)}deg)`);
  const depth = useTransform(radius, (R) => `${R}px`);
  const [front, setFront] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const [dragging, setDragging] = useState(false);
  const busy = hover || dragging;
  const [tick, setTick] = useState(0);
  const drag = useRef<{ x: number; r: number; moved: boolean; last: number; t: number; v: number; w: number } | null>(null);

  useMotionValueEvent(rot, "change", (r) => setFront(wrap(Math.round(r / STEP), SLOTS)));

  /* Fit the ring to the card size. */
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const fit = () => {
      const card = el.querySelector<HTMLElement>(".ring-card");
      if (card) radius.set(card.offsetWidth * 2.06);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [radius]);

  const goTo = useCallback((k: number) => {
    animate(rot, k * STEP, { type: "spring", stiffness: 55, damping: 15, mass: 1 });
    setTick((t) => t + 1);
  }, [rot]);

  const step = useCallback((d: number) => goTo(Math.round(rot.get() / STEP) + d), [goTo, rot]);

  /* Turn on its own while it is on screen, unless paused, held or reduced motion is on. */
  useEffect(() => {
    if (reduce || !playing || busy || !inView) return;
    const id = window.setTimeout(() => step(1), HOLD);
    return () => window.clearTimeout(id);
  }, [reduce, playing, busy, inView, step, tick, front]);

  const turnTo = (i: number) => {
    const r = rot.get();
    const delta = wrap(i * STEP - r + 180, 360) - 180;
    goTo(Math.round((r + delta) / STEP));
  };

  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    rot.stop();
    const card = stage.current?.querySelector<HTMLElement>(".ring-card");
    drag.current = { x: e.clientX, r: rot.get(), moved: false, last: e.clientX, t: performance.now(), v: 0, w: card?.offsetWidth || 240 };
    setDragging(true);
  };
  const onMove = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      stage.current?.setPointerCapture(e.pointerId);
    }
    if (!d.moved) return;
    const now = performance.now();
    d.v = (e.clientX - d.last) / Math.max(1, now - d.t);
    d.last = e.clientX;
    d.t = now;
    rot.set(d.r - (dx / d.w) * STEP);
  };
  const onUp = () => {
    const d = drag.current;
    setDragging(false);
    if (!d) return;
    if (d.moved) {
      const fling = -(d.v * 220) / d.w;
      goTo(Math.round(rot.get() / STEP + fling));
    }
    window.setTimeout(() => { drag.current = null; }, 0);
  };
  const onClickCapture = (e: MouseEvent) => {
    if (drag.current?.moved) { e.preventDefault(); e.stopPropagation(); }
  };

  const current = slots[front];
  const idx = projects.indexOf(current);

  return (
    <div className="ring-wrap">
      <div
        ref={stage}
        className="ring-stage"
        data-cursor="Drag"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerEnter={(e) => { if (e.pointerType === "mouse") setHover(true); }}
        onPointerLeave={(e) => { if (e.pointerType === "mouse") setHover(false); }}
        onClickCapture={onClickCapture}
      >
        <motion.div className="ring" style={{ transform, ["--r" as string]: depth }}>
          {slots.map((p, i) => {
            const dist = Math.abs(wrap(i - front + SLOTS / 2, SLOTS) - SLOTS / 2);
            const far = dist > 2;
            const isFront = dist === 0;
            return (
              <div key={i} className="ring-slot" style={{ transform: `rotateY(${i * STEP}deg) translateZ(var(--r))` }} data-far={far || undefined}>
                <Link
                  href={`/work#${p.slug}`}
                  className={`ring-card${isFront ? " on" : ""}`}
                  data-cursor={isFront ? "View" : "Turn"}
                  aria-label={isFront ? `${p.title}, ${p.kind}` : `Turn to ${p.title}`}
                  tabIndex={isFront ? 0 : -1}
                  aria-hidden={dist > 0 || undefined}
                  draggable={false}
                  onClick={(e) => { if (!isFront) { e.preventDefault(); turnTo(i); } }}
                >
                  <ProjectCover slug={p.slug} sizes="(min-width: 900px) 320px, 62vw" />
                </Link>
              </div>
            );
          })}
        </motion.div>
      </div>

      <div className="wrap ring-info">
        <div className="ring-text" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.slug}
              initial={{ opacity: 0, y: reduce ? 0 : 16, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: reduce ? 0 : -10, filter: "blur(6px)" }}
              transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <p className="w-kind">{current.no} / {current.kind}{current.year ? `, ${current.year}` : ""}</p>
              <h3 className="w-title">{current.title}</h3>
              <p className="w-line">{current.line}</p>
              <Link href={`/work#${current.slug}`} className="ul">View project<Arrow /></Link>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="ring-ctrl">
          <button type="button" className="round" aria-label="Previous project" onClick={() => step(-1)}><Next back /></button>
          <div className="dashes" role="group" aria-label="Projects">
            {projects.map((p, j) => (
              <button
                type="button"
                key={p.slug}
                className={`dash${j === idx ? " on" : ""}${j === idx && playing && !reduce && !busy ? " run" : ""}`}
                style={{ ["--hold" as string]: `${HOLD}ms` }}
                aria-label={`Show ${p.title}`}
                aria-current={j === idx || undefined}
                onClick={() => turnTo(slots.findIndex((s, k) => s === p && Math.abs(wrap(k - front + SLOTS / 2, SLOTS) - SLOTS / 2) <= SLOTS / 4) )}
              ><span key={`${front}-${tick}`} /></button>
            ))}
          </div>
          <button type="button" className="round" aria-label="Next project" onClick={() => step(1)}><Next /></button>
          <button type="button" className="round" aria-label={playing ? "Pause the ring" : "Play the ring"} onClick={() => setPlaying((v) => !v)}><Pause playing={playing} /></button>
        </div>
      </div>
      <AllWork hint="Swipe to turn, tap the photo to open it" />
    </div>
  );
}
