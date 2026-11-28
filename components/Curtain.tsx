"use client";

import { motion, useAnimate } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const names: Record<string, string> = { "/": "Home", "/work": "Work", "/about": "About", "/contact": "Contact" };
const ease = [0.7, 0, 0.2, 1] as const;

/* The curtain page change: a panel rises with the page's name, the page changes behind it, then it lifts away. */
export default function Curtain() {
  const router = useRouter();
  const pathname = usePathname();
  const [scope, animate] = useAnimate();
  const [label, setLabel] = useState("");
  const pending = useRef<string | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    const go = async (e: Event) => {
      const url = (e as CustomEvent<string>).detail;
      const path = url.split(/[?#]/)[0] || "/";
      if (busy.current) return;
      if (path === window.location.pathname) { router.push(url); return; }
      busy.current = true;
      setLabel(names[path] || "");
      const el = scope.current as HTMLElement;
      el.style.visibility = "visible";
      await Promise.all([
        animate(el, { y: ["100%", "0%"] }, { duration: 0.55, ease }),
        animate(".curtain-label", { y: ["60%", "0%"], opacity: [0, 1] }, { duration: 0.5, ease, delay: 0.15 }),
      ]);
      pending.current = path;
      router.push(url);
    };
    window.addEventListener("curtain-go", go);
    return () => window.removeEventListener("curtain-go", go);
  }, [animate, router, scope]);

  useEffect(() => {
    if (!pending.current || pending.current !== pathname) return;
    pending.current = null;
    const el = scope.current as HTMLElement;
    const lift = async () => {
      await new Promise((r) => setTimeout(r, 160));
      await Promise.all([
        animate(".curtain-label", { y: ["0%", "-40%"], opacity: [1, 0] }, { duration: 0.4, ease }),
        animate(el, { y: ["0%", "-100%"] }, { duration: 0.65, ease, delay: 0.05 }),
      ]);
      el.style.visibility = "hidden";
      busy.current = false;
    };
    lift();
  }, [pathname, animate, scope]);

  return (
    <motion.div ref={scope} className="curtain" aria-hidden="true" style={{ visibility: "hidden", y: "100%" }}>
      <span className="curtain-label">{label}</span>
    </motion.div>
  );
}
