"use client";

import { usePick } from "@/lib/preview";
import Cases from "./Cases";
import List from "./List";
import PrintsGrid from "./PrintsGrid";
import StackCards from "./Stack";
import Titles from "./Titles";

/* The Work page's projects, in whichever layout is picked on the preview. */
export default function WorkLayouts() {
  const [layout] = usePick("work");
  return (
    <div className={`wp wp-${layout}`}>
      {layout === "cases" && <Cases />}
      {layout === "list" && <List />}
      {layout === "prints" && <PrintsGrid />}
      {layout === "stack" && <StackCards />}
      {layout === "titles" && <Titles />}
    </div>
  );
}
