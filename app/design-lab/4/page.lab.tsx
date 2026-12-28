import type { Metadata } from "next";
import { KineticName } from "@/components/site/kinetic-name";
import { SpotlightWork } from "@/components/lab/spotlight-work";
import { Contact, Home, Label, Primary, TopRow } from "@/components/site/home";
import { agroTrace, featured, me, offers } from "@/lib/content";

export const metadata: Metadata = { title: "Design lab: layout", robots: { index: false } };

const options = [
  { id: "story", n: 1, title: "One page, in order", note: "Offer, then the work (BVConnect big), what I build, Agro Trace, about, contact. Each project opens its own case-study page. Move the cursor over the cards: their borders light up where it points, and titles lean toward it." },
  { id: "index", n: 2, title: "Pinned contact, work index", note: "Your name, offer and email stay pinned on the left while the work scrolls on the right, as a numbered index. Email is never more than a glance away. Hover a project: it widens, the rest dim, and a preview follows the cursor." },
  { id: "doors", n: 3, title: "Two doors", note: "The first screen asks what the visitor needs, a website or an app, and each door shows its own proof. Case-study details open in place, no extra pages." },
];

/* ---------- Option 1: one page, in order ---------- */
function Story() {
  return (
    <>
      <section className="flex min-h-[100dvh] flex-col px-6 pb-12 pt-8 sm:px-12">
        <TopRow />
        <div className="my-auto py-12">
          <KineticName as="h1" className="text-[clamp(3.5rem,11vw,11rem)]" />
          <p className="mt-8 max-w-2xl text-[clamp(1.25rem,2.2vw,1.75rem)] leading-snug text-fg">{me.offer}</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Primary />
            <a href="#story-work" className="text-sm text-fg-2 underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-current">See the work</a>
          </div>
        </div>
      </section>

      <section id="story-work" aria-label="Work" className="border-t border-line px-6 py-24 sm:px-12">
        <Label>Work</Label>
        <SpotlightWork />
      </section>

      <section aria-label="What I build" className="border-t border-line px-6 py-24 sm:px-12">
        <Label>What I build</Label>
        <div className="mt-8 grid gap-12 md:grid-cols-2">
          {offers.map((o) => (
            <div key={o.title}>
              <h3 className="font-kinetic text-3xl font-semibold">{o.title}</h3>
              <p className="mt-3 max-w-md text-fg-2">{o.line}</p>
              <p className="mt-4 font-mono text-xs text-muted">Proof: {o.proof}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Experience and about" className="grid gap-12 border-t border-line px-6 py-24 sm:px-12 md:grid-cols-2">
        <div>
          <Label>Experience</Label>
          <h3 className="mt-3 text-xl font-medium">{agroTrace.role}</h3>
          <p className="mt-1 font-mono text-xs text-muted">{agroTrace.when}</p>
          <p className="mt-4 max-w-md text-fg-2">{agroTrace.line}</p>
        </div>
        <div>
          <Label>About</Label>
          <p className="mt-3 max-w-md text-fg-2">Computer Science student at VIT Bhopal (2024 – 2028). I lead the campus AI Club and build apps from the database to the screen.</p>
        </div>
      </section>
      <Contact />
    </>
  );
}

/* ---------- Option 3: two doors ---------- */
function Doors() {
  const apps = featured.filter((p) => p.kind.startsWith("Mobile"));
  const web = featured.filter((p) => !p.kind.startsWith("Mobile"));
  const door = "group flex flex-col rounded-2xl border border-line bg-surface p-8 transition-colors duration-200 hover:border-[var(--line-strong)]";
  return (
    <>
      <section className="flex min-h-[100dvh] flex-col px-6 pb-12 pt-8 sm:px-12">
        <TopRow />
        <div className="mt-12">
          <KineticName as="h1" className="text-[clamp(3rem,8vw,8rem)]" />
          <p className="mt-6 max-w-2xl text-xl leading-snug text-fg">{me.offer} What do you need?</p>
        </div>
        <div className="mt-auto grid gap-4 pt-12 md:grid-cols-2">
          {[
            { href: "#doors-web", o: offers[0], cta: "See website work" },
            { href: "#doors-apps", o: offers[1], cta: "See app work" },
          ].map(({ href, o, cta }) => (
            <a key={href} href={href} className={door}>
              <span className="font-kinetic text-[clamp(1.75rem,3.5vw,3rem)] font-semibold leading-none">{o.title.replace(" for small businesses", "").replace(" for startups", "")}</span>
              <span className="mt-1 text-sm text-muted">{o.title.includes("small") ? "for small businesses" : "for startups"}</span>
              <span className="mt-6 max-w-sm text-fg-2">{o.line}</span>
              <span className="mt-8 text-sm text-fg">{cta} <span aria-hidden className="inline-block transition-transform duration-200 group-hover:translate-y-0.5">↓</span></span>
            </a>
          ))}
        </div>
      </section>

      {[
        { id: "doors-apps", title: "Apps", list: apps, extra: agroTrace },
        { id: "doors-web", title: "Websites and web apps", list: web, extra: null },
      ].map(({ id, title, list, extra }) => (
        <section key={id} id={id} aria-label={title} className="border-t border-line px-6 py-24 sm:px-12">
          <Label>{title}</Label>
          <div className="mt-8 space-y-4">
            {id === "doors-web" && (
              <div className="rounded-2xl border border-dashed border-line p-6">
                <h3 className="font-kinetic text-2xl font-semibold">This site</h3>
                <p className="mt-2 text-sm text-muted">Designed and built by me. Speed and accessibility scores are published here once it is live.</p>
              </div>
            )}
            {list.map((p) => (
              <details key={p.slug} className="group rounded-2xl border border-line bg-surface p-6 open:pb-8">
                <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4">
                  <span>
                    <span className="block font-kinetic text-3xl font-semibold">{p.name}</span>
                    <span className="mt-1 block text-sm text-muted">{p.line} · {p.kind}</span>
                  </span>
                  <span aria-hidden className="font-mono text-xs text-muted transition-transform duration-200 group-open:rotate-45">+</span>
                </summary>
                <div className="mt-6 grid gap-6 border-t border-line pt-6 md:grid-cols-3">
                  <p className="text-fg-2 md:col-span-2">{p.result}</p>
                  <p className="font-mono text-xs text-muted">{p.stack}</p>
                </div>
              </details>
            ))}
            {extra && (
              <div className="rounded-2xl border border-line p-6">
                <p className="font-mono text-xs text-muted">{extra.when}</p>
                <h3 className="mt-2 text-xl font-medium">{extra.role}</h3>
                <p className="mt-2 max-w-2xl text-fg-2">{extra.line}</p>
              </div>
            )}
          </div>
        </section>
      ))}

      <section aria-label="About" className="border-t border-line px-6 py-20 sm:px-12">
        <Label>About</Label>
        <p className="mt-3 max-w-xl text-fg-2">Computer Science student at VIT Bhopal (2024 – 2028). I lead the campus AI Club and build apps from the database to the screen.</p>
      </section>
      <Contact />
    </>
  );
}

const views = { story: Story, index: Home, doors: Doors };

export default function LayoutLab() {
  return (
    <main className="bg-[#111]">
      <header className="fixed inset-x-0 top-0 z-50 flex items-center gap-4 bg-[#111]/85 px-4 py-2 text-xs text-white backdrop-blur">
        <strong>Design lab</strong>
        <span className="text-white/60">Step 4 of 16: Layout and structure (decided: option 2, now the real home page)</span>
        <nav className="ml-auto hidden gap-3 sm:flex">
          {options.map((o) => <a key={o.id} href={`#${o.id}`} className="underline-offset-4 hover:underline">{o.n}. {o.title}</a>)}
        </nav>
      </header>
      {options.map(({ id, n, title, note }) => {
        const View = views[id as keyof typeof views];
        return (
          <section key={id} id={id} aria-label={`Option ${n}: ${title}`} className="scroll-mt-8 pt-8">
            <div className="flex flex-wrap items-baseline gap-x-3 px-4 pb-3 text-sm text-white">
              <strong>Option {n}: {title}</strong>
              <span className="text-white/65">{note}</span>
            </div>
            <div data-theme="dark" className="bg-bg text-fg"><View /></div>
          </section>
        );
      })}
    </main>
  );
}
