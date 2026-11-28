"use client";

import { useEffect } from "react";
import { setReady } from "@/lib/intro";

const ease = "cubic-bezier(.7,0,.2,1)";

/* The opening: "Ibrahim Raji" rises, a line draws under it, then the panel lifts to show the page. Once per visit. */
export function play() {
  const root = document.documentElement;
  const veil = document.querySelector<HTMLElement>(".intro-veil");
  if (!veil) { setReady(true); return; }
  root.classList.add("intro");
  setReady(false);
  const words = veil.querySelectorAll<HTMLElement>(".iv-w");
  const bar = veil.querySelector<HTMLElement>(".iv-bar");
  const name = veil.querySelector<HTMLElement>(".iv-name");
  veil.getAnimations({ subtree: true }).forEach((a) => a.cancel());
  words.forEach((w, i) => w.animate([{ transform: "translateY(110%)" }, { transform: "translateY(0)" }], { duration: 700, delay: 80 + i * 110, easing: ease, fill: "both" }));
  bar?.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 750, delay: 250, easing: "cubic-bezier(.4,0,.2,1)", fill: "both" });
  window.setTimeout(() => {
    setReady(true);
    name?.animate([{ transform: "translateY(0)" }, { transform: "translateY(-40px)" }], { duration: 700, easing: ease, fill: "both" });
    const lift = veil.animate([{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }], { duration: 750, easing: ease, fill: "both" });
    lift.onfinish = () => {
      root.classList.remove("intro");
      veil.getAnimations({ subtree: true }).forEach((a) => a.cancel());
      try { sessionStorage.setItem("intro-seen", "1"); } catch {}
    };
  }, 1150);
}

export default function Intro() {
  useEffect(() => {
    if (document.documentElement.classList.contains("intro")) play();
    else setReady(true);
    const replay = () => play();
    window.addEventListener("replay-intro", replay);
    return () => window.removeEventListener("replay-intro", replay);
  }, []);
  return null;
}
