import Link from "next/link";
import { agroTrace, me, offers } from "@/lib/content";
import { CopyEmail } from "./copy-email";
import { KineticName } from "./kinetic-name";
import { ThemeSwitch } from "./theme-switch";
import { CommandMenu, Dock, PanelNav } from "./nav";
import { About, type AboutKind } from "./about";
import { Cursor, type CursorKind } from "./cursor";
import { Moment, type MomentKind } from "./moments";
import { Footer, type FooterKind } from "./footer";
import { ContactSection, CopyButton, EmailButton, WhatsAppButton, type ContactKind } from "./contact";
import { Skills, type SkillsKind } from "./skills";
import { SectionMotion, type SectionMotionKind } from "./section-motion";
import { PanelLight, ProofList, RollingOffer, Statement } from "./hero-bits";
import { Island, Rail, Tabs } from "./nav-motion";
import { WorkIndex } from "./work-index";

export type NavKind = "panel" | "dock" | "menu" | "rail" | "island" | "tabs" | "none";
// "lead" is the Step 7 choice: the statement plus the proof line.
export type HeroKind = "plain" | "proof" | "roll" | "statement" | "lead";

const mailto = `mailto:${me.email}?subject=${encodeURIComponent("Project enquiry")}`;

export function Primary({ children = "Email me" }: { children?: string }) {
  return <EmailButton href={mailto}>{children}</EmailButton>; // Step 14: same press and arrow everywhere
}

export function TopRow({ extra }: { extra?: React.ReactNode }) {
  return (
    <div data-reveal className="flex items-center justify-between gap-4 text-sm text-fg-2">
      <span>{me.role}</span>
      <span className="flex items-center gap-5">
        {extra}
        <Link href={me.cv} className="tap -mx-1 px-1 py-1 underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-current">CV</Link>
        <span className="hidden items-center gap-2 sm:flex"><span className="size-2 rounded-full bg-ok" />Available</span>
        <ThemeSwitch style="circle" />
      </span>
    </div>
  );
}

export function Label({ children }: { children: string }) {
  return <h2 className="font-mono text-xs font-normal text-muted">{children}</h2>;
}

export function Contact() {
  return (
    <section aria-label="Contact" className="border-t border-line px-6 py-24 sm:px-12">
      <Label>Contact</Label>
      <h2 className="mt-3 max-w-3xl font-kinetic text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.02em]">Tell me what you need built.</h2>
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <Primary />
        <span className="font-mono text-sm text-fg-2">{me.email}</span>
        <CopyEmail />
      </div>
    </section>
  );
}

// Step 4 (DESIGN.md): name, offer and email pinned on the left; the work and the rest scroll on the right.
export function Home({ nav = "none", hero = "plain", cursor, scroll, about, skills = "ranked", moment, contact, footer }: { nav?: NavKind; hero?: HeroKind; cursor?: CursorKind; scroll?: SectionMotionKind; about?: AboutKind; skills?: SkillsKind; moment?: MomentKind; contact?: ContactKind; footer?: FooterKind }) {
  return (
    <div data-home className="relative grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {cursor && <Cursor kind={cursor} />}
      {scroll && <SectionMotion kind={scroll} />}
      <aside className="relative isolate flex flex-col border-line px-6 pb-10 pt-8 sm:px-12 lg:sticky lg:top-0 lg:h-[100dvh] lg:border-r">
        {hero === "proof" && <PanelLight />}
        <TopRow extra={nav === "menu" ? <CommandMenu /> : undefined} />
        <div className="mt-16 lg:my-auto">
          <KineticName as="h1" className="text-[clamp(3rem,7vw,7rem)]" />
          {hero === "roll" ? <RollingOffer /> : hero === "statement" || hero === "lead" ? <Statement /> : <p data-reveal className="mt-6 max-w-md text-xl leading-snug text-fg">{me.offer}</p>}
          <div data-reveal className="mt-8 flex flex-wrap items-center gap-5">
            {contact ? <><EmailButton /><WhatsAppButton /><CopyButton /></> : <><Primary /><CopyEmail /></>}
          </div>
          {(hero === "proof" || hero === "lead") && <ProofList />}
          {nav === "panel" && <PanelNav />}
        </div>
        <p data-reveal className="mt-10 font-mono text-xs text-muted">{me.school} · {me.status}</p>
      </aside>

      <div data-reveal>
        {nav === "rail" && <Rail />}
        {nav === "island" && <Island />}
        {nav === "tabs" && <Tabs />}
        <section data-section="work" aria-label="Work" className="px-6 pt-8 sm:px-12 lg:pt-24">
          <Label>Work</Label>
          <WorkIndex />
        </section>

        <section data-section="experience" aria-label="Experience" className="px-6 py-20 sm:px-12">
          <Label>Experience</Label>
          <h3 className="mt-3 text-xl font-medium">{agroTrace.role}</h3>
          <p className="mt-1 font-mono text-xs text-muted">{agroTrace.when}</p>
          <p className="mt-4 max-w-lg text-fg-2">{agroTrace.line}</p>
        </section>

        <section data-section="build" aria-label="What I build" className="border-t border-line px-6 py-20 sm:px-12">
          <Label>What I build</Label>
          <dl className="mt-6 space-y-8">
            {offers.map((o) => (
              <div key={o.title}>
                <dt className="text-xl font-medium">{o.title}</dt>
                <dd className="mt-2 max-w-lg text-fg-2">{o.line}<span className="mt-1.5 block font-mono text-xs text-muted">{o.proof}</span></dd>
              </div>
            ))}
          </dl>
          {moment === "stack" && <Moment kind="stack" />}
          {moment?.endsWith("measure") && <Moment kind="measure" />}
        </section>

        <section data-section="skills" aria-label="Skills" className="border-t border-line px-6 py-20 sm:px-12">
          <Label>Skills</Label>
          <Skills kind={skills} />
        </section>

        <section data-section="about" aria-label="About" className="border-t border-line px-6 py-20 sm:px-12">
          <Label>About</Label>
          {about ? <About kind={about} /> : <p className="mt-3 max-w-lg text-fg-2">Computer Science student at VIT Bhopal (2024 – 2028). I lead the campus AI Club and build apps from the database to the screen.</p>}
          {moment?.startsWith("journey") && <Moment kind="journey" />}
        </section>
        {/* On phones the pinned panel scrolls away, so contact repeats at the end. */}
        <div data-nav="contact">{contact ? <ContactSection kind={contact} /> : <div className="lg:hidden"><Contact /></div>}</div>
        {footer && <Footer kind={footer} />}
        {nav === "dock" && <Dock />}
      </div>
    </div>
  );
}

