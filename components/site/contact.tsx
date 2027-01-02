"use client";
import { useEffect, useState } from "react";
import { me } from "@/lib/content";

export type ContactKind = "close" | "brief" | "time";
const ease = "cubic-bezier(0.23,1,0.32,1)";
const mail = (subject: string, body = "") => `mailto:${me.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

/* Copy with a tick: the label blurs out and the tick draws in, so the change is seen, not just read. */
export function CopyButton({ big = false }: { big?: boolean }) {
  const [done, setDone] = useState(false);
  useEffect(() => { if (!done) return; const t = setTimeout(() => setDone(false), 1800); return () => clearTimeout(t); }, [done]);
  const copy = async () => { try { await navigator.clipboard.writeText(me.email); setDone(true); } catch { /* clipboard blocked: the address is on screen to select */ } };
  return (
    <button type="button" data-track="email_copy" onClick={copy} className={`tap group inline-grid rounded-full border border-line font-mono text-fg-2 transition-[border-color,color,transform,font-weight] duration-150 hover:border-[var(--line-strong)] hover:text-fg active:scale-[0.97] active:font-semibold ${big ? "px-5 py-2.5 text-sm" : "px-3.5 py-1.5 text-xs"}`}>
      <span aria-live="polite" className="sr-only">{done ? "Email copied" : ""}</span>
      <span aria-hidden={done} className="col-start-1 row-start-1 transition-[opacity,font-variation-settings,letter-spacing] duration-[320ms] ease-in-out" style={{ opacity: done ? 0 : 1, fontVariationSettings: done ? '"wght" 300' : '"wght" 400', letterSpacing: done ? "-0.04em" : "0" }}>Copy email</span>
      <span aria-hidden={!done} className="col-start-1 row-start-1 flex items-center justify-center gap-1.5 text-ok transition-[opacity,font-variation-settings,letter-spacing] duration-[320ms] ease-in-out" style={{ opacity: done ? 1 : 0, fontVariationSettings: done ? '"wght" 400' : '"wght" 300', letterSpacing: done ? "0" : "0.06em" }}>
        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8.5l3 3 7-7" pathLength={1} strokeDasharray="1" strokeDashoffset={done ? 0 : 1} style={{ transition: `stroke-dashoffset 300ms ${ease} 80ms` }} /></svg>
        Copied
      </span>
    </button>
  );
}

/* Nothing shows until the business number is set in lib/content.ts. */
export function WhatsAppButton({ text = "Hi Atiksh,\n\nWhat I need: \nWhen I need it by: \n" }: { text?: string }) {
  if (!me.whatsapp) return null;
  return (
    <a href={`https://wa.me/${me.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer" data-track="whatsapp_click" className="tap inline-flex items-center rounded-full border border-[var(--line-strong)] px-[19px] py-[9px] text-sm font-medium text-fg transition-[border-color,transform,font-weight] duration-150 hover:border-current active:scale-[0.97] active:font-semibold">
      WhatsApp me<span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function EmailButton({ href = mail("Project enquiry"), children = "Email me" }: { href?: string; children?: React.ReactNode }) {
  return (
    <a href={href} className="tap group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-[opacity,transform,font-weight] duration-150 hover:opacity-90 active:scale-[0.97] active:font-semibold">
      {children}
      <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5" style={{ transitionTimingFunction: ease }}>→</span>
    </a>
  );
}

/* The address as a link whose underline draws in from the left on hover. */
function BigEmail() {
  return (
    <a href={mail("Project enquiry")} className="group relative inline-block break-all font-kinetic text-[clamp(1.75rem,4.5vw,3.5rem)] font-semibold leading-tight tracking-[-0.02em] text-fg">
      {me.email}
      <span aria-hidden className="absolute inset-x-0 -bottom-1 h-[3px] origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100" style={{ transitionTimingFunction: ease }} />
    </a>
  );
}

/* Option 1: the page ends on the address itself. */
function Close() {
  return (
    <>
      <h2 className="mt-3 max-w-3xl text-xl text-fg-2">Tell me what you need built.</h2>
      <div className="mt-6"><BigEmail /></div>
      <div className="mt-8 flex flex-wrap items-center gap-3"><EmailButton /><CopyButton big /></div>
    </>
  );
}

/* Option 2: pick what you need; the email arrives with a subject and a short outline to fill in. */
const needs = [
  { id: "website", label: "A website", subject: "Website enquiry", body: "Hi Atiksh,\n\nMy business: \nWhat the site should do: \nWhen I need it by: \n" },
  { id: "app", label: "An app", subject: "App enquiry", body: "Hi Atiksh,\n\nThe idea: \nWho will use it: \nWhen I need it by: \n" },
  { id: "intern", label: "An internship", subject: "Internship", body: "Hi Atiksh,\n\nThe team and role: \n" },
];
function Brief() {
  const [pick, setPick] = useState(needs[0]);
  return (
    <>
      <h2 data-settle className="mt-3 max-w-3xl font-kinetic text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.02em]">What do you need?</h2>
      <div role="radiogroup" aria-label="What you need" className="mt-8 flex flex-wrap gap-2">
        {needs.map((n) => {
          const on = n.id === pick.id;
          return (
            <button key={n.id} type="button" role="radio" aria-checked={on} onClick={() => setPick(n)}
              className={`tap rounded-full border px-4 py-2 text-sm transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] ${on ? "border-accent bg-accent/10 text-fg" : "border-line text-fg-2 hover:border-[var(--line-strong)] hover:text-fg"}`}>
              {n.label}
            </button>
          );
        })}
      </div>
      <p className="mt-6 max-w-md text-sm text-muted">Your email app opens with a subject and three short questions filled in. Nothing is sent from this page.</p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <EmailButton href={mail(pick.subject, pick.body)}>
          <span key={pick.id} className="animate-[swap_320ms_cubic-bezier(0.65,0,0.35,1)]">Email me about {pick.label.toLowerCase()}</span>
        </EmailButton>
        <WhatsAppButton text={pick.body} />
        <CopyButton big />
      </div>
      <p className="mt-4 font-mono text-xs text-muted">{me.email}</p>
    </>
  );
}

/* Option 3: the address plus my local time, so someone abroad knows when to expect a reply. */
function useIndiaTime() {
  const [t, setT] = useState<string>();
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
    const tick = () => setT(f.format(new Date()));
    tick(); const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return t;
}
function Time() {
  const t = useIndiaTime();
  return (
    <>
      <h2 className="mt-3 max-w-3xl font-kinetic text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.02em]">Tell me what you need built.</h2>
      <dl className="mt-10 grid max-w-xl grid-cols-[7rem_1fr] border-t border-line text-sm">
        <dt className="border-b border-line py-4 font-mono text-xs text-muted">Email</dt>
        <dd className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-3"><a href={mail("Project enquiry")} className="text-fg underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:decoration-accent">{me.email}</a><CopyButton /></dd>
        <dt className="border-b border-line py-4 font-mono text-xs text-muted">My time</dt>
        <dd className="flex items-center gap-2 border-b border-line py-4 text-fg"><span className="size-2 rounded-full bg-ok" /><span className="tabular-nums">{t ?? "--:--"}</span><span className="text-muted">in India (IST, UTC+5:30)</span></dd>
        <dt className="border-b border-line py-4 font-mono text-xs text-muted">Open to</dt>
        <dd className="border-b border-line py-4 text-fg-2">Freelance projects and internships</dd>
      </dl>
      <div className="mt-8"><EmailButton /></div>
    </>
  );
}

export function ContactSection({ kind }: { kind: ContactKind }) {
  return (
    <section id="contact" aria-label="Contact" className="border-t border-line px-6 py-24 sm:px-12">
      <p className="font-mono text-xs text-muted">Contact</p>
      {kind === "close" ? <Close /> : kind === "brief" ? <Brief /> : <Time />}
    </section>
  );
}
