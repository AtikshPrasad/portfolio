import type { Metadata } from "next";
import { CaseStudy, type CaseLayout } from "@/components/site/case-study";

export const metadata: Metadata = { title: "Design lab: case study", robots: { index: false } };

const options: { id: CaseLayout; n: number; title: string; note: string }[] = [
  { id: "doc", n: 1, title: "Long read", note: "One centred column: title, facts, the demo or screens, then the problem and what I built, then a call to email and the next project." },
  { id: "split", n: 2, title: "Split", note: "The home page's layout: title and facts pinned on the left, the demo, screens and story scroll on the right." },
  { id: "demo", n: 3, title: "Demo first", note: "A centred title, then the live app as the hero (in a phone or browser frame), with the story and facts underneath." },
];

export default async function CaseLab({ searchParams }: { searchParams: Promise<{ p?: string }> }) {
  const { p = "global-trade-exchange" } = await searchParams;
  return (
    <main className="bg-[#111]">
      <header className="absolute inset-x-0 top-0 z-50 flex items-center gap-4 bg-[#111]/85 px-4 py-2 text-xs text-white backdrop-blur">
        <strong>Design lab</strong>
        <span className="text-white/60">Step 12 of 16: Case-study page, decided: 2, Split, now at /work/&lt;slug&gt; ({p}; try ?p=bvconnect or ?p=orbit)</span>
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
          <div data-theme="dark" className="bg-bg text-fg"><CaseStudy slug={p} layout={id} /></div>
        </section>
      ))}
    </main>
  );
}
