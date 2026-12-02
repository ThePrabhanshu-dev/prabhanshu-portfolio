"use client";

import { AnimatePresence, motion } from "framer-motion";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icon";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { navLinks, siteConfig } from "@/lib/site-data";

type Theme = "dark" | "light";

const themeListeners = new Set<() => void>();

function subscribeToTheme(onChange: () => void) {
  themeListeners.add(onChange);
  return () => {
    themeListeners.delete(onChange);
  };
}

function readTheme(): Theme {
  if (typeof document === "undefined") return "light";
  return (document.documentElement.dataset.theme as Theme) ?? "light";
}

/**
 * The inline theme script in the root layout runs before hydration, so the DOM
 * may already hold the user's saved theme while the server-rendered markup says
 * "light". `useSyncExternalStore` renders the server snapshot during hydration
 * and re-renders with the real value afterwards, which keeps the markup
 * identical on both sides and avoids a hydration mismatch.
 */
function useTheme(): Theme {
  return useSyncExternalStore(subscribeToTheme, readTheme, () => "light");
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useTheme();

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("ps-theme-v2", next);
    } catch {
      /* storage unavailable — theme still applies for this session */
    }
    themeListeners.forEach((listener) => listener());
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className={`grid h-9 w-9 place-items-center rounded-full border border-[var(--rule)] bg-[var(--paper-card)] text-[var(--ink)] transition hover:border-[var(--ink)] ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 12, opacity: 0, rotate: -35 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -12, opacity: 0, rotate: 35 }}
          transition={{ duration: 0.2 }}
          className="grid place-items-center"
        >
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = navLinks
        .map((l) => document.getElementById(l.id))
        .filter((el): el is HTMLElement => Boolean(el));
      const probe = window.scrollY + window.innerHeight * 0.32;
      let current = sections[0]?.id ?? "home";
      for (const el of sections) {
        if (el.offsetTop <= probe) current = el.id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[100] flex justify-center px-4 pt-3 sm:pt-5">
        <motion.nav
          aria-label="Primary"
          initial={{ y: -28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 0.9, 0.3, 1] }}
          className={`pointer-events-auto flex w-full max-w-[1240px] items-center justify-between gap-3 rounded-full border px-2.5 py-2 backdrop-blur-xl transition-all duration-500 sm:px-3 ${
            scrolled
              ? "border-[var(--rule)] bg-[color-mix(in_srgb,var(--paper-card)_88%,transparent)] shadow-[var(--shadow-pill)]"
              : "border-transparent bg-transparent"
          }`}
        >
          {/* Wordmark */}
          <a
            href="#home"
            className="group flex shrink-0 items-center gap-2.5 rounded-full pl-1 pr-2"
            aria-label="Prabhanshu Shukla — home"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--forest)] text-[12px] font-bold tracking-tight text-[var(--paper)] transition-transform duration-500 group-hover:rotate-[-8deg]">
              PS
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-[13px] font-bold tracking-tight text-[var(--ink)]">
                Prabhanshu
              </span>
              <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                .NET Developer
              </span>
            </span>
          </a>

          {/* Centre links */}
          <ul className="hidden items-center gap-0.5 xl:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`relative block rounded-full px-3 py-2 text-[12.5px] font-medium transition-colors ${
                    active === link.id
                      ? "text-[var(--ink)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {active === link.id ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--lilac)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-1.5">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="hidden h-9 w-9 place-items-center rounded-full border border-[var(--rule)] bg-[var(--paper-card)] text-[var(--ink)] transition hover:border-[var(--ink)] sm:grid"
            >
              <GithubIcon size={15} />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="hidden h-9 w-9 place-items-center rounded-full border border-[var(--rule)] bg-[var(--paper-card)] text-[var(--ink)] transition hover:border-[var(--ink)] sm:grid"
            >
              <LinkedinIcon size={15} />
            </a>
            <ThemeToggle />
            <a
              href="#contact"
              className="hidden rounded-full bg-[var(--lilac)] px-4 py-2 text-[13px] font-semibold text-[#141414] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-pop)] xl:block"
            >
              Let&apos;s chat
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="grid h-9 w-9 place-items-center rounded-full border border-[var(--rule)] bg-[var(--paper-card)] text-[var(--ink)] xl:hidden"
            >
              <Menu size={17} />
            </button>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[110] xl:hidden"
          >
            <div
              className="absolute inset-0 bg-[color-mix(in_srgb,var(--paper)_92%,transparent)] backdrop-blur-xl"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="absolute inset-y-0 right-0 flex w-[min(86vw,340px)] flex-col border-l border-[var(--rule)] bg-[var(--paper-card)] px-6 py-6"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                  Menu
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid h-10 w-10 place-items-center rounded-full border border-[var(--rule)] bg-[var(--paper)] text-[var(--ink)]"
                >
                  <X size={17} />
                </button>
              </div>

              <ul className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.04 }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={() => setOpen(false)}
                      className="block rounded-2xl px-4 py-3 font-display text-lg font-semibold text-[var(--ink)] transition hover:bg-[var(--paper-tint)]"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto flex items-center gap-2.5">
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="grid h-11 w-11 place-items-center rounded-full border border-[var(--rule)] bg-[var(--paper)] text-[var(--ink)]"
                >
                  <GithubIcon size={17} />
                </a>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="grid h-11 w-11 place-items-center rounded-full border border-[var(--rule)] bg-[var(--paper)] text-[var(--ink)]"
                >
                  <LinkedinIcon size={17} />
                </a>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="flex h-11 flex-1 items-center justify-center rounded-full bg-[var(--lilac)] text-sm font-semibold text-[#141414]"
                >
                  Hire Me
                </a>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export default Navbar;