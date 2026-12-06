"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { Sun, Moon, FileText, X, Menu } from "lucide-react";
import { RESUME_PDF_URL } from "@/data/portfolio";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Milestones", href: "#milestones" },
  { label: "Lab", href: "#lab" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navbarHidden, setNavbarHidden] = useState(true);

  useEffect(() => {
    setMounted(true);

    const update = () => {
      setNavbarHidden(
        document.documentElement.hasAttribute("data-hide-navbar")
      );
    };
    update();

    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-hide-navbar"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const isDark = resolvedTheme === "dark";

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -28 }}
        animate={{
          opacity: navbarHidden ? 0 : 1,
          y: navbarHidden ? -28 : 0,
        }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-3 right-0 left-0 z-50 flex justify-center px-3 sm:top-4 sm:px-4 print:hidden ${
          navbarHidden ? "pointer-events-none" : ""
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="glass-pill flex items-center gap-1.5 rounded-full px-3 py-2 sm:gap-2 sm:px-4"
        >
          {/* Desktop Links */}
          <ul className="hidden items-center gap-0.5 md:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3.5 py-1.5 text-sm font-medium text-[var(--ink-muted)] transition-colors hover:bg-black/[0.04] hover:text-[var(--ink)] dark:hover:bg-white/[0.06]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <span
            aria-hidden="true"
            className="hidden h-3.5 w-px bg-[var(--hairline-strong)] md:inline-block"
          />

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={
              mounted
                ? isDark
                  ? "Switch to light theme"
                  : "Switch to dark theme"
                : "Toggle color theme"
            }
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink-muted)] transition-colors hover:bg-black/[0.05] hover:text-[var(--ink)] dark:hover:bg-white/[0.08]"
          >
            {mounted ? (
              isDark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )
            ) : (
              <span className="h-4 w-4 rounded-full bg-[var(--hairline)]" />
            )}
          </button>

          {/* Direct Resume PDF Link */}
          <a
            href={RESUME_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-3.5 py-1.5 text-xs font-medium text-[var(--canvas)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink)] transition-colors hover:bg-black/[0.05] md:hidden dark:hover:bg-white/[0.08]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="glass-pill fixed top-20 right-4 left-4 z-40 rounded-2xl p-3 md:hidden print:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
