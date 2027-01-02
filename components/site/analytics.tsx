"use client";
import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";

// Google Analytics 4, loaded only after the visitor says yes: until then nothing is requested from Google and no cookie is set.
const ID = "G-X6HDD8X5LC";
const KEY = "analytics";
type Choice = "yes" | "no" | null;
type Gtag = (...args: unknown[]) => void;
declare global { interface Window { dataLayer?: unknown[]; gtag?: Gtag } }

let memory: Choice = null; // storage can be blocked: the choice then lasts for this visit
const read = (): Choice => { try { return (localStorage.getItem(KEY) as Choice) ?? memory; } catch { return memory; } };
const subs = new Set<() => void>();
const useChoice = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, read, () => "no" as Choice);

function choose(c: "yes" | "no") {
  memory = c;
  try { localStorage.setItem(KEY, c); } catch { /* kept in memory */ }
  if (c === "no" && window.gtag) {
    // Withdrawn: drop Google's cookies, then reload so its script is gone too.
    document.cookie.split("; ").map((x) => x.split("=")[0]).filter((n) => n.startsWith("_ga")).forEach((n) => { document.cookie = `${n}=; path=/; max-age=0; domain=${location.hostname}`; document.cookie = `${n}=; path=/; max-age=0`; });
    location.reload();
  }
  subs.forEach((f) => f());
}

function load() {
  if (window.gtag) return;
  window.dataLayer = [];
  // Google's script reads the arguments object itself, so this cannot be an arrow with a rest array.
  window.gtag = function () { window.dataLayer!.push(arguments); };
  window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  window.gtag("js", new Date());
  window.gtag("config", ID, { allow_google_signals: false });
  document.head.append(Object.assign(document.createElement("script"), { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${ID}` }));
}

// Page views, outbound links (GitHub, app stores) and the CV download are counted by GA4 itself; these are the ones it cannot name.
function track(e: MouseEvent) {
  const el = (e.target as Element).closest<HTMLElement>("[data-track],a[href^='mailto:']");
  if (el) window.gtag?.("event", el.dataset.track ?? "email_click", { page_path: location.pathname });
}

const button = "tap rounded-full border border-[var(--line-strong)] px-4 py-2 text-sm text-fg transition-[border-color,transform] duration-150 hover:border-current active:scale-[0.97]";

/** Mounted once in the root layout: the question, and the counting if the answer was yes. */
export function Analytics() {
  const choice = useChoice();
  useEffect(() => {
    if (choice !== "yes") return;
    load();
    document.addEventListener("click", track, true);
    return () => document.removeEventListener("click", track, true);
  }, [choice]);
  if (choice) return null;
  return (
    <section aria-label="Analytics choice" className="fixed inset-x-3 bottom-3 z-50 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border border-line bg-surface p-4 sm:left-auto sm:max-w-sm">
      <p className="text-sm text-fg-2">Can I count your visit with Google Analytics? It uses cookies, and stays off unless you allow it. <Link href="/privacy" className="text-fg underline underline-offset-4">Privacy</Link></p>
      <div className="flex gap-2">
        <button type="button" onClick={() => choose("yes")} className={button}>Allow</button>
        <button type="button" onClick={() => choose("no")} className={button}>No thanks</button>
      </div>
    </section>
  );
}

/** On the privacy page, so a choice can always be changed. */
export function AnalyticsSetting() {
  const choice = useChoice();
  return (
    <div className="mt-4 flex flex-wrap items-center gap-4">
      <p role="status" className="text-fg">Analytics is {choice === "yes" ? "on" : "off"} for you.</p>
      <button type="button" onClick={() => choose(choice === "yes" ? "no" : "yes")} className={button}>Turn {choice === "yes" ? "off" : "on"}</button>
    </div>
  );
}
