import type { Metadata } from "next";
import Soon from "@/components/Soon";
export const metadata: Metadata = { title: "Work" };
export default function Work() {
  return <Soon eyebrow="Software development / Next.js & React Native" first="Websites, stores" second="& systems." />;
}
