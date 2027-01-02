// Step 10: three ways to tell "who is this" using only facts from CONTENT.md.
export type AboutKind = "letter" | "timeline" | "facts" | "letter-facts" | "letter-timeline";

export const links = [
  { href: "https://github.com/AtikshPrasad", label: "GitHub" },
  { href: "https://www.linkedin.com/in/atiksh-prasad", label: "LinkedIn" },
];

function Elsewhere({ className = "" }: { className?: string }) {
  return (
    <p className={`flex gap-5 text-sm ${className}`}>
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="tap text-fg underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:decoration-current">
          {l.label}<span className="sr-only"> (opens in a new tab)</span>
        </a>
      ))}
    </p>
  );
}

const A = ({ children }: { children: string }) => <span className="text-accent">{children}</span>;

/* Option 1: a short first-person letter */
function Letter({ links = true }: { links?: boolean }) {
  return (
    <div className="mt-4 max-w-lg space-y-4 text-lg leading-relaxed text-fg-2">
      <p>I&apos;m a Computer Science student at VIT Bhopal (2024 – 2028). I build the whole thing: the screens people use, and the server and database behind them.</p>
      <p>At Agro Trace I was the main developer of a farm ERP that is now <A>in production</A>, and I worked with the farm staff directly to get it right. BVConnect, an event networking app I built, is <A>live</A> on the App Store and Google Play.</p>
      <p>Before that I spent eight months on partnerships at Collab Junction, working with organisations including ASUS and Deloitte. On campus I lead the AI Club.</p>
      <p className="text-fg">Right now I&apos;m taking on <A>freelance projects</A> and looking for an <A>internship</A>.</p>
      {links && <Elsewhere className="pt-2" />}
    </div>
  );
}

/* Option 2: Now / Before timeline */
const steps = [
  { when: "2024", what: "Started B.Tech in Computer Science at VIT Bhopal" },
  { when: "Aug 2024", what: "Partnerships intern at Collab Junction, with organisations including ASUS and Deloitte" },
  { when: "Dec 2025", what: "Software development intern at Agro Trace: main developer of the farm ERP, now in production" },
  { when: "Now", what: "BVConnect is live on both stores. Leading the AI Club. Open to freelance projects and internships", now: true },
  { when: "2028", what: "Graduating" },
];

function Timeline({ intro = true }: { intro?: boolean }) {
  return (
    <div className="mt-4">
      {intro && <p className="max-w-lg text-lg leading-relaxed text-fg-2">I build websites and apps from the screen to the database. Here&apos;s how I got here.</p>}
      <ol className="relative mt-8 max-w-lg border-l border-line">
        {steps.map((s) => (
          <li key={s.when} className="group relative grid grid-cols-[5.5rem_1fr] gap-x-4 py-3 pl-6">
            <span aria-hidden className={`absolute -left-[4.5px] top-[1.15rem] size-2 rounded-full ${s.now ? "bg-ok" : "border border-[var(--line-strong)] bg-bg transition-colors group-hover:bg-accent"}`} />
            <span className={`font-mono text-xs leading-6 transition-colors ${s.now ? "text-fg" : "text-muted group-hover:text-accent"}`}>{s.when}</span>
            <span className={s.now ? "text-fg" : "text-fg-2"}>{s.what}</span>
          </li>
        ))}
      </ol>
      <Elsewhere className="mt-6" />
    </div>
  );
}

/* Option 3: a fact sheet */
const facts: [string, React.ReactNode][] = [
  ["Studying", "B.Tech in Computer Science, VIT Bhopal, 2024 – 2028 · CGPA 8.34"],
  ["Shipped", <>BVConnect, <A>live</A> on the App Store and Google Play · Agro Trace farm ERP, <A>in production</A></>],
  ["Worked at", "Agro Trace, software development (Dec 2025 – Jul 2026) · Collab Junction, partnerships (Aug 2024 – Mar 2025)"],
  ["Leading", "The AI Club at VIT Bhopal"],
  ["Writes", "TypeScript, JavaScript and Python; React Native, React, Node.js, Express; PostgreSQL and MySQL"],
  ["Open to", <><A>Freelance projects</A> and <A>internships</A></>],
];

function Facts({ intro = true }: { intro?: boolean }) {
  return (
    <div className="mt-4">
      {intro && <p className="max-w-lg text-lg leading-relaxed text-fg-2">I build websites and apps from the screen to the database. The short version:</p>}
      <dl className="mt-6 max-w-xl border-t border-line">
        {facts.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-b border-line py-3 transition-colors hover:bg-[var(--surface)] sm:grid-cols-[8rem_1fr]">
            <dt className="pl-1 font-mono text-xs leading-6 text-muted">{k}</dt>
            <dd className="text-fg-2">{v}</dd>
          </div>
        ))}
      </dl>
      <Elsewhere className="mt-6" />
    </div>
  );
}

export function About({ kind }: { kind: AboutKind }) {
  if (kind === "letter-facts") return <><Letter links={false} /><div className="mt-8"><Facts intro={false} /></div></>;
  if (kind === "letter-timeline") return <><Letter links={false} /><div className="mt-4"><Timeline intro={false} /></div></>;
  return kind === "letter" ? <Letter /> : kind === "timeline" ? <Timeline /> : <Facts />;
}
