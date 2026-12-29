"use client";
import { useState } from "react";
import { me } from "@/lib/content";

export function CopyEmail({ className = "" }: { className?: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(me.email); setDone(true); setTimeout(() => setDone(false), 1600); } catch {}
  };
  return (
    <button type="button" data-track="email_copy" onClick={copy} className={`font-mono text-xs text-muted transition-colors duration-150 hover:text-fg ${className}`}>
      <span aria-live="polite">{done ? "Copied" : "Copy email"}</span>
    </button>
  );
}
