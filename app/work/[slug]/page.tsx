import type { Metadata } from "next";
import { CaseStudy } from "@/components/site/case-study";
import { Cursor } from "@/components/site/cursor";
import { Footer } from "@/components/site/footer";
import { cases } from "@/lib/content";

export const dynamicParams = false; // only the three real projects; anything else is a 404

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = cases.find((x) => x.slug === slug)!;
  return { title: `${c.name}, a case study by Atiksh Prasad`, description: c.line };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <main data-home>
      <Cursor kind="lens" />
      <CaseStudy slug={slug} layout="split" />
      <Footer kind="wordmark" />
    </main>
  );
}
