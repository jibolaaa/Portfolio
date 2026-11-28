"use client";

import Polaroid from "../Polaroid";
import { projects } from "@/lib/site";
import { AllWork } from "./Showcase";

/* The tilted photo prints, as before, with a clearer way on to the Work page. */
export default function Prints() {
  return (
    <>
      <div className="wrap pols">
        {projects.map((p, i) => <Polaroid key={p.slug} p={p} i={i} />)}
      </div>
      <AllWork hint="Tap a print to open the project" />
    </>
  );
}
