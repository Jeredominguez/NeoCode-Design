"use client";

import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import RevealLine from "@/components/ui/RevealLine";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div className={`mx-auto max-w-2xl ${align === "center" ? "text-center" : "text-left"}`}>
      <Reveal y={16}>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-neo-cyan">
          <span className="h-1.5 w-1.5 rounded-full bg-neo-cyan shadow-[0_0_10px_var(--color-neo-cyan)]" />
          {eyebrow}
        </span>
      </Reveal>
      <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
        <RevealLine delay={0.08}>{title}</RevealLine>
      </h2>
      {description && (
        <Reveal delay={0.2} y={16}>
          <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
