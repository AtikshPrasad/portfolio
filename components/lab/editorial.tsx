"use client";
import { motion } from "motion/react";
import { featured, me } from "@/lib/content";

const ease = [0.23, 1, 0.32, 1] as const;

// A masked line: the words rise out of their own baseline.
function Line({ children, i, className = "" }: { children: React.ReactNode; i: number; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className={`block ${className}`}
        variants={{ hide: { y: "105%" }, show: { y: 0, transition: { duration: 0.9, ease, delay: 0.15 + i * 0.09 } } }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Editorial() {
  return (
    <div className="relative flex min-h-[100dvh] flex-col bg-[#f5f1e8] px-6 pb-10 pt-20 text-[#0b0b0c] sm:px-12">
      <div className="flex items-baseline justify-between border-b border-[#0b0b0c]/15 pb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#555]">
        <span>{me.school}</span>
        <span className="hidden sm:inline">Portfolio, 2026</span>
        <span>{me.status}</span>
      </div>

      {/* The heading watches the viewport; its clipped lines can't, being hidden. */}
      <motion.h2 initial="hide" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="mt-8 font-serif text-[clamp(4rem,15vw,15rem)] leading-[0.86] tracking-[-0.03em]">
        <Line i={0}>Atiksh</Line>
        <Line i={1} className="pl-[12vw] italic">
          Prasad<span className="text-[#d4193c]">.</span>
        </Line>
      </motion.h2>

      <div className="mt-auto grid gap-10 pt-14 md:grid-cols-[1fr_1.4fr]">
        <motion.p
          className="max-w-sm text-lg leading-relaxed text-[#333]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          I build full-stack web and mobile apps: React Native, Node.js, PostgreSQL, from the schema to the last pixel. A CSE student at VIT Bhopal shipping real products for real clients.
        </motion.p>
        <ol>
          {featured.map((p, i) => (
            <motion.li
              key={p.name}
              className="group border-t border-[#0b0b0c]/15 last:border-b"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease, delay: 0.55 + i * 0.07 }}
            >
              <a href="#" className="flex items-baseline gap-5 py-4">
                <span className="font-mono text-xs text-[#d4193c]">0{i + 1}</span>
                <span className="font-serif text-3xl transition-transform duration-300 ease-out group-hover:translate-x-2 sm:text-4xl">{p.name}</span>
                <span className="ml-auto hidden text-right sm:block"><span className="block text-sm text-[#333]">{p.line}</span><span className="block font-mono text-[11px] text-[#666]">{p.stack}</span></span>
              </a>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}
