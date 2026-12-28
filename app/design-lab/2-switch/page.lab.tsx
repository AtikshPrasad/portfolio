import type { Metadata } from "next";
import { Hero } from "@/components/site/hero";
import type { SwitchStyle } from "@/components/site/theme-switch";

export const metadata: Metadata = { title: "Design lab: theme switch", robots: { index: false } };

const options: { id: SwitchStyle; n: number; title: string; note: string }[] = [
  { id: "circle", n: 1, title: "Circle reveal", note: "The new theme grows out of the moon/sun button in a circle until it covers the page. 650 ms, ease-out." },
  { id: "wipe", n: 2, title: "Soft wipe", note: "The new theme sweeps across from the switch's side behind a soft gradient edge. 750 ms, ease-out." },
  { id: "fade", n: 3, title: "Crossfade with blur", note: "The old theme blurs out as the new one comes into focus. 320–380 ms. Quietest of the three." },
];

export default function SwitchLab() {
  return (
    <main className="bg-[#111]">
      <header className="fixed inset-x-0 top-0 z-50 flex items-center gap-4 bg-[#111]/85 px-4 py-2 text-xs text-white backdrop-blur">
        <strong>Design lab</strong>
        <span className="text-white/60">Step 2 extra: theme switch animation</span>
        <nav className="ml-auto hidden gap-3 sm:flex">
          {options.map((o) => <a key={o.id} href={`#${o.id}`} className="underline-offset-4 hover:underline">{o.n}. {o.title}</a>)}
        </nav>
      </header>
      {options.map(({ id, n, title, note }) => (
        <section key={id} id={id} aria-label={`Option ${n}: ${title}`} className="scroll-mt-8 pt-8">
          <div className="flex flex-wrap items-baseline gap-x-3 px-4 pb-3 text-sm text-white">
            <strong>Option {n}: {title}</strong>
            <span className="text-white/65">{note} Click the moon button.</span>
          </div>
          <div data-theme="dark" className="bg-bg text-fg"><Hero themeSwitch switchStyle={id} /></div>
        </section>
      ))}
    </main>
  );
}
