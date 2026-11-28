"use client";

import { useCallback, useSyncExternalStore } from "react";

/* Only on the preview: the versions Ibrahim can flip between, kept in the address and on the device. */
export const choices = {
  work: [
    { id: "cases", label: "Cases" },
    { id: "list", label: "List" },
    { id: "prints", label: "Prints" },
    { id: "stack", label: "Stack" },
    { id: "titles", label: "Titles" },
  ],
  about: [
    { id: "story", label: "Story" },
    { id: "timeline", label: "Timeline" },
    { id: "bento", label: "Bento" },
    { id: "photos", label: "Photos" },
  ],
  loader: [
    { id: "name", label: "Name" },
    { id: "none", label: "None" },
  ],
  pages: [
    { id: "fade", label: "Fade" },
    { id: "curtain", label: "Curtain" },
  ],
} as const;

export type ChoiceKey = keyof typeof choices;
type Id<K extends ChoiceKey> = (typeof choices)[K][number]["id"];

export const fallback: { [K in ChoiceKey]: Id<K> } = { work: "cases", about: "story", loader: "name", pages: "fade" };
const listeners = new Set<() => void>();
const valid = (key: ChoiceKey, v: string | null) => !!v && choices[key].some((c) => c.id === v);

export function readPick<K extends ChoiceKey>(key: K): Id<K> {
  if (typeof window === "undefined") return fallback[key];
  const fromUrl = new URLSearchParams(window.location.search).get(key);
  if (valid(key, fromUrl)) return fromUrl as Id<K>;
  try {
    const saved = localStorage.getItem(`preview-${key}`);
    if (valid(key, saved)) return saved as Id<K>;
  } catch {}
  return fallback[key];
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}

export function usePick<K extends ChoiceKey>(key: K) {
  const value = useSyncExternalStore(subscribe, () => readPick(key), () => fallback[key]);
  const set = useCallback((v: Id<K>) => {
    try { localStorage.setItem(`preview-${key}`, v); } catch {}
    const url = new URL(window.location.href);
    if (url.searchParams.has(key)) {
      url.searchParams.set(key, v);
      window.history.replaceState(window.history.state, "", url);
    }
    listeners.forEach((l) => l());
  }, [key]);
  return [value, set] as const;
}
