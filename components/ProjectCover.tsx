import Image from "next/image";
import type { Project } from "@/lib/site";

const unsplash = (id: string) => `https://images.unsplash.com/${id}?fm=jpg&fit=crop&w=1600&q=75`;

/* The same pictures the current portfolio uses for each project. */
export default function ProjectCover({ slug, sizes = "(min-width: 900px) 45vw, 90vw" }: { slug: Project["slug"]; sizes?: string }) {
  if (slug === "stride") {
    return (
      <div className="cv cv-st">
        <Image className="cv-bg" src={unsplash("photo-1783945345850-82f0b7fd38d3")} alt="" fill sizes={sizes} />
        <span className="st-logo">STRIDE</span>
        <span className="st-hd">New season pairs</span>
        <span className="st-sub">Fresh pairs, delivered across Lagos in 1 to 2 working days.</span>
      </div>
    );
  }
  if (slug === "firesafe") {
    return (
      <div className="cv cv-fs">
        <Image className="ph a" src="/img/firesafe-dashboard.webp" alt="FireSafe app dashboard showing a gas warning" width={560} height={1212} sizes="30vw" />
        <Image className="ph b" src="/img/firesafe-lock.webp" alt="A FireSafe gas warning on a phone lock screen" width={560} height={1212} sizes="30vw" />
      </div>
    );
  }
  if (slug === "golden-hour") {
    return (
      <div className="cv cv-gh">
        <Image className="cv-bg" src={unsplash("photo-1517248135467-4c7edcad34c4")} alt="" fill sizes={sizes} />
        <span className="lg">Golden <em>Hour</em></span>
        <span className="hd">Where every hour<br />is <em>golden.</em></span>
      </div>
    );
  }
  return (
    <div className="cv cv-th">
      <Image className="cv-bg" src={unsplash("photo-1566073771259-6a8506099945")} alt="" fill sizes={sizes} />
      <span className="lg">Terra <em>House</em></span>
      <span className="hd">Rest, the Lagos way.</span>
    </div>
  );
}
