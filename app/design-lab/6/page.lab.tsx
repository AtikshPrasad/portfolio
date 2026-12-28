import type { Metadata } from "next";
import { Home, type NavKind } from "@/components/site/home";

export const metadata: Metadata = { title: "Design lab: navigation", robots: { index: false } };

const options: { id: string; nav: NavKind; n: number; title: string; note: string }[] = [
  { id: "rail", nav: "rail", n: 4, title: "Progress rail", note: "A thin line on the right fills as you scroll; dots mark each section and the current one is named. Hover it to see every section and jump. Phones: a thin progress line along the top." },
  { id: "island", nav: "island", n: 5, title: "Island", note: "A small pill at the top shows the section you're in (the name rolls over as you scroll) and a ring that fills with progress. Click it and it grows into the full menu with Email me and CV. Same on phones." },
  { id: "tabs", nav: "tabs", n: 6, title: "Scroll tabs", note: "A tab bar pinned above the work. The underline glides between tabs in step with your scroll, and jumps to whatever tab you point at. Phones: the tabs scroll sideways, with Email me at the end." },
  { id: "panel", nav: "panel", n: 1, title: "Index in the panel", note: "A short numbered list of sections sits in the pinned left panel; a blue line marks where you are as you scroll. Phones: no menu, the page is one short scroll." },
  { id: "dock", nav: "dock", n: 2, title: "Floating dock", note: "Once you scroll into the work, a pill slides up at the bottom with the sections and Email me; a soft blue highlight slides to the current section. Phones: Work, About and Email." },
  { id: "menu", nav: "menu", n: 3, title: "Command menu", note: "A 'Menu ⌘K' button in the top row opens a search box: jump to a section or project, email, copy email, CV, switch theme, all by keyboard. Phones: opens as a sheet from the bottom." },
];

export default function NavLab() {
  return (
    <main className="bg-[#111]">
      <header className="absolute inset-x-0 top-0 z-50 flex items-center gap-4 bg-[#111]/85 px-4 py-2 text-xs text-white backdrop-blur">
        <strong>Design lab</strong>
        <span className="text-white/60">Step 6 of 16: Navigation (decided: option 5, Island, now on the real home page)</span>
        <nav className="ml-auto hidden gap-3 sm:flex">
          {options.map((o) => <a key={o.id} href={`#${o.id}`} className="underline-offset-4 hover:underline">{o.n}. {o.title}</a>)}
        </nav>
      </header>
      {options.map(({ id, nav, n, title, note }) => (
        <section key={id} id={id} aria-label={`Option ${n}: ${title}`} className="scroll-mt-8 pt-8">
          <div className="flex flex-wrap items-baseline gap-x-3 px-4 pb-3 text-sm text-white">
            <strong>Option {n}: {title}</strong>
            <span className="text-white/65">{note}</span>
          </div>
          <div data-theme="dark" className="bg-bg text-fg"><Home nav={nav} /></div>
        </section>
      ))}
    </main>
  );
}
