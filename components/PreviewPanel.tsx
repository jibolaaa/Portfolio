"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { choices, usePick, type ChoiceKey } from "@/lib/preview";
import { useNav } from "./TLink";

const rows: { k: ChoiceKey; label: string; page?: string }[] = [
  { k: "work", label: "Work", page: "/work" },
  { k: "about", label: "About", page: "/about" },
  { k: "loader", label: "Opening" },
  { k: "pages", label: "Pages" },
];

/* Only on the preview: switch between the versions of each part to compare them. */
export default function PreviewPanel() {
  const [open, setOpen] = useState(false);
  return (
    <div className="pv" role="region" aria-label="Preview options">
      <AnimatePresence initial={false} mode="wait">
        {open ? (
          <motion.div key="panel" className="pv-panel" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 14 }} transition={{ duration: 0.25 }}>
            {rows.map((r) => <Row key={r.k} {...r} />)}
            <button type="button" className="pv-x" onClick={() => setOpen(false)}>Hide</button>
          </motion.div>
        ) : (
          <motion.button key="pill" type="button" className="pv-open" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 14 }} transition={{ duration: 0.25 }} onClick={() => setOpen(true)}>
            Preview options
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

function Row({ k, label, page }: { k: ChoiceKey; label: string; page?: string }) {
  const pathname = usePathname();
  const nav = useNav();
  const [value, set] = usePick(k);
  const pick = (id: string) => {
    set(id as never);
    if (k === "loader" && id === "name") {
      try { sessionStorage.removeItem("intro-seen"); } catch {}
      window.dispatchEvent(new Event("replay-intro"));
    }
    if (page && pathname !== page) nav(page);
    else if (page) window.__lenis?.scrollTo(0, { duration: 0.8 });
  };
  return (
    <div className="pv-row">
      <span className="pv-k">{label}</span>
      <div className="pv-chips">
        {choices[k].map((c) => (
          <button key={c.id} type="button" className={`pv-b${value === c.id ? " on" : ""}`} aria-pressed={value === c.id} onClick={() => pick(c.id)}>{c.label}</button>
        ))}
      </div>
    </div>
  );
}
