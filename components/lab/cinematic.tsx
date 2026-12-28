"use client";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { featured, me } from "@/lib/content";

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" }));
    f();
    const id = setInterval(f, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{t || "--:--:--"} IST</span>;
}

export function Cinematic() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    let moved = false, raf = 0;
    const t0 = performance.now();
    const lit = el.querySelector<HTMLElement>(".spot")!;
    // The mask is drawn in the lit copy's own box, so positions are relative to it.
    const set = (x: number, y: number) => { const r = lit.getBoundingClientRect(); lit.style.setProperty("--x", `${x - r.left}px`); lit.style.setProperty("--y", `${y - r.top}px`); };
    const onMove = (e: PointerEvent) => { moved = true; set(e.clientX, e.clientY); };
    // Until the pointer arrives, the light drifts across the name on its own.
    const drift = (t: number) => {
      if (moved) return;
      const s = (t - t0) / 2200;
      const b = lit.getBoundingClientRect();
      set(b.left + b.width * (0.5 + 0.4 * Math.sin(s)), b.top + b.height * (0.5 + 0.2 * Math.cos(s * 1.3)));
      raf = requestAnimationFrame(drift);
    };
    raf = requestAnimationFrame(drift);
    el.addEventListener("pointermove", onMove);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointermove", onMove); };
  }, [reduce]);

  return (
    <div ref={ref} className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-[#070708] px-6 pb-10 pt-20 text-[#ece8df] sm:px-12">
      <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#8a8a8f]">
        <span>{me.role}</span>
        <Clock />
      </div>

      <div className="relative my-auto py-10 text-center">
        {/* Dim copy for reading, lit copy inside the pointer's light. */}
        <div className="relative">
        <h2 className="font-serif text-[clamp(3.5rem,12vw,12rem)] leading-none tracking-[-0.02em] text-[#1d1d21]">{me.name}</h2>
        <p aria-hidden className="spot pointer-events-none absolute inset-0 grid place-items-center font-serif text-[clamp(3.5rem,12vw,12rem)] leading-none tracking-[-0.02em] text-[#f5f1e8] [text-shadow:0_0_40px_rgba(212,25,60,.35)]">
          {me.name}
        </p>
        </div>
        <motion.p
          className="mt-6 text-[#8a8a8f]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: 0.6 }}
        >
          {me.school}. {me.status}.
        </motion.p>
      </div>

      <ul className="grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3">
        {featured.map((p, i) => (
          <motion.li
            key={p.name}
            className="group relative bg-[#0c0c0e] p-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.9 + i * 0.25 }}
          >
            {/* A lit screen: the card glows up from below like a monitor in a dark room. */}
            <span className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-[#d4193c] opacity-60 shadow-[0_0_24px_4px_rgba(212,25,60,.45)] transition-opacity duration-500 group-hover:opacity-100" />
            <span className="font-mono text-[11px] text-[#8a8a8f]">0{i + 1} / {p.stack}</span>
            <p className="mt-2 font-serif text-3xl">{p.name}</p>
            <p className="mt-2 text-sm text-[#8a8a8f]">{p.line}</p>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
