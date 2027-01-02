"use client";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

export type SwitchStyle = "instant" | "circle" | "wipe" | "fade";
const ease = "cubic-bezier(0.23, 1, 0.32, 1)";

// Flips data-theme on the nearest themed ancestor (a lab section), or the whole page.
export function ThemeSwitch({ style = "instant" }: { style?: SwitchStyle }) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const [dark, setDark] = useState(true);
  const target = () => ref.current?.closest<HTMLElement>("[data-theme]") ?? document.documentElement;
  useEffect(() => setDark(target().dataset.theme !== "light"), []);

  const apply = () => {
    const next = dark ? "light" : "dark";
    const t = target();
    t.dataset.theme = next;
    // Only the page-wide switch is remembered; lab sections flip just themselves.
    if (t === document.documentElement) try { localStorage.theme = next; } catch {}
    setDark(!dark);
  };

  const flip = () => {
    // Browsers without view transitions, and reduced motion, switch instantly.
    if (style === "instant" || reduce || !document.startViewTransition) return apply();
    const root = document.documentElement;
    root.dataset.vt = style;
    const vt = document.startViewTransition(() => flushSync(apply));
    vt.ready.then(() => {
      const b = ref.current!.getBoundingClientRect();
      const x = b.left + b.width / 2, y = b.top + b.height / 2;
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      if (style === "circle") {
        root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 650, easing: ease, pseudoElement: "::view-transition-new(root)" });
      } else if (style === "wipe") {
        // The new theme sweeps in from the switch's side behind a soft gradient edge (mask set in globals.css).
        root.animate({ maskPosition: ["0% 0%", "100% 0%"] }, { duration: 750, easing: ease, pseudoElement: "::view-transition-new(root)" });
      } else {
        root.animate({ opacity: [1, 0], filter: ["blur(0px)", "blur(6px)"] }, { duration: 320, easing: ease, pseudoElement: "::view-transition-old(root)" });
        root.animate({ opacity: [0, 1], filter: ["blur(6px)", "blur(0px)"] }, { duration: 380, easing: ease, pseudoElement: "::view-transition-new(root)" });
      }
    });
    vt.finished.finally(() => delete root.dataset.vt);
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={flip}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="tap grid size-8 place-items-center rounded-full border border-line text-fg-2 transition-colors duration-200 hover:text-fg"
    >
      <svg viewBox="0 0 24 24" className="size-4 transition-transform duration-300 ease-out" style={{ transform: `rotate(${dark ? 0 : 180}deg)` }} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        {dark ? (
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" strokeLinejoin="round" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" strokeLinecap="round" />
          </>
        )}
      </svg>
    </button>
  );
}
