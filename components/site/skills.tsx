"use client";
import { useState } from "react";
import { builtWith, layers } from "@/lib/content";

export type SkillsKind = "ranked" | "layers" | "matrix" | "layers-matrix" | "layers-ranked";

// Every skill used in at least one shipped project, most-used first.
const ranked = [...new Set(builtWith.flatMap((p) => p.stack))]
  .map((s) => ({ skill: s, in: builtWith.filter((p) => p.stack.includes(s)) }))
  .sort((a, b) => b.in.length - a.in.length);

/* Option 1: ranked list with thin bars, counted from the projects */
function Ranked() {
  return (
    <div className="mt-6 max-w-xl">
      <p className="text-fg-2">Counted from what I&apos;ve shipped: how many of my four projects used each one.</p>
      <ol className="mt-6 space-y-3">
        {ranked.map((r) => (
          <li key={r.skill} className="grid grid-cols-[9rem_1fr] items-center gap-x-4 sm:grid-cols-[10rem_1fr_8.5rem]">
            <span className="text-fg">{r.skill}</span>
            <span className="relative h-1.5 overflow-hidden rounded-full bg-[var(--line)]">
              <span className="skill-bar absolute inset-0 origin-left rounded-full bg-accent" style={{ transform: `scaleX(${r.in.length / builtWith.length})` }} />
            </span>
            <span className="col-span-2 mt-0.5 font-mono text-xs text-muted sm:col-span-1 sm:mt-0 sm:text-right">{r.in.map((p) => p.short).join(" · ")}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* Option 2: the layers of a product */
function Layers() {
  return (
    <div className="mt-6 max-w-xl">
      <p className="text-fg-2">I work on every layer of a product, so you don&apos;t need three people.</p>
      <div className="mt-6 border-t border-line">
        {layers.map((l, i) => (
          <div key={l.name} className="group grid gap-x-6 border-b border-line py-5 transition-colors hover:bg-[var(--surface)] sm:grid-cols-[9rem_1fr]">
            <div className="pl-1">
              <p className="font-mono text-xs text-muted transition-colors group-hover:text-accent">0{i + 1}</p>
              <p className="mt-1 text-lg font-medium text-fg">{l.name}</p>
              <p className="text-sm text-muted">{l.note}</p>
            </div>
            <ul className="mt-3 flex flex-wrap content-start gap-2 sm:mt-1">
              {l.skills.map((s) => <li key={s} className="rounded-md border border-line px-2.5 py-1 text-sm text-fg-2">{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Option 3: skill × project matrix */
function Matrix() {
  const [col, setCol] = useState<number | null>(null);
  return (
    <div className="mt-6 max-w-xl">
      <p className="text-fg-2">Which project used what. Point at a project to see its stack.</p>
      <table className="mt-6 w-full border-collapse text-sm" onPointerLeave={() => setCol(null)}>
        <thead>
          <tr>
            <th className="w-[45%] py-2 text-left font-normal"><span className="sr-only">Skill</span></th>
            {builtWith.map((p, i) => (
              <th key={p.name} scope="col" className="py-2 font-mono text-xs font-normal">
                <button type="button" onPointerEnter={() => setCol(i)} onFocus={() => setCol(i)} onBlur={() => setCol(null)} className={`transition-colors ${col === i ? "text-accent" : "text-muted"}`}>
                  <abbr title={p.name} className="no-underline">{p.short}</abbr>
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ranked.map((r) => {
            const lit = col === null || r.in.includes(builtWith[col]);
            return (
              <tr key={r.skill} className="border-t border-line transition-colors duration-200" style={{ color: lit ? "var(--fg)" : "var(--muted)" }}>
                <th scope="row" className="py-2 text-left font-normal">{r.skill}</th>
                {builtWith.map((p, i) => {
                  const has = p.stack.includes(r.skill);
                  return (
                    <td key={p.name} className="py-2 text-center">
                      <span aria-hidden className={`inline-block size-2 rounded-full transition-[background-color,transform] duration-200 ${has ? (col === i ? "scale-150 bg-accent" : "bg-fg") : "bg-[var(--line)]"}`} />
                      <span className="sr-only">{has ? "used" : "not used"}</span>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function Skills({ kind }: { kind: SkillsKind }) {
  if (kind === "layers-matrix") return <><Layers /><div className="mt-12"><Matrix /></div></>;
  if (kind === "layers-ranked") return <><Layers /><div className="mt-12"><Ranked /></div></>;
  return kind === "ranked" ? <Ranked /> : kind === "layers" ? <Layers /> : <Matrix />;
}
