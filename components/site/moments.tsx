"use client";
import { motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";

export type MomentKind = "journey" | "stack" | "measure" | "journey-measure";
const ease = [0.23, 1, 0.32, 1] as const;

/* ---------- Option 1: the journey draws itself as you scroll ---------- */
const stops = [
  { when: "2024", what: "Started B.Tech in Computer Science", where: "VIT Bhopal" },
  { when: "Aug 2024", what: "Partnerships intern", where: "Collab Junction, with ASUS and Deloitte" },
  { when: "Dec 2025", what: "Main developer of a farm ERP", where: "Agro Trace, now in production" },
  { when: "Now", what: "BVConnect live on both stores", where: "Open to freelance projects and internships", now: true },
  { when: "2028", what: "Graduating", where: "VIT Bhopal" },
];
// The path weaves left and right; stops sit on it at even heights. Built in real pixels (measured), so the
// line's drawn length and the stops' positions agree; a stretched viewBox would skew both.
const wave = (t: number) => 0.5 + 0.34 * Math.sin(t * Math.PI * 2.2);
const at = (i: number) => 0.1 + (i / (stops.length - 1)) * 0.8;

function geometry(w: number, h: number) {
  const pts = Array.from({ length: 121 }, (_, i) => [wave(i / 120) * w, (i / 120) * h] as const);
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = cum[cum.length - 1] || 1;
  return { d: pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" "), frac: stops.map((_, k) => cum[Math.round(at(k) * 120)] / total) };
}

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const col = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [g, setG] = useState<{ w: number; h: number; d: string; frac: number[] } | null>(null);
  useEffect(() => {
    const el = col.current!;
    const ro = new ResizeObserver(([e]) => { const { width: w, height: h } = e.contentRect; setG({ w, h, ...geometry(w, h) }); });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const [reached, setReached] = useState(0);
  useMotionValueEvent(p, "change", (v) => g && setReached(g.frac.filter((f) => v >= f - 0.01).length));
  const lit = reached; // reduced motion lights everything in CSS (globals.css), so server and client HTML agree
  return (
    <div ref={ref} data-journey className="relative mt-16 grid grid-cols-[4.5rem_1fr] sm:grid-cols-[6rem_1fr]">
      <div ref={col} className="relative">
        {g && (
          <svg viewBox={`0 0 ${g.w} ${g.h}`} aria-hidden className="absolute inset-0 size-full overflow-visible">
            <path d={g.d} fill="none" stroke="var(--line)" strokeWidth="2" />
            {reduce ? <path d={g.d} fill="none" stroke="var(--accent)" strokeWidth="2" /> : <motion.path d={g.d} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" style={{ pathLength: p }} />}
          </svg>
        )}
        {stops.map((s, i) => (
          <span key={s.when} aria-hidden className="absolute size-3 -translate-x-1/2 -translate-y-1/2" style={{ left: `${wave(at(i)) * 100}%`, top: `${at(i) * 100}%` }}>
            <span data-dot={s.now ? "now" : ""} className={`block size-full rounded-full border-2 transition-[transform,background-color,border-color] duration-300 ${i < lit ? (s.now ? "scale-125 border-ok bg-ok" : "scale-110 border-accent bg-accent") : "border-[var(--line-strong)] bg-bg"}`} />
          </span>
        ))}
      </div>
      <ol className="relative" style={{ height: `${stops.length * 7}rem` }}>
        {stops.map((s, i) => (
          <li key={s.when} className="absolute inset-x-0 pl-2 transition-[opacity,transform] duration-500" style={{ top: `${at(i) * 100}%`, opacity: i < lit ? 1 : 0.35, transform: `translateY(calc(-50% + ${i < lit ? 0 : 8}px))`, transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }}>
            <p className={`font-mono text-xs ${s.now ? "text-ok" : "text-accent"}`}>{s.when}</p>
            <p className="mt-1 text-lg text-fg">{s.what}</p>
            <p className="text-sm text-muted">{s.where}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- Option 2: a product assembles, layer by layer ---------- */
const stack = [
  { name: "Data", tools: "PostgreSQL · MySQL" },
  { name: "Server", tools: "Node.js · Express · REST APIs" },
  { name: "Screens", tools: "React Native · React · TypeScript" },
];

export function Stack() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const reduce = useReducedMotion();
  const [lift, setLift] = useState<number | null>(null);
  return (
    <div ref={ref} className="mt-10 max-w-md" onPointerLeave={() => setLift(null)}>
      <div className="relative h-[19rem]">
        {stack.map((l, i) => {
          const y = 190 - i * 78; // bottom layer first
          return (
            <motion.div
              key={l.name}
              initial={reduce ? false : { opacity: 0, y: y - 60 }}
              animate={inView || reduce ? { opacity: 1, y: lift === i ? y - 10 : y } : undefined}
              transition={{ duration: 0.6, ease, delay: inView && lift === null ? i * 0.25 : 0 }}
              onPointerEnter={() => setLift(i)}
              className="absolute inset-x-0 top-0 rounded-xl border border-line bg-surface px-5 py-4 shadow-sm"
              style={{ marginLeft: `${i * 14}px`, marginRight: `${(2 - i) * 14}px`, zIndex: i }}
            >
              <p className="font-mono text-xs text-accent">0{3 - i} · {l.name}</p>
              <p className="mt-1 text-fg-2">{l.tools}</p>
            </motion.div>
          );
        })}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={inView || reduce ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 0.5, ease, delay: 0.9 }}
          className="absolute right-0 top-0 flex items-center gap-2 rounded-full border border-line bg-bg px-3 py-1.5 font-mono text-xs text-fg"
          style={{ zIndex: 4 }}
        >
          <span className="size-1.5 rounded-full bg-ok" />Shipped: BVConnect, live on both stores
        </motion.div>
      </div>
      <p className="mt-2 text-sm text-muted">Every product is these three layers. I build all of them.</p>
    </div>
  );
}

/* ---------- Option 3: the page measures itself, on your device ---------- */
type Vitals = { lcp?: number; cls: number; kb?: number; ms?: number };

function useVitals() {
  const [v, setV] = useState<Vitals>({ cls: 0 });
  useEffect(() => {
    const obs: PerformanceObserver[] = [];
    const watch = (type: string, f: (es: PerformanceEntryList) => void) => {
      try { const o = new PerformanceObserver((l) => f(l.getEntries())); o.observe({ type, buffered: true } as PerformanceObserverInit); obs.push(o); } catch { /* not supported: that number just stays blank */ }
    };
    watch("largest-contentful-paint", (es) => setV((x) => ({ ...x, lcp: es[es.length - 1].startTime })));
    watch("layout-shift", (es) => setV((x) => ({ ...x, cls: x.cls + es.reduce((s, e) => s + ((e as unknown as { hadRecentInput: boolean; value: number }).hadRecentInput ? 0 : (e as unknown as { value: number }).value), 0) })));
    const done = () => {
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      const bytes = performance.getEntriesByType("resource").reduce((s, r) => s + ((r as PerformanceResourceTiming).transferSize || 0), nav?.transferSize ?? 0);
      setV((x) => ({ ...x, kb: bytes / 1024, ms: nav ? nav.loadEventEnd || nav.domContentLoadedEventEnd : undefined }));
    };
    if (document.readyState === "complete") setTimeout(done, 0); else addEventListener("load", () => setTimeout(done, 0), { once: true });
    return () => obs.forEach((o) => o.disconnect());
  }, []);
  return v;
}

function Count({ to, digits = 0, go }: { to?: number; digits?: number; go: boolean }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (to === undefined || !go) return;
    if (reduce) { setN(to); return; }
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => { const k = Math.min(1, (t - t0) / 900); setN(to * (1 - Math.pow(1 - k, 3))); if (k < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, go, reduce]);
  const k = to ? Math.min(1, n / to) : 1; // the number gains weight as it climbs (Step 16)
  return <span className="tabular-nums" style={{ fontVariationSettings: `"wght" ${Math.round(300 + 300 * k)}` }}>{to === undefined ? "–" : n.toFixed(digits)}</span>;
}

export function Measure() {
  const v = useVitals();
  const ref = useRef<HTMLDivElement>(null);
  const go = useInView(ref, { once: true });
  const rows = [
    { k: "Largest paint", val: v.lcp && v.lcp / 1000, unit: "s", digits: 2, good: 2.5, note: "Google counts under 2.5 s as good" },
    { k: "Layout shift", val: v.cls, unit: "", digits: 3, good: 0.1, note: "Under 0.1 is good: nothing jumped" },
    { k: "Downloaded", val: v.kb, unit: "KB", digits: 0, good: 1600, note: "Everything this visit needed" },
  ];
  return (
    <div ref={ref} className="mt-10 max-w-xl rounded-xl border border-line p-6">
      <p className="font-mono text-xs text-muted">Measured just now, in your browser</p>
      <p className="mt-2 text-lg text-fg">This is the website I&apos;d build for you. Here&apos;s how it did on your device:</p>
      <dl className="mt-6 grid gap-6 sm:grid-cols-3">
        {rows.map((r) => {
          const ok = r.val !== undefined && r.val <= r.good;
          return (
            <div key={r.k}>
              <dt className="font-mono text-xs text-muted">{r.k}</dt>
              <dd className="mt-1 font-kinetic text-4xl font-semibold text-fg"><Count to={r.val} digits={r.digits} go={go} /><span className="ml-1 text-base font-normal text-muted">{r.unit}</span></dd>
              <dd className="mt-1 flex items-center gap-1.5 text-xs text-muted">{r.val !== undefined && <span className={`size-1.5 rounded-full ${ok ? "bg-ok" : "bg-[var(--line-strong)]"}`} />}{r.note}</dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

export function Moment({ kind }: { kind: MomentKind }) {
  return kind === "stack" ? <Stack /> : kind === "measure" ? <Measure /> : <Journey />;
}
