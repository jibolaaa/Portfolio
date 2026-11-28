"use client";

import Image from "next/image";
import { Rise } from "../Motion";
import { about } from "@/lib/about";

/* The photo and opening line at the top of the Story, Timeline and Photos layouts. */
export default function AboutIntro() {
  return (
    <div className="wrap ab-intro">
      <Rise inView={false} delay={0.35} as="figure" className="ab-photo">
        <Image src="/img/ibrahim-4x5.webp" alt="Ibrahim Raji in an olive jacket and tie" fill priority sizes="(min-width: 900px) 360px, 60vw" style={{ objectFit: "cover" }} />
      </Rise>
      <Rise inView={false} delay={0.45} as="p" className="lede ab-lede">{about.intro}</Rise>
    </div>
  );
}
