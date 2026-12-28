"use client";
import { useEffect, useLayoutEffect, useRef } from "react";
import { useProgress } from "./nav-motion";

// "lead" is the Step 9 choice: draw plus focus.
export type SectionMotionKind = "rise" | "draw" | "focus" | "lead";

// Marks sections as they arrive (data-in) or as the one being read (data-active); CSS in globals.css does the motion.
// Everything stays visible until this runs (data-sm-ready), so no-JS readers lose nothing.
// After a page change back to home (not the first load), sections already on screen start drawn, so the
// page transition lands on finished content instead of content that is about to animate in.
let firstLoad = true;

export function SectionMotion({ kind }: { kind: SectionMotionKind }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { active } = useProgress(ref);

  useLayoutEffect(() => {
    const root = ref.current?.closest<HTMLElement>("[data-home]");
    if (!root) return;
    const returning = !firstLoad; firstLoad = false;
    root.dataset.sm = kind === "lead" ? "draw focus" : kind;
    if (kind === "focus") { root.dataset.smReady = ""; return () => { delete root.dataset.sm; delete root.dataset.smReady; }; }
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { (e.target as HTMLElement).dataset.in = ""; io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -15% 0px" });
    root.querySelectorAll<HTMLElement>("[data-section]").forEach((s) => {
      const r = s.getBoundingClientRect();
      if (returning && r.top < innerHeight && r.bottom > 0) s.dataset.in = "seen"; else io.observe(s);
    });
    // Headings outside any section (contact, footer wordmark) settle when they themselves arrive. No bottom margin:
    // the wordmark ends the page, so it could never climb 15% up the screen.
    const loose = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { (e.target as HTMLElement).dataset.in = ""; loose.unobserve(e.target); }
    }), { threshold: 0.4 });
    root.querySelectorAll<HTMLElement>("[data-settle]").forEach((s) => {
      if (s.closest("[data-section]")) return;
      const r = s.getBoundingClientRect();
      if (returning && r.top < innerHeight && r.bottom > 0) s.dataset.in = "seen"; else loose.observe(s);
    });
    root.dataset.smReady = "";
    return () => { io.disconnect(); loose.disconnect(); delete root.dataset.sm; delete root.dataset.smReady; };
  }, [kind]);

  useEffect(() => {
    if (kind !== "focus" && kind !== "lead") return;
    const root = ref.current?.closest<HTMLElement>("[data-home]");
    root?.querySelectorAll<HTMLElement>("[data-section]").forEach((s, i) => { if (i === Math.max(active, 0)) s.dataset.active = ""; else delete s.dataset.active; });
  }, [kind, active]);

  return <span ref={ref} hidden />;
}
