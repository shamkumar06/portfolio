"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { TOOLBOX_GROUPS } from "@/data/portfolio";

export function LabSection() {
  return (
    <section id="lab" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs tracking-[0.14em] text-[var(--ink-subtle)] uppercase">
            Technical Stack &amp; Lab Proficiency
          </span>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
            My Skills
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            The computational frameworks, embedded hardware, design suites, and
            wet-lab protocols I work with across projects.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="editorial-card mt-10 rounded-3xl p-6 sm:p-8"
        >
          <div className="flex items-center gap-2.5">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--hairline)] bg-[var(--surface-subtle)] text-[var(--ink)]">
              <Sparkles className="h-4 w-4" />
            </div>
            <h3 className="font-display text-lg font-semibold text-[var(--ink)]">
              Core Capabilities
            </h3>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TOOLBOX_GROUPS.map((group) => (
              <div key={group.title}>
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: group.accent }}
                  />
                  <p className="font-mono text-xs font-medium tracking-wide text-[var(--ink-subtle)] uppercase">
                    {group.title}
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-subtle)] px-3 py-1.5 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--hairline-strong)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
