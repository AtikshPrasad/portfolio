"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { featured, me } from "@/lib/content";

export const sections = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "build", label: "What I build" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;
type Id = (typeof sections)[number]["id"];
const ease = [0.23, 1, 0.32, 1] as const;

// Sections are found inside this page's own [data-home] root, so the three lab copies don't steer each other.
const rootOf = (el: Element | null) => el?.closest<HTMLElement>("[data-home]") ?? null;
const find = (root: HTMLElement | null, id: string) => root?.querySelector<HTMLElement>(`[data-section="${id}"]`) ?? null;

function go(from: Element | null, id: string) {
  find(rootOf(from), id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}

// Which section sits across the upper middle of the screen.
function useActive(ref: React.RefObject<HTMLElement | null>) {
  const [active, setActive] = useState<Id | null>(null);
  useEffect(() => {
    const root = rootOf(ref.current);
    if (!root) return;
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.section as Id);
    }, { rootMargin: "-35% 0px -60% 0px" });
    sections.forEach((s) => { const el = find(root, s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ref]);
  return active;
}

/* ---------- Option 1: an index in the pinned panel ---------- */
export function PanelNav() {
  const ref = useRef<HTMLElement>(null);
  const active = useActive(ref);
  return (
    <nav ref={ref} aria-label="Sections" className="mt-12 hidden lg:block">
      <ul className="space-y-1">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              onClick={(e) => { e.preventDefault(); go(ref.current, s.id); }}
              aria-current={active === s.id ? "true" : undefined}
              className={`group relative flex items-center gap-3 py-1 text-sm transition-colors duration-200 ${active === s.id ? "text-fg" : "text-muted hover:text-fg-2"}`}
            >
              <span className="w-5 font-mono text-[11px]">0{i + 1}</span>
              <span className="relative h-px w-6 overflow-hidden bg-line">
                {active === s.id && <motion.span layoutId="panel-mark" transition={{ duration: 0.3, ease }} className="absolute inset-0 bg-accent" />}
              </span>
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ---------- Option 2: a floating dock ---------- */
export function Dock() {
  const ref = useRef<HTMLDivElement>(null);
  const active = useActive(ref);
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const root = rootOf(ref.current);
    if (!root) return;
    // Show once the first screen has scrolled half away.
    const onScroll = () => setShown(root.getBoundingClientRect().top < -innerHeight * 0.4 || find(root, "work")!.getBoundingClientRect().top < innerHeight * 0.4);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div ref={ref} className="pointer-events-none sticky bottom-5 z-30 flex justify-center px-4">
      <AnimatePresence>
        {shown && (
          <motion.nav
            aria-label="Sections"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.22, ease }}
            className="pointer-events-auto flex items-center gap-1 rounded-full border border-line bg-surface/90 p-1.5 text-sm shadow-[0_8px_30px_rgb(0_0_0/0.18)] backdrop-blur"
          >
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={(e) => { e.preventDefault(); go(ref.current, s.id); }}
                aria-current={active === s.id ? "true" : undefined}
                className={`relative rounded-full px-3 py-1.5 transition-colors duration-200 ${s.id === "experience" || s.id === "build" ? "hidden sm:block" : ""} ${active === s.id ? "text-fg" : "text-muted hover:text-fg-2"}`}
              >
                {active === s.id && <motion.span layoutId="dock-pill" transition={{ duration: 0.3, ease }} className="absolute inset-0 -z-10 rounded-full bg-[var(--accent-soft)]" />}
                {s.label}
              </a>
            ))}
            <a href={`mailto:${me.email}?subject=${encodeURIComponent("Project enquiry")}`} className="ml-1 rounded-full bg-fg px-4 py-1.5 font-medium text-bg transition-opacity duration-200 hover:opacity-90">Email me</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Option 3: a command menu ---------- */
type Item = { label: string; hint: string; run: (from: Element | null) => void };
const items: Item[] = [
  ...sections.map((s) => ({ label: s.label, hint: "Section", run: (f: Element | null) => go(f, s.id) })),
  ...featured.map((p) => ({ label: p.name, hint: "Case study", run: () => { location.href = `/work/${p.slug}`; } })),
  { label: "Email me", hint: me.email, run: () => { location.href = `mailto:${me.email}?subject=${encodeURIComponent("Project enquiry")}`; } },
  { label: "Copy email", hint: "Clipboard", run: () => { navigator.clipboard?.writeText(me.email).catch(() => {}); } },
  { label: "Open CV", hint: "Page", run: () => { location.href = me.cv; } },
  { label: "Switch theme", hint: "Light or dark", run: (f) => rootOf(f)?.querySelector<HTMLButtonElement>('button[aria-label^="Switch to"]')?.click() },
];

export function CommandMenu() {
  const btn = useRef<HTMLButtonElement>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const list = items.filter((i) => (i.label + i.hint).toLowerCase().includes(q.toLowerCase()));

  const open = () => { setQ(""); setSel(0); dlg.current?.showModal(); };
  const close = () => dlg.current?.close();
  const pick = (i: Item) => { close(); i.run(btn.current); };

  useEffect(() => {
    // ⌘K / Ctrl+K opens the first menu on the page only (the lab has three).
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && document.querySelector("[data-cmd]") === btn.current) { e.preventDefault(); open(); }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, list.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    if (e.key === "Enter" && list[sel]) { e.preventDefault(); pick(list[sel]); }
  };

  return (
    <>
      <button ref={btn} data-cmd type="button" onClick={open} className="flex items-center gap-2 text-fg-2 transition-colors duration-200 hover:text-fg">
        Menu <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted sm:inline">⌘K</kbd>
      </button>
      <dialog
        ref={dlg}
        aria-label="Menu"
        onClick={(e) => e.target === dlg.current && close()}
        className="cmd m-0 mx-auto mt-[12vh] w-[min(560px,calc(100vw-2rem))] max-w-none rounded-2xl border border-line bg-surface p-0 text-fg shadow-[0_24px_80px_rgb(0_0_0/0.35)] backdrop:bg-black/40 max-sm:mb-0 max-sm:mt-auto max-sm:w-full max-sm:rounded-b-none"
      >
        <input
          autoFocus
          value={q}
          onChange={(e) => { setQ(e.target.value); setSel(0); }}
          onKeyDown={onKeyDown}
          placeholder="Jump to"
          aria-label="Jump to"
          className="w-full border-b border-line bg-transparent px-5 py-4 text-base outline-none focus-visible:outline-none placeholder:text-muted"
        />
        <ul role="listbox" aria-label="Results" className="max-h-[50vh] overflow-auto p-2">
          {list.map((i, k) => (
            <li key={i.label} role="option" aria-selected={k === sel}>
              <button type="button" onMouseMove={() => setSel(k)} onClick={() => pick(i)} className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors duration-100 ${k === sel ? "bg-[var(--accent-soft)] text-fg" : "text-fg-2"}`}>
                {i.label}<span className="font-mono text-[11px] text-muted">{i.hint}</span>
              </button>
            </li>
          ))}
          {!list.length && <li className="px-3 py-6 text-center text-sm text-muted">Nothing matches</li>}
        </ul>
      </dialog>
    </>
  );
}
