"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { me } from "@/lib/content";
import { TitleMorph } from "./title-morph";

const ease = [0.23, 1, 0.32, 1] as const;

// A soft light that follows the cursor across the pinned panel (mouse only). Hooks onto its parent element.
export function PanelLight() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host || !matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      ref.current!.style.setProperty("--x", `${e.clientX - r.left}px`);
      ref.current!.style.setProperty("--y", `${e.clientY - r.top}px`);
      ref.current!.style.opacity = "1";
    };
    const leave = () => { ref.current!.style.opacity = "0"; };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => { host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave); };
  }, []);
  return <span ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 [background:radial-gradient(600px_circle_at_var(--x)_var(--y),var(--glow),transparent_60%)]" />;
}

/* ---------- Option 1: proof under the offer ---------- */
export function ProofList() {
  const items = [
    { href: "/work/bvconnect", text: "BVConnect", key: "live", note: " on the App Store and Google Play" },
    { href: null, text: "Agro Trace farm ERP", key: "in production", note: " with farm staff" },
    { href: "/work/global-trade-exchange", text: "Global Trade Exchange", key: "", note: "B2B marketplace, web" },
  ];
  return (
    <ul data-reveal className="mt-10 space-y-2 border-t border-line pt-5 text-sm">
      {items.map((i) => (
        <li key={i.text} className="flex items-baseline gap-3">
          <span aria-hidden className="relative top-[-1px] size-1.5 shrink-0 rounded-full bg-ok" />
          <span>
            {i.href ? <Link href={i.href} data-vtn data-claim="hero" className="tap border-b border-[var(--line-strong)] text-fg transition-colors hover:border-current"><TitleMorph name={`t-${i.href.split("/").pop()}`} from="hero" text={i.text} /></Link> : <span className="text-fg">{i.text}</span>}
            <span className="text-muted">, {i.key && <span className="text-accent">{i.key}</span>}{i.note}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Option 2: the offer rolls through what you build ---------- */
const lines = [
  { what: "websites for small businesses.", proof: "Proof: this site, measured live further down" },
  { what: "apps for startups.", proof: "Proof: BVConnect, live on both stores" },
  { what: "the backend behind them.", proof: "Proof: Agro Trace's farm ERP, in production" },
];

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" }));
    f();
    const id = setInterval(f, 15000);
    return () => clearInterval(id);
  }, []);
  return <span className="inline-block w-[5ch] tabular-nums">{t || "--:--"}</span>;
}

export function RollingOffer() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => setI((n) => (n + 1) % lines.length), 2800);
    return () => clearInterval(id);
  }, [reduce, paused]);
  const l = lines[i];
  return (
    <div data-reveal className="mt-6" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <p className="sr-only">{me.offer}</p>
      <p aria-hidden className="text-xl leading-snug text-fg">
        I build
        <span className="relative block h-[1.4em] overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={l.what} initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }} transition={{ duration: 0.45, ease }} className="absolute inset-x-0 block text-accent">
              {l.what}
            </motion.span>
          </AnimatePresence>
        </span>
      </p>
      <p aria-hidden className="mt-2 h-4 font-mono text-xs text-muted">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={l.proof} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="block">{l.proof}</motion.span>
        </AnimatePresence>
      </p>
      <p className="mt-6 flex items-center gap-2 font-mono text-xs text-muted">
        <span className="size-1.5 rounded-full bg-ok" />Available · <Clock /> in India (IST)
      </p>
    </div>
  );
}

/* ---------- Option 3: a statement whose words filter the work ---------- */
function Word({ k, children }: { k: "web" | "app"; children: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const set = (on: boolean) => {
    const home = ref.current?.closest<HTMLElement>("[data-home]");
    if (!home) return;
    if (on) home.dataset.filter = k; else if (home.dataset.filter === k) delete home.dataset.filter;
  };
  return (
    <span
      ref={ref}
      tabIndex={0}
      onPointerEnter={(e) => e.pointerType === "mouse" && set(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && set(false)}
      onClick={() => set(ref.current?.closest<HTMLElement>("[data-home]")?.dataset.filter !== k)}
      onFocus={() => set(true)}
      onBlur={() => set(false)}
      className="hero-word cursor-pointer rounded-sm outline-offset-4"
    >
      {children}
    </span>
  );
}

export function Statement() {
  return (
    <div data-reveal className="mt-6">
      <p className="max-w-lg font-kinetic text-[clamp(1.6rem,2.4vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.01em] text-fg-2">
        I build <Word k="web">websites</Word> for small businesses and launch <Word k="app">apps</Word> for startups.
      </p>
      <p className="mt-3 hidden font-mono text-xs text-muted lg:block">Point at websites or apps to see that work.</p>
    </div>
  );
}
