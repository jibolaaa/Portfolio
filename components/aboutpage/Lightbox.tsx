"use client";

import Image from "next/image";
import { poster } from "@/lib/img";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Next } from "../Icons";
import type { TMedia } from "@/lib/about";

/* A photo or clip opened full screen. Swipe or use the arrows for the others in the same step; Escape closes it. */
export default function Lightbox({ items, index, onIndex, onClose }: { items: TMedia[]; index: number | null; onIndex: (i: number) => void; onClose: () => void }) {
  const open = index !== null;
  const m = open ? items[index] : null;

  useEffect(() => {
    if (!open) return;
    window.__lenis?.stop();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index! + 1) % items.length);
      if (e.key === "ArrowLeft") onIndex((index! - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); window.__lenis?.start(); };
  }, [open, index, items.length, onClose, onIndex]);

  if (typeof document === "undefined") return null;
  return createPortal(
    <AnimatePresence>
      {open && m && (
        <motion.div className="lb" role="dialog" aria-modal="true" aria-label={m.cap} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} onClick={onClose}>
          <motion.figure
            key={m.src}
            className="lb-fig"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            drag={items.length > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) onIndex((index! + 1) % items.length);
              else if (info.offset.x > 80) onIndex((index! - 1 + items.length) % items.length);
            }}
            onClick={(e) => e.stopPropagation()}
            style={{ ["--r" as string]: m.w / m.h }}
          >
            {m.video ? (
              <video src={m.video} poster={poster(m.src, 1080)} autoPlay muted loop playsInline aria-label={m.alt} />
            ) : (
              <Image src={m.src} alt={m.alt} fill sizes="92vw" style={{ objectFit: "contain" }} draggable={false} />
            )}
          </motion.figure>
          <div className="lb-bar" onClick={(e) => e.stopPropagation()}>
            <p className="lb-cap">{m.cap}</p>
            {items.length > 1 && (
              <>
                <span className="lb-n">{index! + 1} / {items.length}</span>
                <button type="button" className="round" aria-label="Previous photo" onClick={() => onIndex((index! - 1 + items.length) % items.length)}><Next back /></button>
                <button type="button" className="round" aria-label="Next photo" onClick={() => onIndex((index! + 1) % items.length)}><Next /></button>
              </>
            )}
            <button type="button" className="lb-x" onClick={onClose}>Close</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
