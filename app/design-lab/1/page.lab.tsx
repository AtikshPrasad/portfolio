import type { Metadata } from "next";
import { Bodoni_Moda, Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import { Cinematic } from "@/components/lab/cinematic";
import { Editorial } from "@/components/lab/editorial";
import { Kinetic } from "@/components/lab/kinetic";
import { Mix } from "@/components/lab/mix";

// Step 1 was explored in these fonts; the lab keeps them so the record stays true.
const bodoni = Bodoni_Moda({ subsets: ["latin"], axes: ["opsz"], style: ["normal", "italic"], variable: "--font-bodoni" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["wdth", "opsz"], variable: "--font-display" });
const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const jbm = JetBrains_Mono({ subsets: ["latin"], variable: "--font-code" });

export const metadata: Metadata = { title: "Design lab", robots: { index: false } };

const options = [
  { id: "mix", n: 4, title: "Your mix: font of 2, mood of 3", note: "Lighter charcoal, a soft light that follows the cursor, a name that swells toward it, project screens that tilt and can be pulled.", C: Mix },
  { id: "editorial", n: 1, title: "Editorial and bold", note: "Paper, ink and one crimson mark. Huge serif, lines rising out of masks. Calm and confident.", C: Editorial },
  { id: "kinetic", n: 2, title: "Playful and kinetic", note: "Letters swell toward your cursor, project cards you can drag and throw. Loud and hands-on.", C: Kinetic },
  { id: "cinematic", n: 3, title: "Dark and cinematic", note: "A dark room where your name is lit only where the light falls. Slow fades, a live clock.", C: Cinematic },
];

export default function DesignLab() {
  return (
    <main className={`${bodoni.variable} ${bricolage.variable} ${inter.variable} ${jbm.variable} font-sans`}>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center gap-4 bg-[#111]/85 px-4 py-2 text-xs text-white backdrop-blur">
        <strong>Design lab</strong>
        <span className="text-white/60">Step 1 of 16: Personality (decided: option 4)</span>
        <nav className="ml-auto hidden gap-3 sm:flex">
          {options.map((o) => <a key={o.id} href={`#${o.id}`} className="underline-offset-4 hover:underline">{o.n}. {o.title}</a>)}
        </nav>
      </header>
      {options.map(({ id, n, title, note, C }) => (
        <section key={id} id={id} aria-label={`Option ${n}: ${title}`} className="scroll-mt-8 bg-[#111] pt-8">
          <div className="flex flex-wrap items-baseline gap-x-3 bg-[#111] px-4 pb-3 text-sm text-white">
            <strong>Option {n}: {title}</strong>
            <span className="text-white/65">{note}</span>
          </div>
          <C />
        </section>
      ))}
    </main>
  );
}
