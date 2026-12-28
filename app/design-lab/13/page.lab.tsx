import type { Metadata } from "next";
import { Home } from "@/components/site/home";
import type { MomentKind } from "@/components/site/moments";

export const metadata: Metadata = { title: "Design lab: signature moment", robots: { index: false } };

const options: { id: MomentKind; n: number; title: string; note: string }[] = [
  { id: "journey", n: 1, title: "Journey", note: "Under About, a blue line weaves down the page as you scroll, from 2024 to 2028. Each stop lights up as the line reaches it; 'Now' glows green." },
  { id: "stack", n: 2, title: "Stack", note: "In What I build, a product assembles itself: Data, then Server, then Screens drop into place, and a 'Shipped: BVConnect' badge lands on top. Point at a layer to lift it." },
  { id: "measure", n: 3, title: "Self-measure", note: "In What I build, the site measures itself in the visitor's own browser (load time, layout shift, size) and counts the numbers up. Live proof of website quality, on their device." },
];

export default function MomentLab() {
  return (
    <main className="bg-[#111]">
      <header className="absolute inset-x-0 top-0 z-50 flex items-center gap-4 bg-[#111]/85 px-4 py-2 text-xs text-white backdrop-blur">
        <strong>Design lab</strong>
        <span className="text-white/60">Step 13 of 16: Signature moment, decided: 1 + 3 (Journey under About, Self-measure in What I build)</span>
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
          <div data-theme="dark" className="bg-bg text-fg"><Home nav="island" hero="lead" cursor="lens" scroll="lead" about="letter-facts" skills="layers-ranked" moment={id} /></div>
        </section>
      ))}
    </main>
  );
}
