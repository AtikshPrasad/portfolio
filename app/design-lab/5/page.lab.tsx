import type { Metadata } from "next";
import { IntroDemo, type IntroKind } from "@/components/lab/intros";

export const metadata: Metadata = { title: "Design lab: intro", robots: { index: false } };

const options: { id: IntroKind; n: number; title: string; note: string }[] = [
  { id: "rise", n: 1, title: "Rise", note: "No loading screen. Your name rises in letter by letter, then the offer, buttons and projects follow. Everything is readable in under a second." },
  { id: "boot", n: 2, title: "Boot log", note: "A short terminal screen lists your projects as if building them, then lifts away. About 1.8 s; a click skips it. Shown once per visit." },
  { id: "land", n: 3, title: "Name lands", note: "Your name rises in big, wide and bold in the middle of the screen, then glides into its place and thins out letter by letter as the page appears. About 2.2 s; a click, key or scroll skips it." },
];

export default function IntroLab() {
  return (
    <main className="bg-[#111]">
      <header className="fixed inset-x-0 top-0 z-50 flex items-center gap-4 bg-[#111]/85 px-4 py-2 text-xs text-white backdrop-blur">
        <strong>Design lab</strong>
        <span className="text-white/60">Step 5 of 16: Intro (decided: option 3, now on the real home page)</span>
        <nav className="ml-auto hidden gap-3 sm:flex">
          {options.map((o) => <a key={o.id} href={`#${o.id}`} className="underline-offset-4 hover:underline">{o.n}. {o.title}</a>)}
        </nav>
      </header>
      {options.map(({ id, n, title, note }) => (
        <section key={id} id={id} aria-label={`Option ${n}: ${title}`} className="scroll-mt-8 pt-8">
          <div className="flex flex-wrap items-baseline gap-x-3 px-4 pb-3 pr-24 text-sm text-white">
            <strong>Option {n}: {title}</strong>
            <span className="text-white/65">{note}</span>
          </div>
          <div data-theme="dark" className="bg-bg text-fg"><IntroDemo kind={id} /></div>
        </section>
      ))}
    </main>
  );
}
