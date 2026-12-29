"use client";
import { useState } from "react";
import { webp } from "@/lib/webp";

// The live demo is several MB, so it loads only when asked: the page stays fast until someone wants to try it.
export function DemoFrame({ src, name, kind, poster }: { src: string; name: string; kind: "Mobile app" | "Web app"; poster?: string }) {
  const [on, setOn] = useState(false);
  const phone = kind === "Mobile app";
  return (
    <figure className={phone ? "mx-auto w-full max-w-[380px]" : "w-full"}>
      <div className={`relative overflow-hidden border border-line bg-surface ${phone ? "aspect-[9/19] rounded-[2.25rem] p-2" : "aspect-[16/10] rounded-xl"}`}>
        {on ? (
          <iframe src={src} title={`${name}, live demo`} className={`size-full bg-bg ${phone ? "rounded-[1.75rem]" : ""}`} />
        ) : (
          <button type="button" data-track="demo_open" onClick={() => setOn(true)} className={`group relative grid size-full place-items-center overflow-hidden ${phone ? "rounded-[1.75rem]" : ""}`}>
            {poster && <img {...webp(poster, [960, 1920])} sizes={phone ? "548px" : "(min-width: 1024px) 900px, 100vw"} fetchPriority="high" alt="" className={`absolute inset-0 size-full object-cover opacity-60 ${phone ? "object-[72%_center]" : ""} transition-opacity duration-300 group-hover:opacity-40`} />}
            <span className="relative rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg">Try the live demo</span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 font-mono text-xs text-muted">{on ? "The real app, running in your browser with sample data." : "Loads the real app with sample data. Nothing you do is saved."}</figcaption>
    </figure>
  );
}
