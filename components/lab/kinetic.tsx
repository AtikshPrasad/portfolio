"use client";
import { motion } from "motion/react";
import { useRef } from "react";
import { featured, me } from "@/lib/content";

const tilts = [-7, 5, -3];
// Phones stack the cards in a column; from md up they are scattered to be thrown around.
const spots = ["md:left-[6%] md:top-[62%]", "md:left-[38%] md:top-[74%]", "md:right-[6%] md:top-[60%]"];
const fills = ["bg-[#2142ff] text-white", "bg-[#e5ff3a] text-[#0b0b0c]", "bg-[#0b0b0c] text-[#f4f2ec]"];

export { KineticName as Name } from "@/components/site/kinetic-name";
import { KineticName as Name } from "@/components/site/kinetic-name";

export function Kinetic() {
  const area = useRef<HTMLDivElement>(null);
  return (
    <div ref={area} className="relative min-h-[100dvh] overflow-hidden bg-[#f4f2ec] px-6 pb-10 pt-20 text-[#0b0b0c] sm:px-12">
      <div className="flex items-center justify-between">
        <span className="rounded-full border-2 border-[#0b0b0c] px-3 py-1 text-sm font-semibold">{me.role}</span>
        <span className="flex items-center gap-2 text-sm font-semibold">
          <span className="size-2.5 rounded-full bg-[#2142ff]" /> {me.status}
        </span>
      </div>
      <div className="mt-10"><Name /></div>
      <p className="mb-8 mt-4 max-w-md text-lg">Drag the projects around. They were built to be handled.</p>

      {featured.map((p, i) => (
        <motion.div
          key={p.name}
          drag
          dragConstraints={area}
          dragElastic={0.2}
          whileDrag={{ scale: 1.06, rotate: 0 }}
          initial={{ opacity: 0, y: 60, rotate: tilts[i] * 3 }}
          whileInView={{ opacity: 1, y: 0, rotate: tilts[i] }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.3 + i * 0.12 }}
          className={`relative mb-4 md:absolute md:mb-0 ${spots[i]} w-64 cursor-grab touch-none select-none rounded-2xl p-5 shadow-[0_12px_30px_-12px_rgba(0,0,0,.35)] active:cursor-grabbing ${fills[i]}`}
        >
          <span className="font-mono text-xs opacity-70">0{i + 1}</span>
          <p className="mt-1 font-kinetic text-2xl font-bold leading-tight">{p.name}</p>
          <p className="mt-2 text-sm opacity-80">{p.line}</p>
          <p className="mt-3 font-mono text-[11px] opacity-70">{p.stack}</p>
        </motion.div>
      ))}
    </div>
  );
}
