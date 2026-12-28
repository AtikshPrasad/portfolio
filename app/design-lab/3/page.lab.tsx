import type { Metadata } from "next";
import { Archivo, Bricolage_Grotesque, IBM_Plex_Mono, IBM_Plex_Sans, Inter, JetBrains_Mono } from "next/font/google";
import type { CSSProperties } from "react";
import { Hero } from "@/components/site/hero";

export const metadata: Metadata = { title: "Design lab: typography", robots: { index: false } };

// Mona Sans, Geist and Geist Mono come from the root layout (the chosen pairing).
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["wdth", "opsz"], variable: "--font-bricolage" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jbm = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jbm" });
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono" });

// Each pairing swaps the three font roles the site already uses: display (font-kinetic), body (font-sans), mono.
const pairings: { id: string; n: number; title: string; note: string; fonts: Record<string, string> }[] = [
  { id: "bricolage", n: 1, title: "Bricolage Grotesque + Inter + JetBrains Mono", note: "Characterful. What Step 1 used: a quirky grotesque with ink traps, a neutral body, a classic coding mono.", fonts: { "--font-display": "var(--font-bricolage)", "--font-body": "var(--font-inter)", "--font-code": "var(--font-jbm)" } },
  { id: "mona", n: 2, title: "Mona Sans + Geist + Geist Mono", note: "Engineered. Mona Sans is GitHub's own typeface; Geist is Vercel's. A quiet nod to the tools you ship with, precise and modern.", fonts: {} },
  { id: "archivo", n: 3, title: "Archivo + IBM Plex Sans + IBM Plex Mono", note: "Industrial. A grotesque that stretches from condensed to wide, with IBM's engineering-document family for text and code.", fonts: { "--font-display": "var(--font-archivo)", "--font-body": "var(--font-plex)", "--font-code": "var(--font-plex-mono)" } },
];

function Specimen() {
  return (
    <div className="border-t border-line px-6 py-16 sm:px-12">
      <p className="font-mono text-xs text-muted">02 / Selected work</p>
      <h2 className="mt-3 max-w-4xl font-kinetic text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.02em]">Apps built end to end, from the schema to the screen.</h2>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-fg-2">
        At Agro Trace I was the primary developer of a farm ERP app: React Native on the front, Node.js, Express and MySQL behind it, with role-based access and CI on GitHub Actions.
      </p>
      <p className="mt-5 font-mono text-xs text-muted">const stack = [&quot;React Native&quot;, &quot;Node.js&quot;, &quot;PostgreSQL&quot;]; // 0123456789</p>
    </div>
  );
}

export default function TypeLab() {
  return (
    <main className={`bg-[#111] ${bricolage.variable} ${inter.variable} ${jbm.variable} ${archivo.variable} ${plex.variable} ${plexMono.variable}`}>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center gap-4 bg-[#111]/85 px-4 py-2 text-xs text-white backdrop-blur">
        <strong>Design lab</strong>
        <span className="text-white/60">Step 3 of 16: Typography (decided: option 2)</span>
        <nav className="ml-auto hidden gap-3 sm:flex">
          {pairings.map((o) => <a key={o.id} href={`#${o.id}`} className="underline-offset-4 hover:underline">{o.n}. {o.title.split(" + ")[0]}</a>)}
        </nav>
      </header>
      {pairings.map(({ id, n, title, note, fonts }) => (
        <section key={id} id={id} aria-label={`Option ${n}: ${title}`} className="scroll-mt-8 pt-8">
          <div className="flex flex-wrap items-baseline gap-x-3 px-4 pb-3 text-sm text-white">
            <strong>Option {n}: {title}</strong>
            <span className="text-white/65">{note}</span>
          </div>
          <div data-theme="dark" className="bg-bg font-sans text-fg" style={fonts as CSSProperties}>
            <Hero />
            <Specimen />
          </div>
        </section>
      ))}
    </main>
  );
}
