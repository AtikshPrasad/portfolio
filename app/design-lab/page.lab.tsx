import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Design lab", robots: { index: false } };

const steps = [
  { n: 1, name: "Personality", status: "Decided: the mix (font of 2, mood of 3)" },
  { n: 2, name: "Palette", status: "Choosing now" },
];

export default function LabIndex() {
  return (
    <main className="min-h-dvh bg-[#111] p-8 text-white">
      <h1 className="text-2xl font-semibold">Design lab</h1>
      <p className="mt-1 text-white/60">One page per step. Decisions are logged in DESIGN.md.</p>
      <ol className="mt-6 space-y-2">
        {steps.map((s) => (
          <li key={s.n}><Link href={`/design-lab/${s.n}`} className="underline underline-offset-4">Step {s.n}: {s.name}</Link> <span className="text-white/60">· {s.status}</span></li>
        ))}
      </ol>
    </main>
  );
}
