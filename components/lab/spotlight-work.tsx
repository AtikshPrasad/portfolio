"use client";
import { useReducedMotion } from "motion/react";
import { useRef } from "react";
import { featured } from "@/lib/content";

// Option 1's cards with a shared cursor light: the border lights up where the cursor is, even across the gap
// into the next card, and each card's title leans a few pixels toward the cursor.
export function SpotlightWork() {
  const ref = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const [lead, ...rest] = featured;

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    for (const c of ref.current!.querySelectorAll<HTMLElement>(".spot-card")) {
      const r = c.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      c.style.setProperty("--mx", `${x}px`);
      c.style.setProperty("--my", `${y}px`);
      const inside = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
      c.style.setProperty("--dx", reduce || !inside ? "0" : ((x / r.width - 0.5) * 2).toFixed(3));
      c.style.setProperty("--dy", reduce || !inside ? "0" : ((y / r.height - 0.5) * 2).toFixed(3));
    }
    ref.current!.style.setProperty("--on", "1");
  };
  const leave = () => {
    ref.current!.style.setProperty("--on", "0");
    for (const c of ref.current!.querySelectorAll<HTMLElement>(".spot-card")) { c.style.setProperty("--dx", "0"); c.style.setProperty("--dy", "0"); }
  };

  const lean = "transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] [transform:translate(calc(var(--dx,0)*6px),calc(var(--dy,0)*4px))]";
  return (
    <ul ref={ref} onPointerMove={move} onPointerLeave={leave} className="mt-8 grid gap-4 md:grid-cols-2">
      <li className="spot-card group rounded-2xl border border-line bg-surface md:col-span-2">
        <a href={`/work/${lead.slug}`} className="block p-8">
          <p className="font-mono text-xs text-accent">{lead.kind}</p>
          <h3 className={`mt-6 font-kinetic text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-none tracking-[-0.02em] ${lean}`}>{lead.name}</h3>
          <p className="mt-4 max-w-xl text-fg-2">{lead.line}. {lead.result}</p>
          <p className="mt-8 flex flex-wrap gap-5 text-sm">
            <span className="text-fg">Case study <span aria-hidden className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1">→</span></span>
            <span className="text-muted">App Store · Google Play [links]</span>
          </p>
        </a>
      </li>
      {rest.map((p) => (
        <li key={p.slug} className="spot-card group rounded-2xl border border-line bg-surface">
          <a href={`/work/${p.slug}`} className="block p-6">
            <p className="font-mono text-xs text-muted">{p.kind} · {p.stack}</p>
            <h3 className={`mt-6 font-kinetic text-3xl font-semibold ${lean}`}>{p.name}</h3>
            <p className="mt-2 text-sm text-muted">{p.line}</p>
            <p className="mt-6 text-sm text-fg">Case study <span aria-hidden className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1">→</span></p>
          </a>
        </li>
      ))}
    </ul>
  );
}
