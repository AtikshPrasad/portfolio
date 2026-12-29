import type { Metadata } from "next";
import { cases, me, type Case } from "./content";

// The one place that knows the site's address (public/_headers also names it, for the PDF).
export const site = "https://atiksh-prasad.pages.dev";

const abs = (path: string) => (path === "/" ? site : site + path);

// Next replaces openGraph as a whole per page, so each page builds its full set here.
export function pageMeta(path: string, title: string, description: string, image: string, alt: string): Metadata {
  const images = [{ url: `/og/${image}.jpg`, width: 1200, height: 630, alt }];
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: me.name, locale: "en_IN", title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

// Edit a page's date when its content really changes: Google only trusts accurate dates, and the host's shallow git clone cannot supply them.
export const pages: { path: string; updated: string }[] = [
  { path: "/", updated: "2026-12-29" },
  { path: "/resume", updated: "2026-12-29" },
  ...cases.map((c) => ({ path: `/work/${c.slug}`, updated: "2026-12-29" })),
  { path: "/privacy", updated: "2026-12-29" },
];
export const sitemapEntries = pages.map((p) => ({ url: abs(p.path), lastModified: p.updated }));

const person = `${site}/#person`;

export const homeLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site}/#website`, url: `${site}/`, name: me.name, inLanguage: "en", publisher: { "@id": person } },
    {
      "@type": "Person", "@id": person, name: me.name, url: `${site}/`, email: `mailto:${me.email}`,
      jobTitle: me.role, description: "Computer Science student at VIT Bhopal who builds full-stack web and mobile apps.",
      affiliation: { "@type": "CollegeOrUniversity", name: "VIT Bhopal University" },
      knowsAbout: ["React Native", "React", "TypeScript", "Node.js", "Express", "PostgreSQL", "MySQL"],
      sameAs: ["https://github.com/AtikshPrasad", "https://www.linkedin.com/in/atiksh-prasad"],
    },
  ],
};

// CreativeWork, not SoftwareApplication: Google's app result requires ratings, and these apps have none to show.
export const caseLd = (c: Case) => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork", name: c.name, headline: c.title, description: c.description, url: abs(`/work/${c.slug}`), image: abs(`/og/${c.slug}.jpg`),
  keywords: c.stack.join(", "), inLanguage: "en",
  creator: { "@type": "Person", "@id": person, name: me.name, url: `${site}/` },
  ...(c.links && { sameAs: c.links.map((l) => l.href) }),
});
