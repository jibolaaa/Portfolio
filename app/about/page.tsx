import type { Metadata } from "next";
import Soon from "@/components/Soon";
export const metadata: Metadata = { title: "About" };
export default function About() {
  return <Soon eyebrow="About" first="Hi, I’m" second="Ibrahim." />;
}
