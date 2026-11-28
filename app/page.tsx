import Image from "next/image";
import { Link } from "next-view-transitions";
import { LagosTime, Line, Magnetic, Rise } from "@/components/Motion";
import Polaroid from "@/components/Polaroid";
import HeroPhoto from "@/components/HeroPhoto";
import { projects, services, site, waText } from "@/lib/site";

const Arrow = ({ down = false }: { down?: boolean }) => (
  <svg className={`ar${down ? " dn" : ""}`} viewBox="0 0 24 24" aria-hidden="true">
    {down ? <path d="M12 5v14M6 13l6 6 6-6" /> : <path d="M7 17 17 7M8.5 7H17v8.5" />}
  </svg>
);

export default function Home() {
  return (
    <>
      <section className="hero wrap">
        <Rise inView={false} delay={0.05} y={10} className="meta-row">
          <span>{site.fullName}</span>
          <span className="meta-place">{site.city}<LagosTime /></span>
        </Rise>
        <div className="hero-grid">
        <div className="hero-copy">
        <Rise inView={false} delay={0.15} y={12} as="p" className="eyebrow">My portfolio</Rise>
        <h1 className="display">
          <Line delay={0.2}>Hi, I’m</Line>
          <Line delay={0.32} className="serif accent">Ibrahim.</Line>
        </h1>
        <Rise inView={false} delay={0.55} as="p" className="lede">
          I’m a software engineer and web developer in Lagos. I build websites, online stores and the systems behind them. This is where I share my work.
        </Rise>
        <Rise inView={false} delay={0.68} className="cta">
          <Magnetic><a className="btn" href="#selected">See my work<Arrow down /></a></Magnetic>
          <a className="ul big" href={site.whatsapp} target="_blank" rel="noopener">WhatsApp me<Arrow /></a>
        </Rise>
        </div>
        <HeroPhoto />
        </div>
      </section>

      <section className="sec wrap" id="selected">
        <div className="sec-head">
          <Rise as="p" className="eyebrow">Selected work</Rise>
          <Link href="/work" className="ul">All work<Arrow /></Link>
        </div>
        <div className="pols">
          {projects.map((p, i) => <Polaroid key={p.slug} p={p} i={i} />)}
        </div>
      </section>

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
        <Rise as="p" className="lede">Tell me what you need on WhatsApp or by email, and I’ll get back to you.</Rise>
        <Rise className="cta" delay={0.08}>
          <Magnetic><a className="btn" href={site.whatsapp} target="_blank" rel="noopener">WhatsApp {site.phone}<Arrow /></a></Magnetic>
          <a className="ul big" href={`mailto:${site.email}`}>{site.email}</a>
        </Rise>
      </section>
    </>
  );
}
