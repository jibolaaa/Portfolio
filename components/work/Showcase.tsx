"use client";

import { Link } from "next-view-transitions";
import { usePick } from "@/lib/preview";
import { projects } from "@/lib/site";
import { Arrow } from "../Icons";
import { Rise } from "../Motion";
import Ring from "./Ring";
import Book from "./Book";
import Bubbles from "./Bubbles";
import Prints from "./Prints";

/* Selected work on Home. Four ways to show it, picked on the preview. */
export default function Showcase() {
  const [work] = usePick("work");
  return (
    <section className={`sec work-sec ws-${work}`} id="selected">
      <div className="wrap sec-head">
        <Rise as="p" className="eyebrow">Selected work</Rise>
        <Link href="/work" className="ul">All work<Arrow /></Link>
      </div>
      {work === "ring" && <Ring />}
      {work === "book" && <Book />}
      {work === "bubbles" && <Bubbles />}
      {work === "prints" && <Prints />}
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
