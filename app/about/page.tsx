import type { Metadata } from "next";
import { Link } from "@/components/TLink";
import { Line, Rise } from "@/components/Motion";
import { ChatButton } from "@/components/Hero";
import { Arrow } from "@/components/Icons";
import AboutLayouts from "@/components/aboutpage/AboutLayouts";

export const metadata: Metadata = {
  title: "About",
  description: "Ibrahim Raji is a software engineer in Lagos. Bowen University 2026, SIWES at SIFAX Group, FireSafe and STRIDE.",
};

export default function About() {
  return (
    <>
      <section className="hero wrap about-top">
        <Rise inView={false} as="p" className="eyebrow" y={12}>About</Rise>
        <h1 className="display">
          <Line delay={0.1}>A bit</Line>
          <Line delay={0.22} className="serif accent">about me.</Line>
        </h1>
      </section>
      <AboutLayouts />
      <section className="sec wrap end">
        <p className="eyebrow">Contact</p>
        <h2 className="display small">
          <Line inView>A role or</Line>
          <Line inView delay={0.1} className="serif accent">a project?</Line>
        </h2>
        <Rise className="cta" delay={0.08}>
          <Link href="/contact" className="ul big">Tell me about it<Arrow /></Link>
          <ChatButton />
        </Rise>
      </section>
    </>
  );
}
