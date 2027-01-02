import type { Metadata } from "next";
import Link from "next/link";
import { Bar } from "@/components/site/case-study";
import { Cursor } from "@/components/site/cursor";
import { Footer } from "@/components/site/footer";
import { links } from "@/components/site/about";
import { me, resume } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/resume", "CV of Atiksh Prasad, full-stack and mobile developer", "Experience, projects and skills of Atiksh Prasad, a Computer Science student at VIT Bhopal who builds React Native and Node.js apps. PDF available.", "cv", "CV of Atiksh Prasad");

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section aria-label={title} className="grid gap-6 border-t border-line py-10 md:grid-cols-[12rem_1fr]">
      <h2 className="font-mono text-xs leading-7 text-muted">{title}</h2>
      <div className="grid gap-8">{children}</div>
    </section>
  );
}

const Points = ({ items }: { items: string[] }) => (
  <ul className="mt-3 grid max-w-[70ch] gap-2 text-fg-2">
    {items.map((p) => <li key={p} className="relative pl-4 before:absolute before:top-[0.7em] before:left-0 before:size-1 before:rounded-full before:bg-[var(--line-strong)]">{p}</li>)}
  </ul>
);

export default function Resume() {
  return (
    <main data-home>
      <Cursor kind="lens" />
      <div className="mx-auto max-w-5xl px-6 pt-8 pb-16 sm:px-12">
        <Bar />
        <p className="mt-16 font-mono text-xs text-accent">CV</p>
        <h1 className="mt-3 font-kinetic text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.95] tracking-[-0.02em]">{me.name}</h1>
        <p className="mt-6 max-w-[65ch] text-lg text-fg-2">{resume.summary}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
          <a href={me.cvPdf} download="Atiksh-Prasad-CV.pdf" className="tap inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 font-medium text-bg transition-[opacity,transform,font-weight] duration-150 hover:opacity-90 active:scale-[0.97] active:font-semibold">Download PDF <span aria-hidden>↓</span></a>
          <a href={`mailto:${me.email}`} className="tap py-1 text-fg-2 underline decoration-[var(--line-strong)] underline-offset-4 hover:text-fg hover:decoration-current">{me.email}</a>
          {links.map((l) => <a key={l.label} href={l.href} className="tap py-1 text-fg-2 underline decoration-[var(--line-strong)] underline-offset-4 hover:text-fg hover:decoration-current">{l.label}</a>)}
        </div>

        <div className="mt-16">
          <Block title="Experience">
            {resume.experience.map((j) => (
              <article key={j.org}>
                <h3 className="text-xl text-fg">{j.role}, {j.org}</h3>
                <p className="mt-1 font-mono text-xs text-muted tabular-nums">{j.when}</p>
                <Points items={j.points} />
              </article>
            ))}
          </Block>
          <Block title="Projects">
            {resume.projects.map((p) => (
              <article key={p.name}>
                <h3 className="text-xl text-fg">
                  {p.slug ? <Link href={`/work/${p.slug}`} className="tap underline decoration-accent decoration-2 underline-offset-4">{p.name}</Link> : p.name}
                  <span className="text-fg-2">, {p.line}</span>
                </h3>
                {p.stack && <p className="mt-1 font-mono text-xs text-muted">{p.stack}</p>}
                <Points items={p.points} />
              </article>
            ))}
          </Block>
          <Block title="Skills">
            <dl className="grid gap-3">
              {resume.skills.map(([k, v]) => (
                <div key={k} className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-4">
                  <dt className="font-mono text-xs leading-6 text-muted">{k}</dt>
                  <dd className="text-fg-2">{v}</dd>
                </div>
              ))}
            </dl>
          </Block>
          <Block title="Leadership">
            <ul className="grid gap-2 text-fg-2">{resume.campus.map((c) => <li key={c}>{c}</li>)}</ul>
          </Block>
          <Block title="Education">
            <p className="text-fg">{resume.education.degree}<br /><span className="text-fg-2">{resume.education.school}, {resume.education.when}, {resume.education.grade}</span></p>
          </Block>
        </div>
      </div>
      <Footer kind="wordmark" />
    </main>
  );
}
