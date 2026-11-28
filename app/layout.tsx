import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ViewTransitions } from "next-view-transitions";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import CursorLabel from "@/components/CursorLabel";
import { themeScript } from "@/lib/theme";
import "./globals.css";

const sans = localFont({
  src: "./fonts/instrument-sans.woff2",
  variable: "--font-sans",
  weight: "400 700",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
});

const serif = localFont({
  src: [
    { path: "./fonts/instrument-serif.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Ibrahim Raji, software engineer in Lagos", template: "%s, Ibrahim Raji" },
  description: "Ibrahim Raji is a software engineer and web developer in Lagos, Nigeria. He builds websites, online stores and the systems behind them.",
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransitions>
      <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
        <head>
          <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        </head>
        <body>
          <SmoothScroll />
          <Header />
          <main>{children}</main>
          <Footer />
          <CursorLabel />
        </body>
      </html>
    </ViewTransitions>
  );
}
