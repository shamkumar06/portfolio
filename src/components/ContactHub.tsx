"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  ArrowUpRight,
} from "lucide-react";
import { CONTACT_MODES, SOCIAL_LINKS } from "@/data/portfolio";

export function ContactHub() {
  const [selectedId, setSelectedId] = useState(CONTACT_MODES[0].id);
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const activeMode =
    CONTACT_MODES.find((m) => m.id === selectedId) ?? CONTACT_MODES[0];

  const handleCopy = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopiedEmail(email);
    setTimeout(() => {
      setCopiedEmail((prev) => (prev === email ? null : prev));
    }, 2200);
  };

  return (
    <section id="contact" className="relative pt-24 pb-16 sm:pt-32 sm:pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs tracking-[0.14em] text-[var(--ink-subtle)] uppercase">
            Direct Channels
          </span>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
            Contact
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            Select the channel that best matches your inquiry for the fastest
            response.
          </p>
        </div>

        {/* Smart 3-Mode Contact Hub */}
        <div className="editorial-card mt-10 rounded-[28px] p-5 sm:p-8 lg:p-10">
          {/* Mode Tabs */}
          <div
            role="tablist"
            aria-label="Contact inquiry modes"
            className="inline-flex w-full flex-wrap gap-1.5 rounded-2xl border border-[var(--hairline)] bg-[var(--surface-subtle)] p-1.5 sm:w-auto"
          >
            {CONTACT_MODES.map((mode) => {
              const isSelected = mode.id === activeMode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(mode.id)}
                  className={`relative z-10 rounded-xl px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    isSelected
                      ? "text-[var(--canvas)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="contact-tab-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-xl bg-[var(--ink)]"
                    />
                  )}
                  <span>{mode.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Mode Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMode.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <span className="font-mono text-xs tracking-wider text-[var(--ink-subtle)] uppercase">
                  {activeMode.label}
                </span>
                <h3 className="font-display mt-2 text-xl font-semibold text-[var(--ink)] sm:text-2xl">
                  {activeMode.headline}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {activeMode.description}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface-subtle)] p-4 sm:p-5">
                  <p className="font-mono text-[10px] tracking-wider text-[var(--ink-subtle)] uppercase">
                    Direct Email
                  </p>
                  <p className="font-mono mt-1.5 break-all text-sm font-medium text-[var(--ink)] sm:text-base">
                    {activeMode.email}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleCopy(activeMode.email)}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-4 py-2 text-xs font-medium text-[var(--canvas)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                      {copiedEmail === activeMode.email ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`mailto:${activeMode.email}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] px-4 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open Mail</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Verified Links */}
          <div className="mt-9 grid grid-cols-1 gap-3 border-t border-[var(--hairline)] pt-7 sm:grid-cols-3">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[var(--hairline)] bg-[var(--surface-subtle)] px-4 py-3.5 transition-colors hover:border-[var(--hairline-strong)]"
              >
                <div>
                  <p className="text-xs font-semibold text-[var(--ink)]">
                    {link.name}
                  </p>
                  <p className="font-mono mt-0.5 text-xs text-[var(--ink-muted)]">
                    {link.handle}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--ink-subtle)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink)]" />
              </a>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[var(--hairline)] pt-8 text-xs text-[var(--ink-subtle)] sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="font-display font-semibold tracking-tight text-[var(--ink)]">
              G. Sham Kumar
            </span>
            <span>·</span>
            <span>Chennai, India</span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <span>Computational Biology &amp; Bio-Systems</span>
            <a
              href="https://orcid.org/0009-0002-8689-5994"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--ink)]"
            >
              <span>ORCID</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
