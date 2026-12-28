import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Hero } from "@/components/site/hero";

export const metadata: Metadata = { title: "Design lab: palette", robots: { index: false } };

// Each palette is one block of the variables in globals.css. Sources are the Instagram saves brief.
const modes = [
  { id: "dark", title: "Dark mode: navy and blue", note: "Midnight navy #0F172A, a mid-blue accent #4A86F0 (lighter than the background, still a deep blue rather than cyan). Use the moon button to flip." },
  { id: "light", title: "Light mode: paper and cobalt", note: "Apple Modern greys with cobalt #0F6AD1 (a shade deeper than #1579E6 so small text passes AA). The same page, the other half of the switch." },
];

const palettes: { id: string; n: number; title: string; note: string; vars: Record<string, string> }[] = [
  {
    id: "obsidian", n: 1, title: "Obsidian, silver and crimson",
    note: "Dark. Reel #8's black and chrome silver with one crimson accent (Ruby Red #E11D3A). Closest to now, cooler and more technical.",
    vars: {
      "--bg": "#141518", "--surface": "#1e1f24", "--fg": "#ececef", "--fg-2": "#c4c5cb", "--muted": "#8f9099",
      "--accent": "#e11d3a", "--ok": "#3ddc84", "--line": "rgb(255 255 255 / 0.1)", "--line-strong": "rgb(255 255 255 / 0.3)",
      "--glow": "rgb(220 225 235 / 0.06)", "--glare": "rgb(255 255 255 / 0.08)", "--accent-soft": "rgb(225 29 58 / 0.1)", "--accent-ring": "rgb(225 29 58 / 0.4)",
      "--name-rest": "#9c9ea6", "--name-hot": "#ffffff",
    },
  },
  {
    id: "paper", n: 2, title: "Paper and cobalt",
    note: "Light-first. Reel #14's Apple Modern greys with Glacier Blue #1579E6 as the one accent. Clean, calm, reads like a product site.",
    vars: {
      "--bg": "#f5f5f7", "--surface": "#ffffff", "--fg": "#1d1d1f", "--fg-2": "#3a3a3f", "--muted": "#6e6e73",
      "--accent": "#1579e6", "--ok": "#1a9e55", "--line": "rgb(0 0 0 / 0.1)", "--line-strong": "rgb(0 0 0 / 0.3)",
      "--glow": "rgb(21 121 230 / 0.08)", "--glare": "rgb(21 121 230 / 0.06)", "--accent-soft": "rgb(21 121 230 / 0.12)", "--accent-ring": "rgb(21 121 230 / 0.35)",
      "--name-rest": "#9a9aa0", "--name-hot": "#1d1d1f",
    },
  },
  {
    id: "midnight", n: 3, title: "Midnight and cyan",
    note: "Dark blue. Reel #14's Midnight Neon navy with Electric Cyan #22D3EE as the accent. The most 'developer at night'; lively without being loud.",
    vars: {
      "--bg": "#0f172a", "--surface": "#162036", "--fg": "#eef0fb", "--fg-2": "#c5c9de", "--muted": "#8d96b3",
      "--accent": "#22d3ee", "--ok": "#4ade80", "--line": "rgb(255 255 255 / 0.1)", "--line-strong": "rgb(255 255 255 / 0.3)",
      "--glow": "rgb(34 211 238 / 0.07)", "--glare": "rgb(34 211 238 / 0.08)", "--accent-soft": "rgb(34 211 238 / 0.1)", "--accent-ring": "rgb(34 211 238 / 0.45)",
      "--name-rest": "#8d96b3", "--name-hot": "#ffffff",
    },
  },
];

export default function PaletteLab() {
  return (
    <main className="bg-[#111]">
      <header className="fixed inset-x-0 top-0 z-50 flex items-center gap-4 bg-[#111]/85 px-4 py-2 text-xs text-white backdrop-blur">
        <strong>Design lab</strong>
        <span className="text-white/60">Step 2 of 16: Palette (prototype: 2 as light, navy as dark)</span>
        <nav className="ml-auto hidden gap-3 sm:flex">
          {[...modes.map((m, i) => ({ id: m.id, n: i ? "Light" : "Dark", title: "" })), ...palettes].map((o) => <a key={o.id} href={`#${o.id}`} className="underline-offset-4 hover:underline">{o.n}{o.title && `. ${o.title}`}</a>)}
        </nav>
      </header>
      {modes.map(({ id, title, note }) => (
        <section key={id} id={id} aria-label={title} className="scroll-mt-8 pt-8">
          <div className="flex flex-wrap items-baseline gap-x-3 px-4 pb-3 text-sm text-white">
            <strong>Your pick: {title}</strong>
            <span className="text-white/65">{note}</span>
          </div>
          <div data-theme={id} className="bg-bg text-fg"><Hero themeSwitch /></div>
        </section>
      ))}
      <p className="px-4 pb-2 pt-10 text-sm text-white/65">The three original options, for comparison:</p>
      {palettes.map(({ id, n, title, note, vars }) => (
        <section key={id} id={id} aria-label={`Option ${n}: ${title}`} className="scroll-mt-8 pt-8">
          <div className="flex flex-wrap items-baseline gap-x-3 px-4 pb-3 text-sm text-white">
            <strong>Option {n}: {title}</strong>
            <span className="text-white/65">{note}</span>
            <span className="ml-auto flex gap-1">
              {["--bg", "--surface", "--fg", "--muted", "--accent"].map((k) => (
                <span key={k} title={`${k} ${vars[k]}`} className="size-4 rounded-sm ring-1 ring-white/20" style={{ background: vars[k] }} />
              ))}
            </span>
          </div>
          <div className="bg-bg text-fg" style={vars as CSSProperties}><Hero /></div>
        </section>
      ))}
    </main>
  );
}
