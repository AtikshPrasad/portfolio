import Image from "next/image";
import Link from "next/link";
import { TitleMorph } from "./title-morph";
import { cases, type Case } from "@/lib/content";
import { webp } from "@/lib/webp";
import { WhatsAppButton } from "./contact";
import { DemoFrame } from "./demo-frame";
import { Label, Primary } from "./home";
import { ThemeSwitch } from "./theme-switch";

export type CaseLayout = "doc" | "split" | "demo";

export function Bar() {
  return (
    <div className="flex items-center justify-between gap-4 text-sm text-fg-2">
      <Link href="/" className="tap py-1 underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-current">← Atiksh Prasad</Link>
      <ThemeSwitch style="circle" />
    </div>
  );
}

function Facts({ c }: { c: Case }) {
  const rows: [string, string][] = [["Role", c.role], ["Built with", c.stack.join(", ")], ...(c.status ? [["Status", c.status] as [string, string]] : [])];
  return (
    <dl className="border-t border-line">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-b border-line py-3">
          <dt className="font-mono text-xs leading-6 text-muted">{k}</dt>
          <dd className={k === "Status" ? "text-fg" : "text-fg-2"}>{k === "Status" && <span aria-hidden className="mr-2 inline-block size-1.5 -translate-y-0.5 rounded-full bg-ok" />}{v}</dd>
        </div>
      ))}
      {c.links && (
        <div className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-b border-line py-3">
          <dt className="font-mono text-xs leading-6 text-muted">Get it</dt>
          <dd className="flex flex-wrap gap-x-5">
            {c.links.map((l) => <a key={l.href} href={l.href} className="tap py-0.5 text-fg underline decoration-accent decoration-2 underline-offset-4 hover:decoration-current">{l.label}</a>)}
          </dd>
        </div>
      )}
    </dl>
  );
}

function Story({ c }: { c: Case }) {
  return (
    <div className="space-y-10">
      {c.problem && <section><Label>The problem</Label><p className="mt-3 max-w-xl text-lg leading-relaxed text-fg-2">{c.problem}</p></section>}
      <section><Label>What I built</Label><p className="mt-3 max-w-xl text-lg leading-relaxed text-fg-2">{c.built}{c.note && <> {c.note}</>}</p></section>
    </div>
  );
}

function Media({ c }: { c: Case }) {
  return (
    <div className="space-y-8">
      {c.demo && <DemoFrame src={c.demo} name={c.name} kind={c.kind} poster={c.cover} />}
      {c.screens && (
        <div className="grid grid-cols-2 gap-4">
          {c.screens.map((s, i) => <img key={s} {...webp(s, [660, 1320])} sizes="(min-width: 1024px) 400px, 50vw" alt={`${c.name} screen ${i + 1}: ${i === 0 ? "the events list" : "an event's schedule"}`} width={1320} height={2868} loading="lazy" className="h-auto w-full rounded-2xl border border-line" />)}
        </div>
      )}
      {c.cover && !c.demo && <Image src={c.cover} alt="" width={1920} height={1080} className="rounded-xl border border-line" />}
    </div>
  );
}

function Next({ c }: { c: Case }) {
  const n = cases[(cases.findIndex((x) => x.slug === c.slug) + 1) % cases.length];
  return (
    <div className="mt-20 grid gap-10 border-t border-line pt-10 sm:grid-cols-2">
      <div>
        <p className="text-xl text-fg">Want something like this for your business?</p>
        <div className="mt-5 flex flex-wrap items-center gap-3"><Primary>Email me about it</Primary><WhatsAppButton text={`Hi Atiksh, I saw ${c.name} on your website.\n\nWhat I need: \nWhen I need it by: \n`} /></div>
      </div>
      <Link href={`/work/${n.slug}`} className="group sm:text-right">
        <span className="font-mono text-xs text-muted">Next project</span>
        <span className="mt-1 block font-kinetic text-3xl font-semibold transition-colors group-hover:text-accent"><span data-vtn><TitleMorph name={`t-${n.slug}`} text={n.name} /></span> →</span>
      </Link>
    </div>
  );
}

const Title = ({ c, size = "text-[clamp(2.5rem,6vw,5rem)]" }: { c: Case; size?: string }) => (
  <>
    <p className="font-mono text-xs text-accent">{c.kind}</p>
    <h1 className={`mt-3 w-fit font-kinetic font-semibold leading-[0.95] tracking-[-0.02em] ${size}`}><TitleMorph name={`t-${c.slug}`} text={c.name} /></h1>
    <p className="mt-4 max-w-xl text-xl leading-snug text-fg-2">{c.line}</p>
  </>
);

/* Option 1: a long read, one column */
function Doc({ c }: { c: Case }) {
  return (
    <article className="mx-auto max-w-3xl px-6 py-8 sm:px-12">
      <Bar />
      <header className="mt-16"><Title c={c} /></header>
      <div className="mt-10"><Facts c={c} /></div>
      <div className="mt-12"><Media c={c} /></div>
      <div className="mt-14"><Story c={c} /></div>
      <Next c={c} />
    </article>
  );
}

/* Option 2: same split as the home page; facts pinned left, the work scrolls right */
function Split({ c }: { c: Case }) {
  return (
    <article className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <aside className="flex flex-col border-line px-6 py-8 sm:px-12 lg:sticky lg:top-0 lg:h-[100dvh] lg:border-r">
        <Bar />
        <div className="mt-16 lg:my-auto">
          <Title c={c} size="text-[clamp(2.5rem,5vw,4.5rem)]" />
          <div className="mt-8"><Facts c={c} /></div>
        </div>
      </aside>
      <div className="px-6 py-8 sm:px-12 lg:py-24">
        <Media c={c} />
        <div className="mt-16"><Story c={c} /></div>
        <Next c={c} />
      </div>
    </article>
  );
}

/* Option 3: the demo leads */
function DemoFirst({ c }: { c: Case }) {
  return (
    <article className="mx-auto max-w-6xl px-6 py-8 sm:px-12">
      <Bar />
      <header className="mt-14 text-center [&_p]:mx-auto"><Title c={c} size="text-[clamp(2.25rem,4.5vw,4rem)]" /></header>
      <div className="mx-auto mt-10 max-w-4xl"><Media c={c} /></div>
      <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_minmax(0,24rem)]">
        <Story c={c} />
        <Facts c={c} />
      </div>
      <Next c={c} />
    </article>
  );
}

export function CaseStudy({ slug, layout }: { slug: string; layout: CaseLayout }) {
  const c = cases.find((x) => x.slug === slug)!;
  return layout === "doc" ? <Doc c={c} /> : layout === "split" ? <Split c={c} /> : <DemoFirst c={c} />;
}
