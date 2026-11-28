"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { choices, usePick } from "@/lib/preview";

/* Only on the preview: switch between the photo and work options to compare them. */
export default function PreviewBar() {
  const [open, setOpen] = useState(true);
  const [photo, setPhoto] = usePick("photo");
  const [work, setWork] = usePick("work");
  const jump = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -84, duration: 1.1 });
    else el.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className={`pv${open ? " open" : ""}`} role="region" aria-label="Preview options">
      <AnimatePresence initial={false} mode="wait">
        {open ? (
          <motion.div key="panel" className="pv-panel" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.25 }}>
            <div className="pv-row">
              <span className="pv-k">Photo</span>
              {choices.photo.map((c) => (
                <button key={c.id} type="button" className={`pv-b${photo === c.id ? " on" : ""}`} aria-pressed={photo === c.id} onClick={() => { setPhoto(c.id); jump("top"); }}>{c.label}</button>
              ))}
            </div>
            <div className="pv-row">
              <span className="pv-k">Work</span>
              {choices.work.map((c) => (
                <button key={c.id} type="button" className={`pv-b${work === c.id ? " on" : ""}`} aria-pressed={work === c.id} onClick={() => { setWork(c.id); window.setTimeout(() => jump("selected"), 60); }}>{c.label}</button>
              ))}
            </div>
            <button type="button" className="pv-x" aria-label="Hide preview options" onClick={() => setOpen(false)}>Hide</button>
          </motion.div>
        ) : (
          <motion.button key="pill" type="button" className="pv-open" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.25 }} onClick={() => setOpen(true)}>
            Options
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
