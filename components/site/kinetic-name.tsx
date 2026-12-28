"use client";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { me } from "@/lib/content";

// Each letter swells toward the pointer: weight, width and brightness (--k) follow distance.
export function KineticName({ as: Tag = "h2", className = "", rest = 300, base = 75 }: { as?: "h1" | "h2"; className?: string; rest?: number; base?: number }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const letters = [...el.querySelectorAll<HTMLSpanElement>("[data-l]")];
    let px = -1e4, py = -1e4, raf = 0, moved = false, visible = true, afterIntro = false;
    const t0 = performance.now();
    const SWEEP = 2400;
    const onMove = (e: PointerEvent) => {
      px = e.clientX; py = e.clientY; moved = true;
      if (!raf && visible) raf = requestAnimationFrame(tick);
    };
    const tick = (t: number) => {
      // The Step 5 intro owns the letters while it runs; after it, the load sweep is skipped.
      if (el.closest("[data-intro]")) { afterIntro = true; raf = requestAnimationFrame(tick); return; }
      // On load, one pass of light across the name shows the idea, then it rests until a pointer moves.
      let done = false;
      if (!moved && afterIntro) { done = true; px = -1e4; }
      else if (!moved) {
        const r = el.getBoundingClientRect(), p = (t - t0) / SWEEP;
        done = p >= 1;
        px = done ? -1e4 : r.left - 200 + (r.width + 400) * p; py = r.top + r.height / 2;
      }
      for (const l of letters) {
        const r = l.getBoundingClientRect();
        const k = Math.max(0, 1 - Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2)) / 420);
        l.style.fontVariationSettings = `"wght" ${rest + (800 - rest) * k}, "wdth" ${base + (100 - base) * k}`;
        l.style.setProperty("--k", k.toFixed(3));
      }
      raf = visible && !done ? requestAnimationFrame(tick) : 0;
    };
    // Stop the frame loop while the name is off screen.
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf && moved) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("pointermove", onMove); };
  }, [reduce, rest, base]);

  return (
    <Tag ref={ref} aria-label={me.name} className={`w-fit font-kinetic uppercase leading-[0.85] tracking-[-0.02em] ${className || "text-[clamp(4rem,14vw,14rem)]"}`}>
      {me.name.split(" ").map((w) => (
        <span key={w} className="block" aria-hidden>
          {[...w].map((c, i) => <span key={i} data-l className="inline-block" style={{ fontVariationSettings: `"wght" ${rest}, "wdth" ${base}` }}>{c}</span>)}
        </span>
      ))}
    </Tag>
  );
}
