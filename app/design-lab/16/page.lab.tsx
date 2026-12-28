import type { Metadata } from "next";
import { Specimens, type Lang } from "@/components/lab/motion-lang";

export const metadata: Metadata = { title: "Design lab: motion language", robots: { index: false } };

const options: { id: Lang; n: number; title: string; note: string }[] = [
  { id: "settle", n: 1, title: "Settle", note: "Quiet and exact. Things fade and rise 8 px; hovers change colour, not shape. Two curves, three durations (150 / 240 / 640 ms), no springs." },
  { id: "weight", n: 2, title: "Weight", note: "The type does the moving. Headings arrive thin and wide and settle to weight, like your name intro; labels swap by squeezing; hover and press thicken the letters. Everything else only fades." },
  { id: "spring", n: 3, title: "Spring", note: "Tactile and physical. Entrances rise 24 px on a spring with a small overshoot; buttons squish and bounce back; rows lean toward the pointer. All of it can be interrupted mid-move." },
];

export default function MotionLab() {
  return (
    <main className="min-h-dvh bg-[#111]">
      <header className="sticky top-0 z-40 flex items-center gap-4 bg-[#111]/85 px-4 py-2 text-xs text-white backdrop-blur">
        <strong>Design lab</strong>
        <span className="text-white/60">Step 16 of 16: Motion language, decided: Weight (option 2). One specimen of the site&apos;s moving parts, three ways.</span>
      </header>
      <Specimens options={options} />
    </main>
  );
}
