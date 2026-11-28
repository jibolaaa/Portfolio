"use client";

import { useCallback, useSyncExternalStore } from "react";

/* Choices Ibrahim can flip between on the preview, kept in the address and on the device. */
export const choices = {
  photo: [
    { id: "print", label: "Print" },
    { id: "inline", label: "In the name" },
    { id: "cutout", label: "Cut-out" },
  ],
  work: [
    { id: "ring", label: "Ring" },
    { id: "book", label: "Book" },
    { id: "bubbles", label: "Bubbles" },
    { id: "prints", label: "Prints" },
  ],
} as const;

export type ChoiceKey = keyof typeof choices;
export type PhotoChoice = (typeof choices.photo)[number]["id"];
export type WorkChoice = (typeof choices.work)[number]["id"];

const fallback = { photo: "print", work: "ring" } as const;
const listeners = new Set<() => void>();

const valid = (key: ChoiceKey, v: string | null) => !!v && choices[key].some((c) => c.id === v);

function read(key: ChoiceKey): string {
  const fromUrl = new URLSearchParams(window.location.search).get(key);
  if (valid(key, fromUrl)) return fromUrl as string;
  try {
    const saved = localStorage.getItem(`preview-${key}`);
    if (valid(key, saved)) return saved as string;
  } catch {}
  return fallback[key];
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}

export function usePick<K extends ChoiceKey>(key: K) {
  type Id = (typeof choices)[K][number]["id"];
  const value = useSyncExternalStore(subscribe, () => read(key), () => fallback[key]) as Id;
  const set = useCallback((v: Id) => {
    try { localStorage.setItem(`preview-${key}`, v); } catch {}
    const url = new URL(window.location.href);
    url.searchParams.set(key, v);
    window.history.replaceState(window.history.state, "", url);
    listeners.forEach((l) => l());
  }, [key]);
  return [value, set] as const;
}
