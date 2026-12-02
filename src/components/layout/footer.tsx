"use client";

import { GithubIcon, LinkedinIcon } from "@/components/brand-icon";
import { Download, Mail, MessageCircle } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/site-data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="relative overflow-hidden border-t border-[var(--rule)] bg-[var(--forest)] text-[var(--paper)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-[var(--lilac)] opacity-25 blur-[80px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-[var(--lime)] opacity-20 blur-[80px]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        {/* Giant "let's talk" */}
        <div className="mb-14 flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--lime)]">
              Let&apos;s talk
            </p>
            <h2 className="font-display text-[2.6rem] font-extrabold leading-[0.95] tracking-[-0.045em] sm:text-[4rem]">
              Have a project in mind?
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--paper)]/70">
              I&apos;m always glad to talk about a build, a role, or a tricky
              integration. Drop a message and let&apos;s get to work.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2.5 rounded-full bg-[var(--lime)] px-5 py-3 font-display text-[14px] font-bold text-[var(--lime-ink)] transition hover:-translate-y-0.5"
            >
              <Mail size={16} />
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--paper)]/25 px-5 py-3 font-display text-[14px] font-bold transition hover:-translate-y-0.5 hover:border-[var(--paper)]"
            >
              <LinkedinIcon size={16} />
              LinkedIn
            </a>
            <a
              href={siteConfig.resumeUrl}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--paper)]/25 px-5 py-3 font-display text-[14px] font-bold transition hover:-translate-y-0.5 hover:border-[var(--paper)]"
            >
              <Download size={16} />
              Resume
            </a>
          </div>
        </div>

        <div className="grid gap-10 border-t border-[var(--paper)]/15 pt-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--lime)] text-[13px] font-bold text-[var(--lime-ink)]">
                PS
              </span>
              <span className="font-display text-base font-bold">
                {siteConfig.name}
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--paper)]/70">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {[
                {
                  href: siteConfig.github,
                  icon: <GithubIcon size={16} />,
                  label: "GitHub",
                },
                {
                  href: siteConfig.linkedin,
                  icon: <LinkedinIcon size={16} />,
                  label: "LinkedIn",
                },
                {
                  href: `mailto:${siteConfig.email}`,
                  icon: <Mail size={16} />,
                  label: "Email",
                },
                {
                  href: siteConfig.whatsapp,
                  icon: <MessageCircle size={16} />,
                  label: "WhatsApp",
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-[var(--paper)]/20 transition hover:-translate-y-0.5 hover:border-[var(--lime)] hover:text-[var(--lime)]"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--paper)]/60">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 md:grid-cols-1">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-[var(--paper)]/75 transition hover:text-[var(--lime)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--paper)]/60">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--paper)]/75">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition hover:text-[var(--lime)]"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>{siteConfig.location}</li>
              <li className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--lime)] opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--lime)]" />
                </span>
                {siteConfig.availability.status}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--paper)]/15 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[var(--paper)]/60">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-[var(--paper)]/60">
            Designed &amp; Developed by{" "}
            <span className="font-semibold text-[var(--lime)]">
              {siteConfig.name}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;