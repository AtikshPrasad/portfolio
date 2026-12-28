import type { Metadata } from "next";
import { Home } from "@/components/site/home";
import type { CursorKind } from "@/components/site/cursor";

export const metadata: Metadata = { title: "Design lab: cursor", robots: { index: false } };

const options: { id: CursorKind; n: number; title: string; note: string }[] = [
  { id: "tag", n: 1, title: "Hint tag", note: "A small dot replaces your cursor. Over things whose effect isn't obvious, a small tag says what will happen: opens your mail app, copies the address, PDF size, switches theme." },
  { id: "corners", n: 2, title: "Frame", note: "Four small accent corners ride with the cursor and snap out to frame whatever you can click, like a viewfinder. A small accent dot is the cursor itself." },
  { id: "lens", n: 3, title: "Lens", note: "The cursor is a small circle that inverts what's under it. It grows over links and swells over your name, inverting the letters." },
];

export default function CursorLab() {
  return (
    <main className="bg-[#111]">
      <header className="absolute inset-x-0 top-0 z-50 flex items-center gap-4 bg-[#111]/85 px-4 py-2 text-xs text-white backdrop-blur">
        <strong>Design lab</strong>
        <span className="text-white/60">Step 8 of 16: Cursor, decided: 3, Lens (desktop with a mouse only; phones and reduced motion get none)</span>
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
          <div data-theme="dark" className="bg-bg text-fg"><Home nav="island" hero="lead" cursor={id} /></div>
        </section>
      ))}
    </main>
  );
}
