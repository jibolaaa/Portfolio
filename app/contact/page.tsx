import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { LagosTime, Line, Rise } from "@/components/Motion";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Ibrahim Raji about your project: what you need, your budget and the details. Send it on WhatsApp or by email.",
};

export default function Contact() {
  return (
    <section className="hero wrap contact">
      <Rise inView={false} as="p" className="eyebrow" y={12}>Contact</Rise>
      <h1 className="display">
        <Line delay={0.1}>Tell me about</Line>
        <Line delay={0.22} className="serif accent">your project.</Line>
      </h1>
      <div className="contact-grid">
        <Rise inView={false} delay={0.4} className="c-lede">
          <p className="lede">Fill this in and send it on WhatsApp or by email, whichever suits you. I’ll get back to you.</p>
        </Rise>
        <Rise inView={false} delay={0.5} className="c-form">
          <ContactForm />
        </Rise>
        <Rise delay={0.1} className="c-direct">
          <p className="eyebrow">Or reach me directly</p>
          <dl className="direct">
            <div><dt>WhatsApp</dt><dd><a href={site.whatsapp} target="_blank" rel="noopener">{site.phone}</a></dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div><dt>LinkedIn</dt><dd><a href={site.linkedin} target="_blank" rel="noopener">{site.name}</a></dd></div>
            <div><dt>GitHub</dt><dd><a href={site.github} target="_blank" rel="noopener">jibolaaa</a></dd></div>
            <div><dt>Time in Lagos</dt><dd><LagosTime /></dd></div>
          </dl>
        </Rise>
      </div>
    </section>
  );
}
