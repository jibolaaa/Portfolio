import type { Metadata } from "next";
import { Link } from "@/components/TLink";
import { Line, Rise } from "@/components/Motion";
import { ChatButton } from "@/components/Hero";
import { Arrow } from "@/components/Icons";
import WorkLayouts from "@/components/workpage/WorkLayouts";

export const metadata: Metadata = {
  title: "Work",
  description: "Projects by Ibrahim Raji: STRIDE, an online store with its back office; FireSafe, a fire and gas alarm with a phone app; and concept sites for a café and a hotel.",
};

export default function Work() {
  return (
    <>
      <section className="hero wrap work-top">
        <Rise inView={false} as="p" className="eyebrow" y={12}>Work</Rise>
        <h1 className="display">
          <Line delay={0.1}>The work</Line>
          <Line delay={0.22} className="serif accent">so far.</Line>
        </h1>
        <Rise inView={false} delay={0.4} as="p" className="lede">
          An online store with the back office it runs on, a fire and gas alarm with its own phone app, and two concept sites for local businesses.
        </Rise>
      </section>
      <div id="projects" className="sec projects">
        <WorkLayouts />
      </div>
      <section className="sec wrap end">
        <p className="eyebrow">Contact</p>
        <h2 className="display small">
          <Line inView>Want one for</Line>
          <Line inView delay={0.1} className="serif accent">your business?</Line>
        </h2>
        <Rise className="cta" delay={0.08}>
          <Link href="/contact" className="ul big">Tell me about it<Arrow /></Link>
          <ChatButton />
        </Rise>
      </section>
    </>
  );
}
