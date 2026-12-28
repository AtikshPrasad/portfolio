"use client";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Home } from "@/components/site/home";
import { NameIntro } from "@/components/site/name-intro";
import { featured, me } from "@/lib/content";

export type IntroKind = "rise" | "boot" | "land";
const EASE = "cubic-bezier(0.23, 1, 0.32, 1)";

// One lab option: the real home page plus its intro, scoped to this box so the three can sit on one page.
export function IntroDemo({ kind }: { kind: IntroKind }) {
  const [run, setRun] = useState(0);
  return (
    <div className="relative">
      <button type="button" onClick={() => setRun((r) => r + 1)} className="absolute right-4 top-[-2.25rem] z-40 rounded-full border border-white/25 px-3 py-1 text-xs text-white hover:bg-white/10">Replay</button>
      {kind === "land" ? <NameIntro key={run} demo><Home /></NameIntro> : <Intro key={run} kind={kind} />}
    </div>
  );
}

function Intro({ kind }: { kind: IntroKind }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [overlay, setOverlay] = useState(kind !== "rise");
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current!;
    if (reduce) { setOverlay(false); return; }
    root.querySelectorAll<HTMLElement>("h1 [data-l]").forEach((l, i) => l.style.setProperty("--i", String(i)));
    const timers: number[] = [];
    const later = (ms: number, f: () => void) => timers.push(window.setTimeout(f, ms));

    if (kind === "boot") {
      // Lines are timed in CSS; the panel lifts away at 1.25 s.
      later(1250, () => panel.current?.animate([{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }], { duration: 600, easing: EASE, fill: "forwards" }).finished.then(() => setOverlay(false)));
    }
    return () => timers.forEach(clearTimeout);
  }, [kind, reduce]);

  const skip = () => setOverlay(false);
  return (
    <div ref={ref} className={`relative ${!reduce ? `intro-${kind}` : ""}`}>
      <Home />
      {overlay && kind === "boot" && (
        <div ref={panel} onClick={skip} className="absolute inset-x-0 top-0 z-30 flex h-[100dvh] items-center bg-bg p-6 font-mono text-sm text-fg-2 sm:p-12">
          <div className="space-y-1.5">
            <p className="boot-line" style={{ "--d": "0ms" } as React.CSSProperties}><span className="text-muted">$</span> open {me.name.toLowerCase().replace(" ", "-")}.dev</p>
            {featured.map((f, i) => (
              <p key={f.slug} className="boot-line" style={{ "--d": `${250 + i * 180}ms` } as React.CSSProperties}><span className="text-ok">✓</span> {f.name} <span className="text-muted">· {f.kind.split(" · ")[0]}</span></p>
            ))}
            <p className="boot-line text-fg" style={{ "--d": "900ms" } as React.CSSProperties}>Ready. Say hello: {me.email}</p>
          </div>
        </div>
      )}
    </div>
  );
}
