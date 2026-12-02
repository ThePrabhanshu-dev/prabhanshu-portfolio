"use client";

import { GithubIcon, LinkedinIcon } from "@/components/brand-icon";
import { Mail, MessageCircle } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/site-data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/8 bg-[#05070f]/60 backdrop-blur-xl">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[linear-gradient(135deg,#3b82f6,#8b5cf6,#22d3ee)] text-[13px] font-bold text-white">
                PS
              </span>
              <span className="text-base font-semibold text-white">
                {siteConfig.name}
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/5 text-slate-300 transition hover:border-cyan-300/50 hover:text-white"
              >
                <GithubIcon size={16} />
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/5 text-slate-300 transition hover:border-cyan-300/50 hover:text-white"
              >
                <LinkedinIcon size={16} />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Email"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/5 text-slate-300 transition hover:border-cyan-300/50 hover:text-white"
              >
                <Mail size={16} />
              </a>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/5 text-slate-300 transition hover:border-cyan-300/50 hover:text-white"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-muted transition hover:text-cyan-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-muted">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition hover:text-cyan-300"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>{siteConfig.location}</li>
              <li className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {siteConfig.availability.status}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-muted">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Designed &amp; Developed by{" "}
            <span className="font-semibold text-gradient">{siteConfig.name}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
