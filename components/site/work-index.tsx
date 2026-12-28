"use client";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { TitleMorph } from "./title-morph";
import Link from "next/link";
import { featured } from "@/lib/content";

const ease = [0.23, 1, 0.32, 1] as const;
const CARD = 320;

// Numbered work list. With a mouse: the hovered project widens, the rest dim, and a preview card trails the cursor.
export function WorkIndex() {
  const [active, setActive] = useState<number | null>(null);
  const [fine, setFine] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLOListElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 500, damping: 40 }), sy = useSpring(y, { stiffness: 500, damping: 40 });
  useEffect(() => setFine(matchMedia("(hover: hover) and (pointer: fine)").matches), []);
  const follow = fine && !reduce;

  const move = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    x.set(Math.min(e.clientX - r.left + 24, r.width - CARD));
    y.set(e.clientY - r.top + 24);
  };
  const p = active === null ? null : featured[active];

  return (
    <ol ref={ref} onPointerMove={follow ? move : undefined} onPointerLeave={() => setActive(null)} className="relative mt-6 border-t border-line">
      {featured.map((f, i) => {
        const on = active === i, dim = active !== null && !on;
        return (
          <li key={f.slug} data-kind={f.kind.startsWith("Web") ? "web" : "app"} className="border-b border-line transition-opacity duration-200 ease-out" style={dim ? { opacity: 0.35 } : undefined}>
            <Link
              href={`/work/${f.slug}`}
              onClick={(e) => { e.currentTarget.dataset.leaving = ""; }}
              onPointerEnter={() => fine && setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              data-claim="list"
              className="grid grid-cols-[2.5rem_1fr] gap-x-4 py-8"
            >
              <span className={`pt-2 font-mono text-xs transition-colors duration-200 ${on ? "text-fg" : "text-accent"}`}>0{i + 1}</span>
              <span>
                <span className="flex items-baseline gap-3">
                  <span
                    data-vtn
                    data-settle
                    className="font-kinetic text-[clamp(2rem,4vw,3.5rem)] leading-none tracking-[-0.02em] [transition:font-variation-settings_300ms_cubic-bezier(0.23,1,0.32,1)]"
                    style={{ fontVariationSettings: on && !reduce ? '"wdth" 112, "wght" 720' : '"wdth" 100, "wght" 600' } as React.CSSProperties}
                  >
                    <TitleMorph name={`t-${f.slug}`} from="list" text={f.name} />
                  </span>
                  <span aria-hidden className={`text-accent transition-[opacity,transform] duration-200 ease-out ${on ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`}>→</span>
                </span>
                <span className="mt-3 block text-fg-2">{f.line}</span>
                <span className="mt-2 block font-mono text-xs text-muted">{f.kind} · {f.stack}</span>
              </span>
            </Link>
          </li>
        );
      })}

      {follow && (
        <motion.div aria-hidden className="pointer-events-none absolute left-0 top-0 z-10" style={{ x: sx, y: sy, width: CARD }}>
          <AnimatePresence mode="popLayout">
            {p && (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.18, ease }}
                className="origin-top-left rounded-xl border border-line bg-surface p-5 shadow-[0_12px_40px_rgb(0_0_0/0.25)]"
              >
                <p className="font-mono text-[11px] text-accent">{p.kind}</p>
                <p className="mt-3 text-sm leading-relaxed text-fg-2">{p.result}</p>
                <p className="mt-4 text-sm text-fg">Case study →</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </ol>
  );
}
