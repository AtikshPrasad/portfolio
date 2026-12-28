import type { Metadata } from "next";
import { Home } from "@/components/site/home";
import type { SectionMotionKind } from "@/components/site/section-motion";

export const metadata: Metadata = { title: "Design lab: scroll", robots: { index: false } };

const options: { id: SectionMotionKind; n: number; title: string; note: string }[] = [
  { id: "rise", n: 1, title: "Rise", note: "As each section comes into view, its label, then its content, then each project row rises 16px and fades in, 70ms apart. Once only." },
  { id: "draw", n: 2, title: "Draw", note: "The hairlines between sections and project rows draw themselves left to right, the section label wipes in, then the content fades up. Once only." },
  { id: "focus", n: 3, title: "Focus", note: "Tied to scroll: the section you're reading is at full strength with its label in blue; the rest fade back to 30% and come forward as you reach them." },
];

export default function ScrollLab() {
  return (
    <main className="bg-[#111]">
      <header className="absolute inset-x-0 top-0 z-50 flex items-center gap-4 bg-[#111]/85 px-4 py-2 text-xs text-white backdrop-blur">
        <strong>Design lab</strong>
        <span className="text-white/60">Step 9 of 16: Scroll and section transitions (decided: 2 + 3, on the real home page)</span>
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
          <div data-theme="dark" className="bg-bg text-fg"><Home nav="island" hero="lead" cursor="lens" scroll={id} /></div>
        </section>
      ))}
    </main>
  );
}
