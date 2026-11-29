"use client";

import { useEffect } from "react";

/* The opening ("Ibrahim Raji" rises, a line draws under it, the panel lifts) plays in CSS as soon as the page arrives;
   see "opening name" in globals.css. This only tidies up once it and the first screen's entrance have finished. */
export default function Intro() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("intro")) return;
    try { sessionStorage.setItem("intro-seen", "1"); } catch {}
    const running = document.getAnimations().filter((a) => {
      const end = Number(a.effect?.getComputedTiming().endTime);
      return Number.isFinite(end) && a.playState !== "finished";
    });
    let done = false;
    const finish = () => { if (!done) { done = true; root.classList.remove("intro"); } };
    Promise.allSettled(running.map((a) => a.finished)).then(finish);
    const t = window.setTimeout(finish, 6000);
    return () => window.clearTimeout(t);
  }, []);
  return null;
}
