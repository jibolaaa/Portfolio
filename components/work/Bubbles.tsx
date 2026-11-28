"use client";

import Image from "next/image";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Link } from "next-view-transitions";
import { useRef, useState, type CSSProperties } from "react";
import { Arrow } from "../Icons";
import { AllWork } from "./Showcase";
import { groups, projects, shots, type Group } from "@/lib/site";

/* Pictures from every project, packed together like bubbles. Positions are in % of the cluster's width. */
const phone = { h: 118.8, at: [[50.6, 59.4, 51.8], [62.1, 17.5, 31.1], [35.6, 15.5, 18.1], [17.5, 33.3, 28.5], [12.4, 59.4, 20.7], [18.3, 83.4, 24.6], [41.0, 99.8, 27.2], [67.7, 105.1, 23.3], [83.6, 83.7, 25.9], [82.7, 37.4, 22.0], [88.3, 59.4, 19.4]] };
const laptop = { h: 69.6, at: [[51.8, 34.3, 33.4], [71.9, 53.7, 18.5], [48.3, 60.1, 14.8], [29.7, 53.3, 21.0], [26.3, 34.3, 13.6], [9.5, 34.3, 16.1], [30.3, 17.0, 17.9], [46.5, 9.1, 14.2], [71.5, 16.8, 15.4], [80.3, 34.3, 19.8], [89.9, 16.2, 17.3]] };

const place = (l: typeof phone, i: number, k: string) => {
  const [x, y, d] = l.at[i];
  return { [`--${k}x`]: `${x - d / 2}%`, [`--${k}y`]: `${((y - d / 2) / l.h) * 100}%`, [`--${k}d`]: `${d}%` };
};

export default function Bubbles() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const [group, setGroup] = useState<"all" | Group>("all");
  const shown = projects.filter((p) => group === "all" || p.groups.includes(group));

  return (
    <>
      <div className="wrap">
        <div ref={ref} className="bubbles" style={{ "--ph": phone.h, "--lh": laptop.h } as CSSProperties}>
          {shots.map((s, i) => {
            const p = projects.find((q) => q.slug === s.slug)!;
            const on = group === "all" || p.groups.includes(group);
            const [x0, y0] = phone.at[0];
            const dist = Math.hypot(phone.at[i][0] - x0, phone.at[i][1] - y0);
            return (
              <motion.div
                key={s.src}
                className={`bub${i === 0 ? " big" : ""}`}
                style={{ ...place(phone, i, "p"), ...place(laptop, i, "l") } as CSSProperties}
                initial={reduce ? false : { scale: 0, opacity: 0 }}
                animate={!inView && !reduce ? { scale: 0, opacity: 0 } : on ? { scale: 1, opacity: 1, filter: "grayscale(0)" } : { scale: 0.74, opacity: 0.3, filter: "grayscale(1)" }}
                transition={{ type: "spring", stiffness: 140, damping: 15, mass: 0.8, delay: inView && group === "all" ? 0.05 + dist * 0.009 : 0 }}
              >
                <Link
                  href={`/work#${p.slug}`}
                  className="bub-in"
                  data-cursor={p.title}
                  aria-label={`${s.alt}. Open ${p.title}`}
                  tabIndex={on ? 0 : -1}
                  style={{ animationDelay: `${-i * 0.9}s`, animationDuration: `${6 + (i % 4) * 1.3}s` }}
                >
                  <Image src={s.src} alt="" fill sizes={i === 0 ? "(min-width: 900px) 360px, 52vw" : "(min-width: 900px) 220px, 32vw"} style={{ objectFit: "cover", objectPosition: s.pos || "50% 50%" }} />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
      <div className="wrap">
        <div className="chips" role="group" aria-label="Show projects by type">
          {groups.map((g) => {
            const count = g.id === "all" ? projects.length : projects.filter((p) => p.groups.includes(g.id as Group)).length;
            const on = group === g.id;
            return (
              <button key={g.id} type="button" className={`chip${on ? " on" : ""}`} aria-pressed={on} onClick={() => setGroup(g.id)}>
                <span className="box" aria-hidden="true" />{g.label}<span className="count">{count}</span>
              </button>
            );
          })}
        </div>
        <ul className="shown">
          {shown.map((p) => (
            <li key={p.slug}><Link href={`/work#${p.slug}`} className="ul">{p.title}<Arrow /></Link></li>
          ))}
        </ul>
      </div>
      <AllWork hint="Tap a picture to open its project" />
    </>
  );
}
