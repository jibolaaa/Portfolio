"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Arrow, Chat } from "./Icons";
import { budgets, needs, site, waText } from "@/lib/site";

/* The access key for the "Portfolio contact" form on web3forms.com. It is public by design: it can only deliver messages to Ibrahim's inbox. */
const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "941723d6-4132-42cd-a28a-c8e2e0158bbe";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = Partial<Record<"name" | "email" | "details", string>>;

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [details, setDetails] = useState("");
  const [trap, setTrap] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const form = useRef<HTMLFormElement>(null);

  /* Links like /contact?need=Online%20store arrive with that option already picked. */
  useEffect(() => {
    const need = new URLSearchParams(window.location.search).get("need");
    if (need && needs.includes(need)) setPicked([need]);
  }, []);

  const toggle = (n: string) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));

  const message = () =>
    [
      `Hi Ibrahim, I'm ${name.trim()}${business.trim() ? ` from ${business.trim()}` : ""}.`,
      picked.length ? `What I need: ${picked.join(", ")}` : "",
      budget ? `Budget: ${budget}` : "",
      details.trim() ? `\n${details.trim()}` : "",
      email.trim() ? `\nMy email: ${email.trim()}` : "",
    ].filter(Boolean).join("\n");

  const subject = () => `New project from ${name.trim() || "your website"}`;

  const check = (viaEmail: boolean) => {
    const e: Errors = {};
    if (!name.trim()) e.name = "Add your name.";
    if (viaEmail && !EMAIL_RE.test(email.trim())) e.email = "Add your email, so I can reply.";
    if (!details.trim() && picked.length === 0) e.details = "Pick what you need or tell me a little about the project.";
    setErrors(e);
    const first = (["name", "email", "details"] as const).find((k) => e[k]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    return !first;
  };

  const sendWhatsApp = () => {
    if (!check(false)) return;
    window.open(waText(message()), "_blank", "noopener");
  };

  const sendEmail = async () => {
    if (!check(true) || trap) return;
    if (!KEY) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject())}&body=${encodeURIComponent(message())}`;
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: KEY,
          subject: subject(),
          from_name: "Portfolio contact form",
          name: name.trim(),
          email: email.trim(),
          business: business.trim() || "Not given",
          needs: picked.join(", ") || "Not given",
          budget: budget || "Not given",
          message: details.trim() || "No details given",
          botcheck: false,
        }),
      });
      const data = await res.json().catch(() => ({}));
      setStatus(res.ok && data.success ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <motion.div className="sent" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }} role="status">
        <p className="sent-big">Sent. Thank you, {name.trim().split(" ")[0]}.</p>
        <p className="lede">Your message is in my inbox. I’ll reply to {email.trim()}.</p>
        <button type="button" className="ul big" onClick={() => { setStatus("idle"); setDetails(""); }}>Send another message<Arrow /></button>
      </motion.div>
    );
  }

  return (
    <form ref={form} className="form" noValidate onSubmit={(e) => { e.preventDefault(); sendWhatsApp(); }}>
      <Field label="Your name" error={errors.name}>
        <input className="input" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" aria-invalid={!!errors.name} />
      </Field>
      <div className="two">
        <Field label="Email" hint="needed to send by email" error={errors.email}>
          <input className="input" name="email" type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@business.com" aria-invalid={!!errors.email} />
        </Field>
        <Field label="Business or brand" hint="optional">
          <input className="input" name="business" autoComplete="organization" value={business} onChange={(e) => setBusiness(e.target.value)} placeholder="Business name" />
        </Field>
      </div>
      <fieldset className="field">
        <legend className="label">What do you need? <small>pick any</small></legend>
        <div className="opts">
          {needs.map((n) => (
            <button key={n} type="button" className="opt" aria-pressed={picked.includes(n)} onClick={() => toggle(n)}>{n}</button>
          ))}
        </div>
      </fieldset>
      <fieldset className="field">
        <legend className="label">Budget</legend>
        <div className="opts" role="radiogroup" aria-label="Budget">
          {budgets.map((b) => (
            <button key={b} type="button" role="radio" className="opt" aria-checked={budget === b} onClick={() => setBudget(budget === b ? "" : b)}>{b}</button>
          ))}
        </div>
      </fieldset>
      <Field label="About the project" error={errors.details}>
        <textarea className="input" name="details" rows={4} value={details} onChange={(e) => setDetails(e.target.value)} placeholder="What does your business do, and what should the site help with?" aria-invalid={!!errors.details} />
      </Field>
      <input className="trap" type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" checked={trap} onChange={(e) => setTrap(e.target.checked)} aria-hidden="true" />

      <div className="send">
        <button type="submit" className="btn-s solid"><Chat />Send on WhatsApp</button>
        <button type="button" className="btn-s line" onClick={sendEmail} disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send by email"}<Arrow />
        </button>
      </div>
      <AnimatePresence>
        {status === "failed" && (
          <motion.p className="err" role="alert" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            That didn’t go through. Try WhatsApp, or email me at {site.email}.
          </motion.p>
        )}
      </AnimatePresence>
      <p className="send-note">
        WhatsApp opens with your answers already typed. {KEY ? "Email sends straight from this page." : "Email opens your mail app with your answers already typed."}
      </p>
    </form>
  );
}

function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <label className={`field${error ? " bad" : ""}`}>
      <span className="label">{label}{hint && <small> {hint}</small>}</span>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span className="err" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{error}</motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}
