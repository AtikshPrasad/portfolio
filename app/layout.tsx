import type { Metadata } from "next";
import { Geist, Geist_Mono, Mona_Sans } from "next/font/google";
import "./globals.css";
import { Analytics } from "@/components/site/analytics";
import { PageTransition } from "@/components/site/title-morph";
import { site } from "@/lib/seo";

// Step 3 (DESIGN.md): Mona Sans for display, Geist for text, Geist Mono for code and labels.
const display = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display" });
const body = Geist({ subsets: ["latin"], variable: "--font-body" });
const code = Geist_Mono({ subsets: ["latin"], variable: "--font-code" });

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "Atiksh Prasad",
  verification: { google: "2wzKfgvpkcuDZFnTVKlYJBy3009mHT9dKysl5oqVnuk" }, // Search Console ownership: removing it loses access
};

// Before first paint: the saved theme, else the device setting; and whether the home intro plays (first visit in this tab, desktop-size screens only: on phones it hid the largest text and pushed LCP past 2.5 s).
const boot = `try{var d=document.documentElement,t=localStorage.theme;d.dataset.theme=t==="light"||t==="dark"?t:matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";if(location.pathname==="/"&&!sessionStorage.introSeen&&matchMedia("(min-width: 1024px)").matches&&!matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.intro=""}catch(e){}`;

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
