"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Link } from "../TLink";
import ProjectCover from "../ProjectCover";
import Lightbox from "./Lightbox";
import type { TMedia } from "@/lib/about";

/* A row of photo prints for one step of the story. They drop in as the step arrives; tap one to see it big. */
export default function Strip({ media, cover }: { media?: TMedia[]; cover?: "stride" }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(null);
  const items = media || [];
  if (!items.length && !cover) return null;
  return (
    <div className="strip" role="list">
      {items.map((m, i) => (
        <motion.button
          key={m.src}
          type="button"
          role="listitem"
          className="tp"
          style={{ ["--ar" as string]: `${m.w} / ${m.h}` }}
          initial={{ opacity: 0, y: reduce ? 0 : 40, rotate: 0 }}
          whileInView={{ opacity: 1, y: 0, rotate: reduce ? 0 : (i % 2 ? 1.6 : -1.4) }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ type: "spring", stiffness: 90, damping: 15, delay: i * 0.07 }}
          whileHover={reduce ? undefined : { rotate: 0, y: -6 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setOpen(i)}
          aria-label={`${m.cap}. Open the ${m.video ? "clip" : "photo"}`}
          data-cursor={m.video ? "Play" : "View"}
        >
          <span className="tp-media">
            {m.video ? <Clip m={m} /> : <Image src={m.src} alt={m.alt} fill sizes="(min-width: 900px) 300px, 60vw" style={{ objectFit: "cover" }} />}
            {m.video && <span className="tp-badge">Clip</span>}
          </span>
          <span className="tp-cap">{m.cap}</span>
        </motion.button>
      ))}
      {cover && (
        <motion.div role="listitem" className="tp tp-cover" style={{ ["--ar" as string]: "4 / 3" }} initial={{ opacity: 0, y: reduce ? 0 : 40 }} whileInView={{ opacity: 1, y: 0, rotate: reduce ? 0 : -1.2 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ type: "spring", stiffness: 90, damping: 15 }}>
          <Link href={`/work#${cover}`} className="tp-link" data-cursor="Open">
            <span className="tp-media"><ProjectCover slug={cover} sizes="(min-width: 900px) 320px, 70vw" /></span>
            <span className="tp-cap">See STRIDE on the Work page</span>
          </Link>
        </motion.div>
      )}
      <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
    </div>
  );
}

/* The clip plays, silent and looping, only while it is on screen. */
function Clip({ m }: { m: TMedia }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={m.video} poster={m.src} muted loop playsInline preload="metadata" aria-label={m.alt} />;
}
