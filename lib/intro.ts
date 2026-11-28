"use client";


import { useSyncExternalStore } from "react";

/* Whether the opening animation has finished, so the first screen can start its own entrance after it. */
let ready = typeof document === "undefined" ? true : !document.documentElement.classList.contains("intro");
const listeners = new Set<() => void>();

export function setReady(v: boolean) {
  ready = v;
  listeners.forEach((l) => l());
}

export function useReady() {
  return useSyncExternalStore(
    (fn) => { listeners.add(fn); return () => { listeners.delete(fn); }; },
    () => ready,
    () => true
  );
}
