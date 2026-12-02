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
  if (typeof document === "undefined") return "dark";
  return (document.documentElement.dataset.theme as Theme) ?? "dark";
}

/**
 * The inline theme script in the root layout runs before hydration, so the DOM
 * may already hold the user's saved theme while the server-rendered markup says
 * "dark". `useSyncExternalStore` renders the server snapshot during hydration
 * and re-renders with the real value afterwards, which keeps the markup
 * identical on both sides and avoids a hydration mismatch.
 */
function useTheme(): Theme {
  return useSyncExternalStore(subscribeToTheme, readTheme, () => "dark");
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useTheme();

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("ps-theme", next);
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
      className={`relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-white/12 bg-white/5 text-slate-200 backdrop-blur-md transition hover:border-cyan-300/50 hover:text-white ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 14, opacity: 0, rotate: -35 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -14, opacity: 0, rotate: 35 }}
          transition={{ duration: 0.22 }}
          className="grid place-items-center"
        >
          {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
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
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
          scrolled
            ? "border-b border-white/8 bg-[#05070f]/70 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-[68px] w-full max-w-7xl items-center justify-between px-5 sm:px-8"
        >
          <a
            href="#home"
            className="group flex items-center gap-2.5"
            aria-label="Prabhanshu Shukla — home"
          >
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-[linear-gradient(135deg,#3b82f6,#8b5cf6,#22d3ee)] text-[13px] font-bold text-white shadow-[0_8px_24px_-10px_rgba(59,130,246,0.9)]">
              PS
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="text-sm font-semibold text-white">Prabhanshu</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500">
                .NET Developer
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`relative rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${
                    active === link.id
                      ? "text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {active === link.id ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/8"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="hidden h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/5 text-slate-300 backdrop-blur-md transition hover:border-cyan-300/50 hover:text-white sm:grid"
            >
              <GithubIcon size={16} />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="hidden h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/5 text-slate-300 backdrop-blur-md transition hover:border-cyan-300/50 hover:text-white sm:grid"
            >
              <LinkedinIcon size={16} />
            </a>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/5 text-slate-200 backdrop-blur-md transition hover:border-cyan-300/50 hover:text-white lg:hidden"
            >
              <Menu size={18} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[110] lg:hidden"
          >
            <div
              className="absolute inset-0 bg-[#05070f]/90 backdrop-blur-xl"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="absolute inset-y-0 right-0 flex w-[min(86vw,340px)] flex-col border-l border-white/10 bg-[#080b16]/95 px-6 py-6"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Menu
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/5 text-white"
                >
                  <X size={18} />
                </button>
              </div>

              <ul className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.045 }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-4 py-3 text-base font-medium text-slate-200 transition hover:bg-white/6 hover:text-white"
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
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-white/5 text-slate-300"
                >
                  <GithubIcon size={17} />
                </a>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-white/5 text-slate-300"
                >
                  <LinkedinIcon size={17} />
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  aria-label="Email"
                  className="flex h-11 flex-1 items-center justify-center rounded-full bg-[linear-gradient(110deg,#2563eb,#7c3aed,#06b6d4)] text-sm font-semibold text-white"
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
