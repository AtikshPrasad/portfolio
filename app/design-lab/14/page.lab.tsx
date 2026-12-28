import type { Metadata } from "next";
import { Home } from "@/components/site/home";
import type { ContactKind } from "@/components/site/contact";

export const metadata: Metadata = { title: "Design lab: contact", robots: { index: false } };

const options: { id: ContactKind; n: number; title: string; note: string }[] = [
  { id: "close", n: 1, title: "Close", note: "The page ends on your email address in large type; its underline draws in on hover. Email and Copy buttons below." },
  { id: "brief", n: 2, title: "Brief", note: "'What do you need?' Pick a website, an app or an internship, and the email opens with a matching subject and three short questions. Still no form." },
  { id: "time", n: 3, title: "Local time", note: "A fact sheet: email with copy, my current time in India (so clients abroad know when I'll reply), and what I'm open to." },
];

export default function ContactLab() {
  return (
    <main className="bg-[#111]">
      <header className="absolute inset-x-0 top-0 z-50 flex items-center gap-4 bg-[#111]/85 px-4 py-2 text-xs text-white backdrop-blur">
        <strong>Design lab</strong>
        <span className="text-white/60">Step 14 of 16: Contact, decided: 2, Brief. All three share: buttons press to 97%, the arrow nudges on hover, Copy turns into a drawn tick.</span>
        <nav className="ml-auto hidden gap-3 sm:flex">
          {options.map((o) => <a key={o.id} href={`#${o.id}`} className="underline-offset-4 hover:underline">{o.n}. {o.title}</a>)}
        </nav>
      </header>
      {options.map(({ id, n, title, note }) => (
        <section key={id} id={id} aria-label={`Option ${n}: ${title}`} className="scroll-mt-8 pt-8">
          <div className="flex flex-wrap items-baseline gap-x-3 px-4 pb-3 text-sm text-white">
            <strong>Option {n}: {title}</strong>
            <span className="text-white/65">{note}</span>
          </div>
          <div data-theme="dark" className="bg-bg text-fg"><Home nav="island" hero="lead" cursor="lens" scroll="lead" about="letter-facts" skills="layers-ranked" moment="journey-measure" contact={id} /></div>
        </section>
      ))}
    </main>
  );
}
