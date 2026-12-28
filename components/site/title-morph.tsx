"use client";
import { Fragment, ViewTransition, useLayoutEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { flushSync } from "react-dom";

// Step 15: the project name glides between the work list and the case-study heading.
// The browser's own morph animates width and height, which runs on the main thread and drops frames while
// the new page is still loading. This swaps it for the same move as translate + scale only, which the
// compositor runs on its own at the screen's frame rate.
export const MORPH_MS = 640;
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)"; // ease-in-out: leaves deliberately, settles softly

// A project name can appear twice on one page (the hero's proof links and the work list), but only one copy may
// carry the shared name. The clicked copy claims it just before the navigation starts.
const owner = new Map<string, string>();
const subs = new Set<() => void>();
const claim = (name: string, from: string) => { owner.set(name, from); subs.forEach((f) => f()); };

let pending = false; // a navigation is on its way: the next page fades in unless a morph takes over
if (typeof document !== "undefined") {
  document.addEventListener("click", (ev) => {
    const link = (ev.target as Element).closest?.<HTMLAnchorElement>('a[href^="/"]');
    if (!link) return;
    pending = true;
    const from = link.closest<HTMLElement>("[data-claim]")?.dataset.claim;
    if (from) flushSync(() => claim(`t-${link.pathname.split("/").pop()}`, from));
  }, true);
  addEventListener("popstate", () => { pending = true; });
}

// Every page change that is not a morph (other links, back/forward, which React never animates): once the old page
// has cleared, the new one fades in and rises 16 px, its blocks 60 ms apart. The lens cursor is fixed, so it stays out.
function pageIn() {
  if (!pending) return;
  pending = false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const blocks = [...(document.querySelector("main")?.children ?? [])].filter((c) => !c.hasAttribute("data-lens")).slice(0, 4);
  blocks.forEach((c, i) => c.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }],
    { id: "page-in", duration: 560, delay: 180 + i * 60, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "backwards" }));
}

/** Mounted once in the root layout, so every route gets the page transition. */
export function PageTransition() {
  const path = usePathname();
  useLayoutEffect(pageIn, [path]);
  return null;
}

const lead = (s: number) => 1 - (1 - s) ** 3, lag = (s: number) => s ** 3; // cubic: the line change is mostly done before the word slides across
const pairs = (pseudo: string) => document.getAnimations().filter((a) => (a.effect as KeyframeEffect | null)?.pseudoElement === pseudo);

// Every word of the name is its own pair and gets its own path. The first word glides straight; each later word
// rides along with it, and where its place relative to the first word changes (it drops to a new line, or climbs
// back), it moves down early and across late, so it curves into place instead of jumping.
function glide(name: string, count: number) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (pairs(`::view-transition-group(${name}-w0)`).some((a) => a.id === "glide")) return; // onShare fires for every word; plan once
  const words = Array.from({ length: count }, (_, i) => {
    const ua = pairs(`::view-transition-group(${name}-w${i})`).find((a) => (a as CSSAnimation).animationName?.startsWith("-ua-"));
    const kf = (ua?.effect as KeyframeEffect | undefined)?.getKeyframes();
    if (!ua || !kf || kf.length < 2) return null;
    const [a, b] = [kf[0], kf[kf.length - 1]];
    const f = new DOMMatrixReadOnly(String(a.transform)), t = new DOMMatrixReadOnly(String(b.transform));
    return { ua, fx: f.e, fy: f.f, tx: t.e, ty: t.f, k: parseFloat(String(b.width)) / parseFloat(String(a.width)) }; // one word never wraps, so widths give the font ratio
  });
  const w0 = words[0];
  if (!w0 || words.some((w) => !w)) return; // a pair is missing: keep the browser's morph
  document.getAnimations().forEach((x) => { if (x.id === "page-in") x.cancel(); }); // the morph's own order takes over
  const root = document.documentElement;
  words.forEach((w, i) => {
    const { ua, fx, fy, tx, ty, k } = w!;
    ua.cancel(); // the group now sits at its final size; only transform moves it
    const [r0x, r0y, r1x, r1y] = [fx - w0.fx, fy - w0.fy, tx - w0.tx, ty - w0.ty]; // place relative to the first word
    const down = r1y > r0y + 1, up = r1y < r0y - 1;
    const [ex, ey] = down ? [lag, lead] : up ? [lead, lag] : [(s: number) => s, (s: number) => s];
    const kf = Array.from({ length: 17 }, (_, n) => {
      const s = n / 16, sc = 1 / k + (1 - 1 / k) * s; // size now, relative to the landed size
      // offsets measured at the landed size, then drawn at the current size, so gaps between words grow with the words
      const x = w0.fx + (w0.tx - w0.fx) * s + sc * (r0x * k + (r1x - r0x * k) * ex(s));
      const y = w0.fy + (w0.ty - w0.fy) * s + sc * (r0y * k + (r1y - r0y * k) * ey(s));
      return { transform: `translate(${x}px, ${y}px) scale(${sc})` };
    });
    const timing = { duration: MORPH_MS, easing: EASE } as const; // all words move together (a stagger pulls them apart); no fill, so nothing lingers
    root.animate(kf, { ...timing, id: "glide", pseudoElement: `::view-transition-group(${name}-w${i})` });
    // Swap old for new quickly mid-flight (the hero link is set in another typeface).
    const swap = (o: number[]) => o.map((opacity, j) => ({ opacity, offset: [0, 0.4, 0.6, 1][j] }));
    root.animate(swap([1, 1, 0, 0]), { ...timing, pseudoElement: `::view-transition-old(${name}-w${i})` });
    root.animate(swap([0, 0, 1, 1]), { ...timing, pseudoElement: `::view-transition-new(${name}-w${i})` });
  });
  // Like the name intro: the old page clears, the name travels alone, then the new page fades in once it has landed.
  // The arriving words are drawn live from their elements, so they inherit their ancestors' opacity: fading <main>
  // would hide them mid-flight. Fade every sibling along the name's path to <body> instead.
  const title = [...document.querySelectorAll<HTMLElement>("h1 > span, [data-vtn] > span")].find((e) => getComputedStyle(e).viewTransitionName === `${name}-w0`)?.parentElement;
  const fade = { duration: 420, delay: MORPH_MS - 40, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "backwards" } as const;
  for (let n: Element | null = title ?? null; n && n !== document.body; n = n.parentElement) {
    for (const s of n.parentElement?.children ?? []) if (s !== n) s.animate([{ opacity: 0 }, { opacity: 1 }], fade);
    if (n !== title) n.animate([{ borderColor: "transparent", offset: 0 }], fade); // the name's own containers keep their dividers hidden until it lands
  }
}

/** A project name whose words morph to the same name on the next page. Put it inside the heading or link. */
export function TitleMorph({ name, from, text }: { name: string; from?: string; text: string }) {
  // `from` marks a copy that shares its name with another copy on the same page; the work list is the default owner.
  const mine = useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => !from || (owner.get(name) ?? "list") === from, () => !from || from === "list");
  const words = text.split(" ");
  return words.map((w, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <ViewTransition name={mine ? `${name}-w${i}` : undefined} share="title" default="none" onShare={() => glide(name, words.length)}>
        <span className="inline-block">{w}</span>
      </ViewTransition>
    </Fragment>
  ));
}
