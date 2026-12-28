"use client";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { featured, me } from "@/lib/content";
import { Name } from "./kinetic";

const ease = [0.23, 1, 0.32, 1] as const;

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    f();
    const id = setInterval(f, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{t || "--:--:--"} IST</span>;
}

// A project screen: tilts toward the pointer, can be pulled and springs back to its place.
function Card({ p, i }: { p: (typeof featured)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || reduce || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
  };
  const reset = () => { ref.current?.style.setProperty("--rx", "0deg"); ref.current?.style.setProperty("--ry", "0deg"); };

  return (
    <motion.div
      drag={!reduce}
      dragSnapToOrigin
      dragElastic={0.35}
      dragTransition={{ bounceStiffness: 300, bounceDamping: 22 }}
      whileDrag={{ scale: 1.03, zIndex: 10 }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease, delay: 0.35 + i * 0.08 }}
      className="relative cursor-grab touch-pan-y active:cursor-grabbing [perspective:900px]"
    >
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={reset}
        className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-[#202127] p-6 transition-transform duration-300 ease-out [transform:rotateX(var(--rx,0))_rotateY(var(--ry,0))]"
      >
        {/* Glare that follows the pointer across the screen. */}
        <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(240px_at_var(--gx,50%)_var(--gy,50%),rgba(255,255,255,.08),transparent_70%)]" />
        <div className="flex items-center justify-between font-mono text-[11px] text-[#9a9aa2]">
          <span>0{i + 1}</span>
          <span>{p.stack}</span>
        </div>
        <p className="mt-10 font-kinetic text-3xl font-semibold tracking-[-0.01em] text-[#f1ede4]">{p.name}</p>
        <p className="mt-2 text-sm text-[#a9a9b1]">{p.line}</p>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm text-[#f1ede4]">
          Case study <span className="transition-transform duration-200 ease-out group-hover:translate-x-1">→</span>
        </span>
        {/* The screen's light: a crimson line glowing up from the bottom edge. */}
        <span className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-[#e11d3a] opacity-50 shadow-[0_0_22px_3px_rgba(225,29,58,.4)] transition-opacity duration-300 group-hover:opacity-100" />
      </div>
    </motion.div>
  );
}

export function Mix() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - r.left}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, [reduce]);

  return (
    <div
      ref={ref}
      className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-[#17181c] px-6 pb-12 pt-16 text-[#ece8df] sm:px-12 [background-image:radial-gradient(700px_circle_at_var(--x,70%)_var(--y,30%),rgba(255,255,255,.055),transparent_60%),radial-gradient(900px_circle_at_85%_-10%,rgba(225,29,58,.10),transparent_60%)]"
    >
      <div className="grid grid-cols-2 items-center gap-y-3 text-sm md:grid-cols-3">
        <span className="justify-self-start rounded-full border border-white/15 px-3 py-1 text-[#cfcac0]">{me.role}</span>
        <span className="hidden justify-self-center font-mono text-xs text-[#9a9aa2] md:block">{me.school} · <Clock /></span>
        <span className="flex items-center gap-2 justify-self-end text-[#cfcac0]">
          <span className="size-2 rounded-full bg-[#3ddc84] shadow-[0_0_10px_rgba(61,220,132,.7)]" />
          Available
        </span>
      </div>

      <div className="mt-12 grid items-end gap-8 lg:grid-cols-[auto_1fr]">
        <div className="lit-letters"><Name className="text-[clamp(4rem,13vw,13rem)]" /></div>
        <motion.div
          className="max-w-sm lg:justify-self-end lg:pb-4"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease, delay: 0.2 }}
        >
          <p className="text-lg leading-relaxed text-[#cfcac0]">
            Full-stack and mobile developer. I build apps end to end with React Native, Node.js and PostgreSQL, and I am open to internships and freelance work.
          </p>
          <div className="mt-6 flex items-center gap-5">
            <a href="#work" className="rounded-full bg-[#f1ede4] px-5 py-2.5 text-sm font-medium text-[#17181c] transition-colors duration-200 hover:bg-white">View work</a>
            <a href={`mailto:${me.email}`} className="text-sm text-[#cfcac0] underline decoration-white/30 underline-offset-4 transition-colors duration-200 hover:decoration-white">Email me</a>
          </div>
        </motion.div>
      </div>

      <div id="work" className="mt-auto grid gap-4 pt-14 md:grid-cols-3">
        {featured.map((p, i) => <Card key={p.name} p={p} i={i} />)}
      </div>
    </div>
  );
}
