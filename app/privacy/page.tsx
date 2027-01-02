import type { Metadata } from "next";
import { AnalyticsSetting } from "@/components/site/analytics";
import { Bar } from "@/components/site/case-study";
import { Footer } from "@/components/site/footer";
import { me } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/privacy", "Privacy | Atiksh Prasad", "What this portfolio stores, when Google Analytics runs, and how to turn it off.", "home", "Atiksh Prasad");

const a = "text-fg underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-current";

export default function Privacy() {
  return (
    <main>
      <div className="mx-auto max-w-5xl px-6 pt-8 pb-16 sm:px-12">
        <Bar />
        <h1 className="mt-16 font-kinetic text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.95] tracking-[-0.02em]">Privacy</h1>
        <div className="mt-10 grid max-w-[65ch] gap-10 text-lg leading-relaxed text-fg-2">
          <section>
            <h2 className="text-xl text-fg">Google Analytics, only if you allow it</h2>
            <p className="mt-3">If you say yes, Google Analytics sets cookies and tells me which pages are visited, roughly where visitors are, what device they use, and whether they click my email, {me.whatsapp && "my WhatsApp button, "}my CV or a project link. I use it to see whether this site is useful. Advertising features are off.</p>
            <p className="mt-3">If you say no, or don&apos;t answer, nothing is sent to Google. Google explains <a className={a} href="https://policies.google.com/technologies/partner-sites">how it uses this data</a>.</p>
            <AnalyticsSetting />
          </section>
          <section>
            <h2 className="text-xl text-fg">What stays in your browser</h2>
            <p className="mt-3">Your light or dark choice, your analytics answer, and whether the opening animation has played. None of it is sent to me.</p>
          </section>
          <section>
            <h2 className="text-xl text-fg">Hosting and email</h2>
            <p className="mt-3">Cloudflare hosts this site and handles basic connection details, such as your IP address, to deliver and protect it. There are no forms here. If you email me, your message goes to my Gmail inbox.{me.whatsapp && " If you message me on WhatsApp, WhatsApp handles that chat under its own privacy policy."}</p>
            <p className="mt-3">Questions: <a className={a} href={`mailto:${me.email}`}>{me.email}</a></p>
          </section>
          <p className="font-mono text-xs text-muted">Updated 2 January 2027</p>
        </div>
      </div>
      <Footer kind="wordmark" />
    </main>
  );
}
