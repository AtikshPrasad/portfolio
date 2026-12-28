"use client";
import { useLayoutEffect, useRef } from "react";

const START = '"wght" 800, "wdth" 125';
const REST = '"wght" 300, "wdth" 75'; // KineticName's resting axes
const IN_OUT = "cubic-bezier(0.65, 0, 0.35, 1)"; // moving across the screen
const OUT = "cubic-bezier(0.23, 1, 0.32, 1)"; // things arriving

// Step 5 intro, "Name lands". Runs when an ancestor carries data-intro (set before first paint by the boot
// script in app/layout.tsx, or by `demo` in the lab). The real <h1> is scaled up to the centre of the screen,
// wide and bold, then animated back to its own place, so it always lands exactly where the layout puts it.
// A click, key or scroll skips to the end.
export function NameIntro({ children, demo = false }: { children: React.ReactNode; demo?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = ref.current!;
    const host = root.closest<HTMLElement>("[data-intro]");
    if (!host) return;
    const h1 = root.querySelector<HTMLElement>("h1")!;
    const letters = [...h1.querySelectorAll<HTMLElement>("[data-l]")];
    const anims: Animation[] = [];
    const finishAll = () => anims.forEach((a) => a.finish());
    const events = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
    const done = () => {
      events.forEach((e) => removeEventListener(e, finishAll));
      host.removeAttribute("data-intro");
      Object.assign(h1.style, { transform: "", transformOrigin: "", opacity: "" });
      letters.forEach((l) => (l.style.fontVariationSettings = REST));
      anims.forEach((a) => a.cancel());
      try { sessionStorage.introSeen = "1"; } catch {}
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || (!demo && scrollY > 0)) { done(); return; }

    // Measure the name in its start shape, untransformed, then place it big in the middle of the screen.
    h1.style.transform = "";
    letters.forEach((l) => (l.style.fontVariationSettings = START));
    const r = h1.getBoundingClientRect();
    const s = Math.min((0.86 * innerWidth) / r.width, (0.42 * innerHeight) / r.height);
    const from = `translate(${(innerWidth - r.width * s) / 2 - r.left}px, ${innerHeight / 2 - (r.height * s) / 2 - r.top}px) scale(${s})`;
    Object.assign(h1.style, { transformOrigin: "0 0", transform: from, opacity: "1" });

    const HOLD = 800, MOVE = 1000;
    letters.forEach((l, i) => {
      anims.push(l.animate([{ opacity: 0, transform: "translateY(35%)" }, { opacity: 1, transform: "none" }], { duration: 550, delay: i * 35, easing: OUT, fill: "backwards" }));
      anims.push(l.animate([{ fontVariationSettings: START }, { fontVariationSettings: REST }], { duration: MOVE, delay: HOLD + i * 15, easing: IN_OUT, fill: "forwards" }));
    });
    anims.push(h1.animate([{ transform: from }, { transform: "none" }], { duration: MOVE, delay: HOLD, easing: IN_OUT, fill: "forwards" }));
    root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el, i) => {
      anims.push(el.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 600, delay: HOLD + 650 + i * 70, easing: OUT, fill: "both" }));
    });

    events.forEach((e) => addEventListener(e, finishAll, { once: true, passive: true }));
    let live = true;
    Promise.all(anims.map((a) => a.finished)).then(() => live && done(), () => {});
    return () => { live = false; events.forEach((e) => removeEventListener(e, finishAll)); anims.forEach((a) => a.cancel()); };
  }, [demo]);

  return <div ref={ref} data-intro={demo ? "" : undefined}>{children}</div>;
}
