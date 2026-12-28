"use client";
// Step 16 lab: one specimen of the site's moving parts, animated in three motion languages.
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform, type Variants } from "motion/react";
import { useEffect, useState } from "react";
import { featured, me } from "@/lib/content";

export type Lang = "settle" | "weight" | "spring";
const OUT = [0.23, 1, 0.32, 1] as const, INOUT = [0.65, 0, 0.35, 1] as const;
const fvs = (w: number, d = 100) => `"wght" ${w}, "wdth" ${d}`;
const SPRING = { type: "spring", stiffness: 260, damping: 22 } as const;

const block: Record<Lang, Variants> = {
  settle: { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.42, ease: OUT } } },
  weight: { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.5, ease: OUT } } },
  spring: { hidden: { opacity: 0, y: 24, scale: 0.98 }, show: { opacity: 1, y: 0, scale: 1, transition: SPRING } },
};
const stagger: Record<Lang, number> = { settle: 0.05, weight: 0.04, spring: 0.06 };
const word: Variants = {
  hidden: { opacity: 0, fontVariationSettings: fvs(250, 125) },
  show: { opacity: 1, fontVariationSettings: fvs(500), transition: { duration: 0.8, ease: INOUT } },
};

function Heading({ lang }: { lang: Lang }) {
  const text = "I build websites for small businesses and launch apps for startups.";
  const cls = "font-kinetic text-[1.6rem] leading-[1.15] text-fg-2";
  if (lang !== "weight") return <motion.p variants={block[lang]} className={cls} style={{ fontVariationSettings: fvs(500) }}>{text}</motion.p>;
  return (
    <motion.p variants={{ show: { transition: { staggerChildren: 0.04 } } }} className={cls}>
      {text.split(" ").map((w, i) => <span key={i}>{i > 0 && " "}<motion.span variants={word} className="inline-block">{w}</motion.span></span>)}
    </motion.p>
  );
}

function Press({ lang, children, onClick, filled }: { lang: Lang; children: React.ReactNode; onClick?: () => void; filled?: boolean }) {
  const tap = lang === "spring" ? { scale: 0.94 } : { scale: 0.97 };
  const t = lang === "spring" ? { type: "spring", stiffness: 500, damping: 15 } as const : { duration: 0.15, ease: OUT };
  return (
    <motion.button type="button" onClick={onClick} whileTap={tap} transition={t} initial="rest" animate="rest"
      className={`relative overflow-hidden rounded-full px-5 py-2.5 text-sm ${filled ? "bg-fg text-bg" : "border border-line text-fg"}`}>
      {lang === "weight"
        ? <motion.span className="inline-block" variants={{ rest: { fontVariationSettings: fvs(500) }, tap: { fontVariationSettings: fvs(720, 112) } }} transition={{ duration: 0.15, ease: OUT }}>{children}</motion.span>
        : children}
    </motion.button>
  );
}

const swap: Record<Lang, Variants> = {
  settle: { in: { opacity: 0, filter: "blur(4px)" }, on: { opacity: 1, filter: "blur(0px)", transition: { duration: 0.15, ease: OUT } }, out: { opacity: 0, filter: "blur(4px)", transition: { duration: 0.15, ease: OUT } } },
  weight: { in: { opacity: 0, fontVariationSettings: fvs(300, 125) }, on: { opacity: 1, fontVariationSettings: fvs(500), transition: { duration: 0.3, ease: INOUT } }, out: { opacity: 0, fontVariationSettings: fvs(300, 75), transition: { duration: 0.2, ease: OUT } } },
  spring: { in: { opacity: 0, scale: 0.6 }, on: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 500, damping: 18 } }, out: { opacity: 0, scale: 0.8, transition: { duration: 0.12 } } },
};

function Copy({ lang }: { lang: Lang }) {
  const [done, setDone] = useState(false);
  useEffect(() => { if (!done) return; const t = setTimeout(() => setDone(false), 1400); return () => clearTimeout(t); }, [done]);
  return (
    <Press lang={lang} onClick={() => setDone(true)}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={String(done)} variants={swap[lang]} initial="in" animate="on" exit="out" className="inline-block">{done ? "Copied" : "Copy email"}</motion.span>
      </AnimatePresence>
    </Press>
  );
}

function Row({ lang }: { lang: Lang }) {
  const f = featured[0];
  const [on, setOn] = useState(false);
  const x = useMotionValue(0), sx = useSpring(x, { stiffness: 300, damping: 20 });
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (lang !== "spring") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width - 0.5) * 12); // pulled up to 6 px toward the pointer
  };
  const title = lang === "weight" ? { fontVariationSettings: on ? fvs(720, 112) : fvs(600) } : { color: on && lang === "settle" ? "var(--accent)" : "var(--fg)" };
  const titleT = lang === "weight" ? { duration: 0.3, ease: INOUT } : { duration: 0.15, ease: OUT };
  return (
    <motion.div onPointerEnter={() => setOn(true)} onPointerLeave={() => { setOn(false); x.set(0); }} onPointerMove={move}
      style={{ x: lang === "spring" ? sx : 0 }} className="cursor-pointer border-y border-line py-5">
      <div className="flex items-baseline gap-3">
        <motion.span animate={title} transition={titleT} className="font-kinetic text-4xl leading-none" style={{ fontVariationSettings: fvs(600) }}>{f.name}</motion.span>
        <motion.span aria-hidden className="text-accent" animate={{ opacity: on ? 1 : 0, x: on ? 0 : -8 }} transition={lang === "spring" ? { type: "spring", stiffness: 400, damping: 18 } : { duration: 0.2, ease: OUT }}>→</motion.span>
      </div>
      <p className="mt-2 text-fg-2">{f.line}</p>
      <p className="mt-1 font-mono text-xs text-muted">{f.kind} · {f.stack}</p>
    </motion.div>
  );
}

const sections = ["Work", "Experience", "What I build", "About"];
const roll: Record<Lang, Variants> = {
  settle: { in: { y: "100%", opacity: 0 }, on: { y: 0, opacity: 1, transition: { duration: 0.24, ease: OUT } }, out: { y: "-100%", opacity: 0, transition: { duration: 0.24, ease: OUT } } },
  weight: { in: { opacity: 0, fontVariationSettings: fvs(300, 125) }, on: { opacity: 1, fontVariationSettings: fvs(500), transition: { duration: 0.32, ease: INOUT } }, out: { opacity: 0, fontVariationSettings: fvs(300, 75), transition: { duration: 0.2, ease: OUT } } },
  spring: { in: { y: "110%", opacity: 0 }, on: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 420, damping: 24 } }, out: { y: "-110%", opacity: 0, transition: { duration: 0.16 } } },
};

function Pill({ lang }: { lang: Lang }) {
  const [i, setI] = useState(0);
  return (
    <button type="button" onClick={() => setI((i + 1) % sections.length)} className="flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm text-fg">
      <span className="size-2 rounded-full bg-accent" />
      <span className="relative inline-flex h-5 w-28 overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={i} variants={roll[lang]} initial="in" animate="on" exit="out" className="inline-block whitespace-nowrap">{sections[i]}</motion.span>
        </AnimatePresence>
      </span>
      <span className="font-mono text-[10px] text-muted">click</span>
    </button>
  );
}

function Count({ lang }: { lang: Lang }) {
  const v = useMotionValue(0);
  const text = useTransform(v, (n) => n.toFixed(2));
  const weight = useTransform(v, [0, 0.38], [fvs(300), fvs(600)]);
  useEffect(() => {
    const c = lang === "spring" ? animate(v, 0.38, { type: "spring", stiffness: 120, damping: 26 }) : animate(v, 0.38, { duration: 0.9, ease: OUT });
    return () => c.stop();
  }, [lang, v]);
  return (
    <p className="flex items-baseline gap-2">
      <motion.span className="font-kinetic text-5xl tabular-nums text-fg" style={{ fontVariationSettings: lang === "weight" ? weight : fvs(600) }}>{text}</motion.span>
      <span className="text-fg-2">s to show this page, on a slowed phone</span>
    </p>
  );
}

export function Specimen({ lang }: { lang: Lang }) {
  const reduce = useReducedMotion();
  return (
    <motion.div initial={reduce ? false : "hidden"} animate="show" variants={{ show: { transition: { staggerChildren: stagger[lang] } } }} className="space-y-8">
      <motion.div variants={block[lang]}><p className="font-mono text-xs text-accent">Work</p></motion.div>
      <Heading lang={lang} />
      <motion.div variants={block[lang]} className="flex gap-3"><Press lang={lang} filled>Email me</Press><Copy lang={lang} /></motion.div>
      <motion.div variants={block[lang]}><Row lang={lang} /></motion.div>
      <motion.div variants={block[lang]}><Pill lang={lang} /></motion.div>
      <motion.div variants={block[lang]}><Count lang={lang} /></motion.div>
      <motion.p variants={block[lang]} className="font-mono text-xs text-muted">{me.email}</motion.p>
    </motion.div>
  );
}

export function Specimens({ options }: { options: { id: Lang; n: number; title: string; note: string }[] }) {
  const [k, setK] = useState(0);
  return (
    <>
      <button type="button" data-replay onClick={() => setK(k + 1)} className="fixed right-4 bottom-4 z-50 rounded-full bg-white px-4 py-2 text-sm font-medium text-black">Replay all</button>
      <div className="grid gap-px bg-white/10 lg:grid-cols-3">
        {options.map(({ id, n, title, note }) => (
          <section key={id} id={id} aria-label={`Option ${n}: ${title}`} data-theme="dark" className="bg-bg p-8 text-fg">
            <p className="text-sm text-white"><strong>Option {n}: {title}</strong></p>
            <p className="mt-1 mb-10 min-h-[4.5rem] text-sm text-white/65">{note}</p>
            <Specimen key={k} lang={id} />
          </section>
        ))}
      </div>
    </>
  );
}
