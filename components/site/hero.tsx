"use client";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { featured, me } from "@/lib/content";
import { KineticName } from "./kinetic-name";
import { ThemeSwitch, type SwitchStyle } from "./theme-switch";

const ease = [0.23, 1, 0.32, 1] as const;

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" }));
    f();
    const id = setInterval(f, 1000);
    return () => clearInterval(id);
  }, []);
  // Fixed width so the row never shifts when the time arrives.
  return <span className="inline-block w-[8ch] tabular-nums">{t || "--:--:--"}</span>;
}

// Mouse-only gestures: touch screens keep plain scrolling.
function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => setFine(matchMedia("(pointer: fine)").matches), []);
  return fine;
}

function Screen({ p, i }: { p: (typeof featured)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const live = fine && !reduce;
  const tilt = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || !live) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
  };
  const reset = () => { ref.current?.style.setProperty("--rx", "0deg"); ref.current?.style.setProperty("--ry", "0deg"); };

  return (
    <motion.li
      drag={live}
      dragSnapToOrigin
      dragElastic={0.35}
      dragTransition={{ bounceStiffness: 300, bounceDamping: 22 }}
      whileDrag={{ scale: 1.03, zIndex: 10 }}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease, delay: 0.35 + i * 0.08 }}
      className={`[perspective:900px] ${live ? "cursor-grab active:cursor-grabbing" : ""}`}
    >
      <div
        ref={ref}
        onPointerMove={tilt}
        onPointerLeave={reset}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-transform duration-300 ease-out [transform:rotateX(var(--rx,0))_rotateY(var(--ry,0))]"
      >
        <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(240px_at_var(--gx,50%)_var(--gy,50%),var(--glare),transparent_70%)]" />
        <div className="flex items-start justify-between gap-4 font-mono text-[11px] text-muted">
          <span className="text-accent">0{i + 1}</span>
          <span className="text-right">{p.stack}</span>
        </div>
        <h3 className="mt-10 font-kinetic text-3xl font-semibold tracking-[-0.01em] text-fg">{p.name}</h3>
        <p className="mt-2 text-sm text-muted">{p.line}</p>
        {/* Case studies arrive in Step 12; the link target is a placeholder until then. */}
        <a href={`#${p.name.toLowerCase().replaceAll(" ", "-")}`} draggable={false} className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm text-fg after:absolute after:inset-0 after:content-['']">
          Case study <span aria-hidden className="transition-transform duration-200 ease-out group-hover:translate-x-1">→</span>
        </a>
        <span className="pointer-events-none absolute inset-x-6 bottom-0 h-0.5 rounded-full bg-accent opacity-80 shadow-[0_0_22px_3px_var(--accent-ring)] transition-opacity duration-300 group-hover:opacity-100" />
      </div>
    </motion.li>
  );
}

export function Hero({ themeSwitch = false, switchStyle }: { themeSwitch?: boolean; switchStyle?: SwitchStyle }) {
  const ref = useRef<HTMLElement>(null);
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
    <section
      ref={ref}
      aria-label="Introduction"
      className="relative flex min-h-[100dvh] flex-col overflow-hidden px-6 pb-12 pt-8 sm:px-12 [background-image:radial-gradient(700px_circle_at_var(--x,70%)_var(--y,30%),var(--glow),transparent_60%)]"
    >
      <div className="grid grid-cols-2 items-center gap-y-3 text-sm lg:grid-cols-3">
        <span className="justify-self-start text-fg-2">{me.role}</span>
        <span className="hidden justify-self-center font-mono text-xs text-muted lg:block">{me.school} · <Clock /> IST</span>
        <span className="flex items-center gap-4 justify-self-end text-fg-2">
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-ok" />
            Available
          </span>
          {themeSwitch && <ThemeSwitch style={switchStyle} />}
        </span>
      </div>

      {/* Centred between the top row and the cards, so the first screen has no empty band. */}
      <div className="my-auto grid items-end gap-8 py-12 lg:grid-cols-[auto_1fr]">
        <div className="site-name"><KineticName as="h1" className="text-[clamp(4rem,13vw,13rem)]" /></div>
        <motion.div
          className="max-w-sm lg:justify-self-end lg:pb-4"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.2 }}
        >
          <p className="text-lg leading-relaxed text-fg-2">
            I build apps end to end, from the database to the screen, with React Native, Node.js and PostgreSQL. Open to internships and freelance work.
          </p>
          <div className="mt-6 flex items-center gap-5">
            <a href="#work" className="rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-opacity duration-200 hover:opacity-90">View work</a>
            <a href={`mailto:${me.email}`} className="text-sm text-fg-2 underline decoration-[var(--line-strong)] underline-offset-4 transition-colors duration-200 hover:decoration-current">Email me</a>
          </div>
        </motion.div>
      </div>

      <h2 className="sr-only">Selected work</h2>
      <ul id="work" className="grid gap-4 md:grid-cols-3">
        {featured.map((p, i) => <Screen key={p.name} p={p} i={i} />)}
      </ul>
    </section>
  );
}
