import type { Metadata } from "next";
import Link from "next/link";
import { Bar } from "@/components/site/case-study";
import { cases } from "@/lib/content";

export const metadata: Metadata = { title: "Page not found | Atiksh Prasad" };

export default function NotFound() {
  return (
    <main className="mx-auto min-h-[100dvh] max-w-5xl px-6 pt-8 pb-16 sm:px-12">
      <Bar />
      <p className="mt-16 font-mono text-xs text-accent">404</p>
      <h1 className="mt-3 font-kinetic text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.95] tracking-[-0.02em]">Page not found</h1>
      <p className="mt-6 max-w-[65ch] text-lg text-fg-2">The link may be old or mistyped. The <Link href="/" className="text-fg underline decoration-accent decoration-2 underline-offset-4">home page</Link> has everything, or go straight to a project:</p>
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-lg">
        {cases.map((c) => <li key={c.slug}><Link href={`/work/${c.slug}`} className="tap text-fg underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-current">{c.name}</Link></li>)}
      </ul>
    </main>
  );
}
