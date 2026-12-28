"use client";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";

export type CursorKind = "tag" | "corners" | "lens";

const HIT = "a, button, .hero-word";
const spring = { stiffness: 500, damping: 40, mass: 0.6 };

// What a hovered thing will do, when its own text doesn't already say it. null = no tag.
function say(el: Element): string | null {
  if (el.matches(".hero-word")) return "Filters the work list";
  const href = el.getAttribute("href") ?? "";
  if (href.startsWith("mailto:")) return "Opens your mail app";
  if (href.endsWith(".pdf")) return "PDF, 54 KB";
  if (href.startsWith("http")) return `Opens ${new URL(href).hostname.replace("www.", "")}`;
  if (href.startsWith("/work/")) return null; // the preview card already explains these
  const label = el.getAttribute("aria-label");
  if (label?.startsWith("Switch")) return label;
  if (el.textContent?.trim() === "Copy email") return "Copies the address";
  return null;
}

// The pointer-following layer (the lens blends on the fixed layer itself: z-index makes it its own stacking context).
// The pointer-following layer for one [data-home] root. Mouse only; off under reduced motion.
export function Cursor({ kind }: { kind: CursorKind }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [big, setBig] = useState<"text" | "hit" | "name" | null>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, spring), sy = useSpring(y, spring);
  // Four corners for "corners": each springs to its own target, so the frame can wrap any box.
  const c = [useMotionValue(0), useMotionValue(0), useMotionValue(0), useMotionValue(0), useMotionValue(0), useMotionValue(0), useMotionValue(0), useMotionValue(0)];
  const cs = c.map((v) => useSpring(v, { stiffness: 450, damping: 36 })); // eslint-disable-line react-hooks/rules-of-hooks

  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>("[data-home]");
    if (!root || !matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let px = 0, py = 0, seen = false;
    const place = (target: Element | null) => {
      const hit = target?.closest(HIT);
      const inRoot = hit && root.contains(hit) ? hit : null;
      x.set(px); y.set(py);
      if (kind === "tag") setLabel(inRoot ? say(inRoot) : null);
      if (kind === "lens") setBig(target?.closest("h1") ? "name" : inRoot ? "hit" : "text");
      if (kind === "corners") {
        const r = inRoot?.getBoundingClientRect();
        const pad = 6, s = 10;
        const [l, t, rr, b] = r ? [r.left - pad, r.top - pad, r.right + pad, r.bottom + pad] : [px - s, py - s, px + s, py + s];
        [l, t, rr, t, l, b, rr, b].forEach((v, i) => c[i].set(v));
      }
    };
    // Hide the system cursor only once ours is on screen, so there is never a moment with no cursor.
    const move = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; px = e.clientX; py = e.clientY; root.dataset.ownCursor = ""; seen = true; setOn(true); place(e.target as Element); };
    const leave = () => { seen = false; setOn(false); setLabel(null); };
    const scroll = () => seen && place(document.elementFromPoint(px, py));
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    // An iframe (the live demos) swallows pointer events; hide the lens there so it never sticks at the edge.
    const over = (e: PointerEvent) => { if ((e.target as Element).tagName === "IFRAME") leave(); };
    root.addEventListener("pointerover", over);
    addEventListener("scroll", scroll, { passive: true });
    return () => { delete root.dataset.ownCursor; root.removeEventListener("pointermove", move); root.removeEventListener("pointerleave", leave); root.removeEventListener("pointerover", over); removeEventListener("scroll", scroll); };
  }, [kind]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span ref={ref} aria-hidden data-lens className={`pointer-events-none fixed inset-0 z-[60] ${kind === "lens" ? "mix-blend-difference" : ""}`} style={{ visibility: on ? "visible" : "hidden" }}>
      {kind !== "lens" && (
        <motion.span style={{ x, y }} className="absolute left-0 top-0">
          <span className={`block size-2 -translate-x-1/2 -translate-y-1/2 rounded-full ${kind === "corners" ? "bg-accent" : "bg-fg"}`} />
        </motion.span>
      )}
      {kind === "tag" && (
        <motion.span style={{ x: sx, y: sy }} className="absolute left-0 top-0">
          <span
            className="ml-4 mt-5 block whitespace-nowrap rounded-md border border-line bg-surface px-2 py-1 font-mono text-[11px] text-fg shadow-sm transition-[opacity,transform] duration-150 ease-out"
            style={{ opacity: label ? 1 : 0, transform: label ? "none" : "translateY(-4px) scale(0.96)", transformOrigin: "top left" }}
          >
            {label ?? " "}
          </span>
        </motion.span>
      )}
      {kind === "corners" && [0, 1, 2, 3].map((i) => (
        <motion.span
          key={i}
          style={{ x: cs[i * 2], y: cs[i * 2 + 1] }}
          className={`absolute left-0 top-0 size-2.5 border-accent ${["-translate-x-px -translate-y-px border-l-2 border-t-2", "-translate-x-full -translate-y-px border-r-2 border-t-2", "-translate-x-px -translate-y-full border-b-2 border-l-2", "-translate-x-full -translate-y-full border-b-2 border-r-2"][i]}`}
        />
      ))}
      {kind === "lens" && (
        <motion.span style={{ x, y }} className="absolute left-0 top-0">
          <span
            className="block size-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{ scale: big === "name" ? 6 : big === "hit" ? 2.2 : 1 }}
          />
        </motion.span>
      )}
    </span>
  );
}
