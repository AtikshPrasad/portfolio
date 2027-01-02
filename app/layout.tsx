import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Analytics } from "@/components/site/analytics";
import { PageTransition } from "@/components/site/title-morph";
import { site } from "@/lib/seo";

// Step 3 (DESIGN.md): Mona Sans for display, Geist for text, Geist Mono for code and labels.
// The files hold only the characters this site uses (154 KB before, now under 110): on a slow phone they compete with the headline for the line.
// To add one, run fonttools' pyftsubset on the originals from github.com/google/fonts with: --unicodes="U+20-7E,U+A0,U+A9,U+B7,U+D7,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2022,U+2026,U+20B9,U+2191,U+2193,U+2212" --layout-features+=tnum --no-hinting --flavor=woff2
const display = localFont({ src: "./fonts/mona-sans.woff2", weight: "200 900", declarations: [{ prop: "font-stretch", value: "75% 125%" }], variable: "--font-display" });
const body = localFont({ src: "./fonts/geist.woff2", weight: "100 900", variable: "--font-body" });
const code = localFont({ src: "./fonts/geist-mono.woff2", weight: "100 900", variable: "--font-code", preload: false }); // small labels only: it can arrive after the headline

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "Atiksh Prasad",
  verification: { google: "2wzKfgvpkcuDZFnTVKlYJBy3009mHT9dKysl5oqVnuk" }, // Search Console ownership: removing it loses access
};

// First: when this page was first hidden, if ever, so the measured-now box (moments.tsx) can discard paints timed in a background tab.
// Before first paint: the saved theme, else the device setting; and whether the home intro plays (first visit in this tab, desktop-size screens only: on phones it hid the largest text and pushed LCP past 2.5 s).
const boot = `if(document.hidden)hiddenAt=0;else document.addEventListener("visibilitychange",function(){window.hiddenAt=performance.now()},{once:true});try{var d=document.documentElement,t=localStorage.theme;d.dataset.theme=t==="light"||t==="dark"?t:matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";if(location.pathname==="/"&&!sessionStorage.introSeen&&matchMedia("(min-width: 1024px)").matches&&!matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.intro=""}catch(e){}`;

declare global { interface Window { hiddenAt?: number } }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${code.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body className="bg-bg text-fg"><PageTransition />{children}<Analytics /></body>
    </html>
  );
}
