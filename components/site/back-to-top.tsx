"use client";

// Glides to the top instead of jumping: ease-in-out over 0.5-1.1 s depending on distance.
// Any wheel, touch or key press hands control straight back to the reader.
export function BackToTop() {
  const go = (e: React.MouseEvent) => {
    e.preventDefault();
    const h1 = document.querySelector("h1");
    const done = () => { if (h1) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); } };
    const from = scrollY;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || from < 2) { scrollTo(0, 0); done(); return; }
    const ms = Math.min(1100, Math.max(500, from * 0.12));
    const t0 = performance.now();
    let raf = 0;
    const stop = () => { cancelAnimationFrame(raf); off(); };
    const off = () => ["wheel", "touchstart", "keydown"].forEach((t) => removeEventListener(t, stop));
    ["wheel", "touchstart", "keydown"].forEach((t) => addEventListener(t, stop, { passive: true }));
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / ms);
      const ease = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      scrollTo(0, from * (1 - ease));
      if (k < 1) raf = requestAnimationFrame(step); else { off(); done(); }
    };
    raf = requestAnimationFrame(step);
  };
  return (
    <a href="#top" onClick={go} className="tap group inline-flex items-center gap-1.5 py-1 font-mono text-xs text-muted transition-colors hover:text-fg">
      Back to top
      <span aria-hidden className="transition-transform duration-200 group-hover:-translate-y-0.5" style={{ transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }}>↑</span>
    </a>
  );
}
