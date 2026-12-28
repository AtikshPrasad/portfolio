import type { Metadata } from "next";
import { Home } from "@/components/site/home";
import type { SkillsKind } from "@/components/site/skills";

export const metadata: Metadata = { title: "Design lab: skills", robots: { index: false } };

const options: { id: SkillsKind; n: number; title: string; note: string }[] = [
  { id: "ranked", n: 1, title: "Counted", note: "Every skill from a shipped project, ranked by how many of the four projects used it, with a thin bar that fills as the section arrives and the projects named beside it." },
  { id: "layers", n: 2, title: "Layers", note: "Screens, Servers, Data, Shipping: the four layers of a product and what you use for each, so a client sees one person covers all of it." },
  { id: "matrix", n: 3, title: "Matrix", note: "Skills down the side, the four projects across the top, dots where used. Point at a project and its column lights up while the rest goes grey." },
  { id: "layers-matrix", n: 4, title: "Layers + matrix", note: "The four layers first, then the skills-by-project grid underneath for anyone who wants the proof." },
  { id: "layers-ranked", n: 5, title: "Layers + counted", note: "The four layers first, then the ranked bars underneath." },
];

export default function SkillsLab() {
  return (
    <main className="bg-[#111]">
      <header className="absolute inset-x-0 top-0 z-50 flex items-center gap-4 bg-[#111]/85 px-4 py-2 text-xs text-white backdrop-blur">
        <strong>Design lab</strong>
        <span className="text-white/60">Step 11 of 16: Skills, decided: 5, layers + counted (a new section between What I build and About; the island lists it)</span>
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
          <div data-theme="dark" className="bg-bg text-fg"><Home nav="island" hero="lead" cursor="lens" scroll="lead" about="letter-facts" skills={id} /></div>
        </section>
      ))}
    </main>
  );
}
