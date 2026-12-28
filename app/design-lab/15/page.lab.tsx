import type { Metadata } from "next";
import { Home } from "@/components/site/home";
import type { FooterKind } from "@/components/site/footer";
import { Pick } from "./pick";

export const metadata: Metadata = { title: "Design lab: footer and page transitions", robots: { index: false } };

const options: { id: FooterKind; vt: string; n: number; title: string; note: string }[] = [
  { id: "line", vt: "fade", n: 1, title: "Line + Fade", note: "Footer: one row (©, GitHub, LinkedIn, CV, Back to top). Pages crossfade in 240 ms." },
  { id: "signoff", vt: "morph", n: 2, title: "Sign-off + Morph", note: "Footer: a short thank-you, then Email / Elsewhere / Now columns. Clicking a project, its name flies from the list into the case-study title." },
  { id: "wordmark", vt: "slide", n: 3, title: "Wordmark + Slide", note: "Footer: links, then your name huge across the bottom edge. Pages slide: into a project from the right, back home from the left." },
];

export default function FooterLab() {
  return (
    <main className="bg-[#111]">
      <header className="absolute inset-x-0 top-0 z-50 flex items-center gap-4 bg-[#111]/85 px-4 py-2 text-xs text-white backdrop-blur">
        <strong>Design lab</strong>
        <span className="text-white/60">Step 15 of 16: Footer and page transitions, decided: Wordmark footer + Morph (the slide option is removed).</span>
        <nav className="ml-auto hidden gap-3 sm:flex">
          {options.map((o) => <a key={o.id} href={`#${o.id}`} className="underline-offset-4 hover:underline">{o.n}. {o.title}</a>)}
        </nav>
      </header>
      {options.map(({ id, vt, n, title, note }) => (
        <section key={id} id={id} aria-label={`Option ${n}: ${title}`} className="scroll-mt-8 pt-8">
          <div className="flex flex-wrap items-baseline gap-x-3 px-4 pb-3 text-sm text-white">
            <strong>Option {n}: {title}</strong>
            <span className="text-white/65">{note}</span>
          </div>
          <Pick vt={vt}><div data-theme="dark" className="bg-bg text-fg"><Home nav="island" hero="lead" cursor="lens" scroll="lead" about="letter-facts" skills="layers-ranked" moment="journey-measure" contact="brief" footer={id} /></div></Pick>
        </section>
      ))}
    </main>
  );
}
