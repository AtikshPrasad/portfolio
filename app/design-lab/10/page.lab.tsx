import type { Metadata } from "next";
import { Home } from "@/components/site/home";
import type { AboutKind } from "@/components/site/about";

export const metadata: Metadata = { title: "Design lab: about", robots: { index: false } };

const options: { id: AboutKind; n: number; title: string; note: string }[] = [
  { id: "letter", n: 1, title: "Letter", note: "Four short first-person paragraphs: what I build, what's shipped, where I've worked, what I'm open to. Blue on the words a client scans for." },
  { id: "timeline", n: 2, title: "Timeline", note: "One line, then 2024 to 2028 on a thin line: Collab Junction, Agro Trace, and a green 'Now' row. Years turn blue on hover." },
  { id: "facts", n: 3, title: "Fact sheet", note: "One line, then labelled rows: studying (with CGPA), shipped, worked at, leading, writes, open to. Easiest to skim." },
  { id: "letter-facts", n: 4, title: "Letter + fact sheet", note: "The letter, then the fact rows underneath, then GitHub and LinkedIn." },
  { id: "letter-timeline", n: 5, title: "Letter + timeline", note: "The letter, then the 2024 to 2028 line underneath, then GitHub and LinkedIn." },
];

export default function AboutLab() {
  return (
    <main className="bg-[#111]">
      <header className="absolute inset-x-0 top-0 z-50 flex items-center gap-4 bg-[#111]/85 px-4 py-2 text-xs text-white backdrop-blur">
        <strong>Design lab</strong>
        <span className="text-white/60">Step 10 of 16: About, decided: 4, letter + fact sheet (no photo yet: the old photos are placeholders)</span>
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
          <div data-theme="dark" className="bg-bg text-fg"><Home nav="island" hero="lead" cursor="lens" scroll="lead" about={id} /></div>
        </section>
      ))}
    </main>
  );
}
