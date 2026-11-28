import type { Metadata } from "next";
import Soon from "@/components/Soon";
export const metadata: Metadata = { title: "Contact" };
export default function Contact() {
  return <Soon eyebrow="Contact" first="Let’s talk" second="about it." />;
}
