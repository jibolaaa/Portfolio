import Image from "next/image";
import { Link } from "next-view-transitions";
import { Line, Rise } from "@/components/Motion";
import Hero, { ChatButton } from "@/components/Hero";
import Showcase from "@/components/work/Showcase";
import PreviewBar from "@/components/PreviewBar";
import { Arrow } from "@/components/Icons";
import { services, waText } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />
      <Showcase />

      <section className="sec wrap" id="build">
        <Rise as="p" className="eyebrow">What I build</Rise>
        <h2 className="h2">
          <Line inView>Websites and systems</Line>
          <Line inView delay={0.1} className="serif accent">for businesses.</Line>
        </h2>
        <ul className="svc">
          {services.map((s, i) => (
            <Rise as="li" key={s.no} delay={i * 0.06}>
              <a className="svc-card" href={waText(`Hi Ibrahim, I'd like ${s.ask}.`)} target="_blank" rel="noopener">
                <span className="svc-no">{s.no}</span>
                <span className="svc-t">{s.title}</span>
                <span className="svc-p">{s.text}</span>
                <span className="svc-go">Ask about it<Arrow /></span>
              </a>
            </Rise>
          ))}
        </ul>
      </section>

      <section className="sec wrap about-t">
        <Rise className="about-photo" as="figure">
          <Image src="/img/ibrahim-full.webp" alt="Ibrahim Raji seated on a wooden stool in an olive jacket and tie" width={960} height={1200} sizes="(min-width: 900px) 34vw, 84vw" />
        </Rise>
        <div className="about-copy">
          <Rise as="p" className="eyebrow">About</Rise>
          <Rise as="p" className="about-lede" delay={0.06}>
            I studied Software Engineering at Bowen University and graduated in 2026. My final-year project was FireSafe, a fire and gas alarm with its own phone app. Now I build websites and systems for businesses, and I’m looking for a junior engineering role.
          </Rise>
          <Rise delay={0.12}><Link href="/about" className="ul big">More about me<Arrow /></Link></Rise>
        </div>
      </section>

      <section className="sec wrap end">
        <p className="eyebrow">Contact</p>
        <h2 className="display small">
          <Line inView>Have a project</Line>
          <Line inView delay={0.1} className="serif accent">in mind?</Line>
        </h2>
        <Rise as="p" className="lede">Tell me what you need, your budget and the details. It takes a minute, and it goes to my WhatsApp or email.</Rise>
        <Rise className="cta" delay={0.08}>
          <Link href="/contact" className="ul big">Tell me about it<Arrow /></Link>
          <ChatButton />
        </Rise>
      </section>
      <PreviewBar />
    </>
  );
}
