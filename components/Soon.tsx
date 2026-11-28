import { Link } from "next-view-transitions";
import { Line, Rise } from "./Motion";

/* Placeholder while Home is being approved. */
export default function Soon({ eyebrow, first, second }: { eyebrow: string; first: string; second: string }) {
  return (
    <section className="hero wrap soon">
      <Rise inView={false} as="p" className="eyebrow" y={12}>{eyebrow}</Rise>
      <h1 className="display">
        <Line delay={0.1}>{first}</Line>
        <Line delay={0.22} className="serif accent">{second}</Line>
      </h1>
      <Rise inView={false} delay={0.4} as="p" className="lede">This page comes next. Home is first, so you can check the look before I build the rest.</Rise>
      <Rise inView={false} delay={0.5} className="cta"><Link href="/" className="ul big">Back to Home</Link></Rise>
    </section>
  );
}
