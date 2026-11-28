"use client";

import { usePick } from "@/lib/preview";
import Story from "./Story";
import Timeline from "./Timeline";
import Bento from "./Bento";
import Photos from "./Photos";

/* The About page body, in whichever layout is picked on the preview. */
export default function AboutLayouts() {
  const [layout] = usePick("about");
  return (
    <div className={`ab ab-${layout}`}>
      {layout === "story" && <Story />}
      {layout === "timeline" && <Timeline />}
      {layout === "bento" && <Bento />}
      {layout === "photos" && <Photos />}
    </div>
  );
}
