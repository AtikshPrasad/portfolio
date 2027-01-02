import Link from "next/link";
import { me } from "@/lib/content";
import { links } from "./about";
import { BackToTop } from "./back-to-top";

export type FooterKind = "line" | "signoff" | "wordmark";

const ext = "tap -mx-1 px-1 py-1 text-fg-2 underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:text-fg hover:decoration-current";
function Links() {
  return (
    <>
      {links.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className={ext}>{l.label}<span className="sr-only"> (opens in a new tab)</span></a>)}
      <Link href={me.cv} className={ext}>CV</Link>
      <Link href="/privacy" className={ext}>Privacy</Link>
    </>
  );
}
const Top = BackToTop;
const year = 2026;

export function Footer({ kind }: { kind: FooterKind }) {
  if (kind === "line")
    return (
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-6 py-8 text-sm sm:px-12">
        <span className="font-mono text-xs text-muted">© {year} {me.name}</span>
        <span className="flex gap-5"><Links /></span>
        <Top />
      </footer>
    );
  if (kind === "signoff")
    return (
      <footer className="border-t border-line px-6 pb-10 pt-16 sm:px-12">
        <p className="max-w-md text-lg text-fg">Thanks for reading. If something here is close to what you need, I&apos;d like to hear about it.</p>
        <div className="mt-10 grid gap-8 text-sm sm:grid-cols-3">
          <div><p className="font-mono text-xs text-muted">Email</p><a href={`mailto:${me.email}`} className={`mt-2 inline-block ${ext}`}>{me.email}</a></div>
          <div><p className="font-mono text-xs text-muted">Elsewhere</p><p className="mt-2 flex gap-5"><Links /></p></div>
          <div><p className="font-mono text-xs text-muted">Now</p><p className="mt-2 text-fg-2">{me.status}</p></div>
        </div>
        <div className="mt-14 flex items-center justify-between gap-4"><span className="font-mono text-xs text-muted">© {year} {me.name} · {me.school}</span><Top /></div>
      </footer>
    );
  return (
    <footer className="@container overflow-hidden border-t border-line px-6 pt-10 sm:px-12">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-5 text-sm">
        <span className="flex gap-5"><Links /></span>
        <Top />
      </div>
      {/* The name, sized to the column (container units) and sitting on the bottom edge: the last thing on the page is who made it. */}
      <p aria-hidden data-settle className="mt-10 -mb-[0.04em] whitespace-nowrap font-kinetic text-[11.5cqw] font-semibold uppercase leading-[0.86] tracking-[-0.03em] text-fg" style={{ fontVariationSettings: '"wdth" 112' }}>{me.name}</p>
      <span className="sr-only">© {year} {me.name}</span>
    </footer>
  );
}
