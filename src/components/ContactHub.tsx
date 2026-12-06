"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
} from "lucide-react";
import { CONTACT_MODES, SOCIAL_LINKS } from "@/data/portfolio";

function SocialLogo({ name }: { name: string }) {
  switch (name) {
    case "GitHub":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-[#0A66C2]" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
        </svg>
      );
    default:
      // ORCID iD emblem
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="#A6CE39" />
          <path
            fill="#FFFFFF"
            d="M8.6 16.5H7V8.7h1.6v7.8Zm-.8-9a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm2.8 1.2h3.1c2.9 0 4.4 1.9 4.4 3.9 0 2.1-1.6 3.9-4.4 3.9h-3.1V8.7Zm1.6 1.4v5h1.5c1.8 0 2.7-1.1 2.7-2.5s-.9-2.5-2.7-2.5h-1.5Z"
          />
        </svg>
      );
  }
}

export function ContactHub() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState(CONTACT_MODES[0].id);
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const { scrollYProgress: rawEnter } = useScroll({
    target: sectionRef,
    offset: ["start 92%", "start 30%"],
  });
  const enterProgress = useSpring(rawEnter, {
    stiffness: 120,
    damping: 24,
    mass: 0.45,
  });
  const dividerScaleX = useTransform(enterProgress, [0, 0.65], [0, 1]);
  const cardY = useTransform(enterProgress, [0.1, 0.9], [36, 0]);
  const cardScale = useTransform(enterProgress, [0.1, 0.9], [0.97, 1]);
  const cardOpacity = useTransform(enterProgress, [0.05, 0.55], [0, 1]);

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
    <section ref={sectionRef} id="contact" className="relative pt-12 pb-16 sm:pt-16 sm:pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          style={
            prefersReduced
              ? {}
              : { scaleX: dividerScaleX, transformOrigin: "left" }
          }
          className="mb-10 h-px w-full bg-[var(--hairline-strong)] sm:mb-12"
        />

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs tracking-[0.16em] text-[var(--ink-subtle)] uppercase">
            Direct Channels
          </span>
          <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-[var(--ink)] sm:text-5xl">
            Contact{" "}
            <span className="font-serif-editorial text-3xl font-normal italic text-[var(--ink-muted)] sm:text-4xl">
              — let&apos;s collaborate
            </span>
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            Select the channel that best matches your inquiry for the fastest
            response.
          </p>
        </motion.div>

        {/* Smart 3-Mode Contact Hub */}
        <motion.div
          style={
            prefersReduced
              ? {}
              : { y: cardY, scale: cardScale, opacity: cardOpacity }
          }
          className="editorial-card mt-10 rounded-[28px] p-5 sm:p-8 lg:p-10"
        >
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

          {/* Verified Links — Logo-Only Icon Row */}
          <div className="mt-8 flex items-center justify-center gap-4 border-t border-[var(--hairline)] pt-7 sm:justify-start">
            {SOCIAL_LINKS.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                title={`${link.name} (${link.handle})`}
                aria-label={`${link.name}: ${link.handle}`}
                whileHover={prefersReduced ? {} : { y: -3, scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--hairline)] bg-[var(--surface-subtle)] text-[var(--ink)] shadow-sm transition-colors hover:border-[var(--hairline-strong)] hover:bg-[var(--surface)]"
              >
                <SocialLogo name={link.name} />
              </motion.a>
            ))}
          </div>
        </motion.div>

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
