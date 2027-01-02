"use client";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { me } from "@/lib/content";
import { sections } from "./nav";

const ease = [0.23, 1, 0.32, 1] as const;
const LINE = 0.35; // the reading line, as a share of the screen height
const rootOf = (el: Element | null) => el?.closest<HTMLElement>("[data-home]") ?? null;
const find = (root: HTMLElement | null, id: string) => root?.querySelector<HTMLElement>(`[data-section="${id}"], [data-nav="${id}"]`) ?? null;
const go = (from: Element | null, id: string) =>
  find(rootOf(from), id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });

// Continuous position through the sections: 0 at the top of Work, 1 at Experience, … 5 at Contact.
export function useProgress(ref: React.RefObject<HTMLElement | null>) {
  const p = useMotionValue(0);
  const [active, setActive] = useState(-1);
  useEffect(() => {
    const root = rootOf(ref.current);
    if (!root) return;
    const els = sections.map((s) => find(root, s.id)!);
    let raf = 0;
    const read = () => {
      raf = 0;
      const line = innerHeight * LINE;
      const tops = els.map((e) => e.getBoundingClientRect().top);
      const last = els.length - 1;
      let v = 0;
      if (tops[0] > line) v = 0;
      else {
        let i = 0;
        while (i < last && tops[i + 1] <= line) i++;
        const span = i < last ? tops[i + 1] - tops[i] : els[last].getBoundingClientRect().height;
        v = Math.min(last, i + (line - tops[i]) / span);
      }
      // The page can end before the last section reaches the line; at the very bottom, count it as reached.
      if (root.getBoundingClientRect().bottom <= innerHeight + 2) v = last;
      p.set(v);
      setActive(tops[0] > line + 1 ? -1 : Math.min(last, Math.floor(v + 0.001)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, [ref, p]);
  return { p, active };
}

/* ---------- Option 4: progress rail ---------- */
export function Rail() {
  const ref = useRef<HTMLDivElement>(null);
  const { p, active } = useProgress(ref);
  const n = sections.length - 1;
  const fill = useTransform(p, (v) => v / n);
  const [open, setOpen] = useState(false);
  return (
    <div ref={ref} className="sticky top-0 z-20 h-0">
      {/* Phones: a thin progress line along the top instead. */}
      <motion.div aria-hidden style={{ scaleX: fill }} className="h-0.5 origin-left bg-accent lg:hidden" />
      <nav
        aria-label="Sections"
        onPointerEnter={() => setOpen(true)}
        onPointerLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
        className="absolute right-6 top-[32vh] hidden py-2 pl-6 lg:block"
      >
        <div className="relative h-48 w-px bg-line">
          <motion.div style={{ scaleY: fill }} className="absolute inset-0 origin-top bg-accent" />
        </div>
        <ul className="absolute inset-y-2 right-0">
          {sections.map((s, i) => {
            const on = active === i;
            return (
              <li key={s.id} className="absolute right-0 -translate-y-1/2" style={{ top: `${(i / n) * 100}%` }}>
                <a href={`#${s.id}`} onClick={(e) => { e.preventDefault(); go(ref.current, s.id); }} aria-current={on ? "true" : undefined} className="group flex items-center gap-3">
                  <span className={`whitespace-nowrap text-right text-xs transition-[opacity,transform,color] duration-200 ease-out ${on ? "text-fg" : "text-muted group-hover:text-fg-2"} ${open || on ? "translate-x-0 opacity-100" : "translate-x-1 opacity-0"}`}>{s.label}</span>
                  <span className={`-mr-[3.5px] size-2 rounded-full border transition-colors duration-200 ${active >= i ? "border-accent bg-accent" : "border-[var(--line-strong)] bg-bg"}`} />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

/* ---------- Option 5: island ---------- */
export function Island() {
  const ref = useRef<HTMLDivElement>(null);
  const { p, active } = useProgress(ref);
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const ring = useTransform(p, (v) => 1 - v / (sections.length - 1));
  const label = active < 0 ? "Start" : sections[active].label;

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => { if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false); };
    addEventListener("pointerdown", close); addEventListener("keydown", close);
    return () => { removeEventListener("pointerdown", close); removeEventListener("keydown", close); };
  }, [open]);

  return (
    <div ref={ref} className="pointer-events-none sticky top-5 z-30 flex h-0 justify-center">
      {/* The pill clips its own edges, so its 44 px touch area (see .tap) sits behind it. */}
      {!open && <span aria-hidden onClick={() => setOpen(true)} className="pointer-events-auto absolute -top-1 left-1/2 hidden h-[46px] w-44 -translate-x-1/2 any-pointer-coarse:block" />}
      <motion.nav
        layout={!reduce}
        aria-label="Sections"
        transition={{ duration: 0.35, ease }}
        style={{ borderRadius: 22 }}
        className="pointer-events-auto h-fit overflow-hidden border border-line bg-surface/95 text-sm shadow-[0_8px_30px_rgb(0_0_0/0.18)] backdrop-blur"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {!open ? (
            <motion.button
              key="closed"
              layout={!reduce}
              type="button"
              aria-expanded={false}
              onClick={() => setOpen(true)}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}
              className="flex items-center gap-3 py-2 pl-2.5 pr-4"
            >
              <svg viewBox="0 0 20 20" className="size-5 -rotate-90" aria-hidden>
                <circle cx="10" cy="10" r="8" fill="none" stroke="var(--line-strong)" strokeWidth="2" />
                <motion.circle cx="10" cy="10" r="8" fill="none" stroke="var(--accent)" strokeWidth="2" pathLength={1} strokeDasharray="1 1" style={{ strokeDashoffset: ring }} />
              </svg>
              <span className="relative block h-5 w-24 overflow-hidden text-left">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={label}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, fontVariationSettings: '"wght" 250', letterSpacing: "0.08em" }}
                    animate={{ opacity: 1, fontVariationSettings: '"wght" 400', letterSpacing: "0em" }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, fontVariationSettings: '"wght" 250', letterSpacing: "-0.04em" }}
                    transition={{ duration: 0.32, ease: [0.65, 0, 0.35, 1] }}
                    className="block text-fg"
                  >
                    {label}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span aria-hidden className="text-muted">↓</span>
            </motion.button>
          ) : (
            <motion.div key="open" layout={!reduce} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, delay: 0.08 }} className="w-72 p-2">
              <ul>
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} onClick={(e) => { e.preventDefault(); setOpen(false); go(ref.current, s.id); }} className={`flex items-center justify-between rounded-xl px-3 py-3 transition-colors duration-150 hover:bg-[var(--accent-soft)] ${active === i ? "text-fg" : "text-fg-2"}`}>
                      {s.label}<span className="font-mono text-[11px] text-muted">0{i + 1}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-1 flex items-center gap-2 border-t border-line px-1 pt-2">
                <a href={`mailto:${me.email}?subject=${encodeURIComponent("Project enquiry")}`} className="tap flex-1 rounded-full bg-fg px-4 py-2 text-center font-medium text-bg transition-opacity duration-200 hover:opacity-90">Email me</a>
                <Link href={me.cv} className="tap rounded-full px-4 py-2 text-fg-2 hover:text-fg">CV</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}

/* ---------- Option 6: tabs with a scroll-linked underline ---------- */
export function Tabs() {
  const ref = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLAnchorElement | null)[]>([]);
  const bar = useRef<HTMLSpanElement>(null);
  const { p, active } = useProgress(ref);
  const [hover, setHover] = useState<number | null>(null);

  // The underline sits between two tabs in proportion to the scroll, or on the hovered tab.
  const place = (v: number, animate: boolean) => {
    const el = bar.current, ts = tabs.current;
    if (!el || !ts[0]) return;
    const i = Math.floor(v), f = v - i, a = ts[i]!, b = ts[Math.min(i + 1, ts.length - 1)]!;
    const x = a.offsetLeft + (b.offsetLeft - a.offsetLeft) * f;
    const w = a.offsetWidth + (b.offsetWidth - a.offsetWidth) * f;
    el.style.transition = animate ? "transform 250ms cubic-bezier(0.23, 1, 0.32, 1)" : "none";
    el.style.transform = `translateX(${x}px) scaleX(${w / 100})`;
  };
  useMotionValueEvent(p as MotionValue<number>, "change", (v) => hover === null && place(v, false));
  useEffect(() => { place(hover ?? p.get(), true); }, [hover, p]);

  return (
    <div ref={ref} className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur">
      <nav aria-label="Sections" onPointerLeave={() => setHover(null)} className="relative flex gap-1 overflow-x-auto px-6 sm:px-12">
        {sections.map((s, i) => (
          <a
            key={s.id}
            ref={(el) => { tabs.current[i] = el; }}
            href={`#${s.id}`}
            onClick={(e) => { e.preventDefault(); go(ref.current, s.id); }}
            onPointerEnter={() => setHover(i)}
            aria-current={active === i ? "true" : undefined}
            className={`shrink-0 whitespace-nowrap px-3 py-4 text-sm transition-colors duration-200 ${active === i || hover === i ? "text-fg" : "text-muted"}`}
          >
            {s.label}
          </a>
        ))}
        <a href={`mailto:${me.email}?subject=${encodeURIComponent("Project enquiry")}`} className="ml-auto hidden shrink-0 self-center rounded-full bg-fg px-4 py-1.5 text-sm font-medium text-bg transition-opacity duration-200 hover:opacity-90 sm:block lg:hidden">Email me</a>
        <span ref={bar} aria-hidden className="absolute bottom-0 left-0 h-0.5 w-[100px] origin-left bg-accent" />
      </nav>
    </div>
  );
}
