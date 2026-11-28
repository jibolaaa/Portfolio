"use client";

import { Link } from "next-view-transitions";
import { projects } from "@/lib/site";
import { Arrow } from "../Icons";
import { Rise } from "../Motion";
import Ring from "./Ring";

/* Selected work on Home: the project covers on a turning ring. */
export default function Showcase() {
  return (
    <section className="sec work-sec" id="selected">
      <div className="wrap sec-head">
        <Rise as="p" className="eyebrow">Selected work</Rise>
        <Link href="/work" className="ul">All work<Arrow /></Link>
      </div>
      <Ring />
    </section>
  );
}

/* The line under each view that sends people to the Work page. */
export function AllWork({ hint }: { hint: string }) {
  return (
    <div className="wrap all-work">
      <p className="hint"><span className="hint-dot" aria-hidden="true" />{hint}</p>
      <Link href="/work" className="ul big all-link" data-cursor="Open">
        See all {projects.length} projects<Arrow />
      </Link>
    </div>
  );
}
