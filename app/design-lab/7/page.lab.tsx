import type { Metadata } from "next";
import { Home, type HeroKind } from "@/components/site/home";

export const metadata: Metadata = { title: "Design lab: hero", robots: { index: false } };

const options: { id: HeroKind; n: number; title: string; note: string }[] = [
  { id: "proof", n: 1, title: "Proof line", note: "Under the buttons, three short facts with green dots: BVConnect live on both stores, the Agro Trace ERP in production, GTE. A soft light follows your cursor across the panel." },
  { id: "roll", n: 2, title: "Rolling offer", note: "\"I build …\" rolls through websites for small businesses, apps for startups, and the backend behind them, each with its proof underneath. Pauses while you point at it. Shows your time in India." },
  { id: "statement", n: 3, title: "Statement", note: "The offer becomes a large statement. \"websites\" and \"apps\" get an underline that draws in; point at one (or tap it) and the work list dims everything that isn't that kind." },
];

export default function HeroLab() {
  return (
    <main className="bg-[#111]">
      <header className="absolute inset-x-0 top-0 z-50 flex items-center gap-4 bg-[#111]/85 px-4 py-2 text-xs text-white backdrop-blur">
        <strong>Design lab</strong>
        <span className="text-white/60">Step 7 of 16: Hero (decided: 3 with 1's proof line, now on the real home page)</span>
        <nav className="ml-auto hidden gap-3 sm:flex">
          {options.map((o) => <a key={o.id} href={`#${o.id}`} className="underline-offset-4 hover:underline">{o.n}. {o.title}</a>)}
        </nav>
      </header>
      {options.map(({ id, n, title, note }) => (
        <section key={id} id={id} aria-label={`Option ${n}: ${title}`} className="scroll-mt-8 pt-8">
          <div className="flex flex-wrap items-baseline gap-x-3 px-4 pb-3 text-sm text-white">
            <strong>Option {n}: {title}</strong>
            <span className="text-white/65">{note}</span>
          </div>
          <div data-theme="dark" className="bg-bg text-fg"><Home nav="island" hero={id} /></div>
        </section>
      ))}
    </main>
  );
}
