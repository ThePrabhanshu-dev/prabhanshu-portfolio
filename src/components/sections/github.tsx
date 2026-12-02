"use client";

import { motion } from "framer-motion";
import { ExternalLink, GitFork, RefreshCw, Star, Users } from "lucide-react";
import { GithubIcon } from "@/components/brand-icon";
import { useEffect, useState } from "react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site-data";

type GhProfile = {
  name: string | null;
  login: string;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
  created_at: string;
};

type GhRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  fork: boolean;
  updated_at: string;
  topics?: string[];
};

const languageColors: Record<string, string> = {
  "C#": "#9B4FAD",
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  Python: "#3776AB",
  HTML: "#E34F26",
  CSS: "#1572B6",
  "ASP.NET": "#512BD4",
  Java: "#B07219",
  Shell: "#89E051",
};

export function GitHubSection() {
  const [profile, setProfile] = useState<GhProfile | null>(null);
  const [repos, setRepos] = useState<GhRepo[]>([]);
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");

  useEffect(() => {
    const controller = new AbortController();
    const headers = { Accept: "application/vnd.github+json" };

    async function load() {
      try {
        const [pRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${siteConfig.githubUsername}`, {
            headers,
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${siteConfig.githubUsername}/repos?per_page=100&sort=updated`,
            { headers, signal: controller.signal }
          ),
        ]);

        if (!pRes.ok) throw new Error(`GitHub API ${pRes.status}`);

        const p = (await pRes.json()) as GhProfile;
        setProfile(p);

        if (rRes.ok) {
          const list = (await rRes.json()) as GhRepo[];
          setRepos(
            list
              .filter((r) => !r.fork)
              .sort((a, b) => b.stargazers_count - a.stargazers_count)
              .slice(0, 6)
          );
        }

        setStatus("ok");
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
        setStatus("error");
      }
    }

    load();
    return () => controller.abort();
  }, []);

  return (
    <Section id="github" className="bg-[var(--paper-card)]">
      <SectionHeading
        eyebrow="Open Source & GitHub"
        title="Developer Activity"
        description="Live profile and public repositories fetched from the GitHub REST API — no tokens, no keys, nothing secret."
      />

      {status === "loading" ? (
        <div className="mx-auto max-w-3xl">
          <div className="grid gap-4 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-28 animate-pulse rounded-2xl border border-[var(--rule-soft)] bg-[var(--paper)]"
              />
            ))}
          </div>
          <p className="mt-6 flex items-center justify-center gap-2 text-sm text-[var(--ink-muted)]">
            <RefreshCw size={14} className="animate-spin" />
            Fetching GitHub profile…
          </p>
        </div>
      ) : null}

      {status === "error" ? (
        <div className="mx-auto max-w-2xl rounded-2xl border border-amber-500/35 bg-amber-100/60 p-8 text-center">
          <GithubIcon size={28} className="mx-auto mb-3 text-amber-700" />
          <h3 className="mb-2 font-display text-lg font-bold text-[#3b2f12]">
            GitHub data is unavailable right now
          </h3>
          <p className="mb-5 text-sm text-[#5b4a20]">
            The public GitHub API could not be reached (rate limit or network
            issue). The profile still links straight to GitHub.
          </p>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--forest)] px-5 py-2.5 text-sm font-semibold text-[var(--paper)]"
          >
            Open GitHub Profile <ExternalLink size={15} />
          </a>
        </div>
      ) : null}

      {status === "ok" && profile ? (
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Profile card */}
          <Reveal>
            <div className="paper-frame relative h-full overflow-hidden p-7">
              <span
                aria-hidden="true"
                className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[var(--lilac)] opacity-45 blur-3xl"
              />

              <div className="relative flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={profile.avatar_url}
                  alt={`${profile.login} avatar`}
                  width={72}
                  height={72}
                  loading="lazy"
                  className="h-[72px] w-[72px] rounded-2xl border border-[var(--rule)] object-cover"
                />
                <div className="min-w-0">
                  <h3 className="truncate font-display text-lg font-bold text-[var(--ink)]">
                    {profile.name ?? profile.login}
                  </h3>
                  <p className="truncate text-[13px] text-[var(--lilac-deep)]">
                    @{profile.login}
                  </p>
                </div>
              </div>

              {profile.bio ? (
                <p className="relative mt-5 text-[13.5px] leading-relaxed text-[var(--ink-dim)]">
                  {profile.bio}
                </p>
              ) : null}

              <div className="relative mt-6 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl border border-[var(--rule-soft)] bg-[var(--paper-tint)] py-3">
                  <p className="font-display text-lg font-bold text-[var(--ink)]">
                    {profile.public_repos}
                  </p>
                  <p className="text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    Repos
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--rule-soft)] bg-[var(--paper-tint)] py-3">
                  <p className="font-display text-lg font-bold text-[var(--ink)]">
                    {profile.followers}
                  </p>
                  <p className="text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    Followers
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--rule-soft)] bg-[var(--paper-tint)] py-3">
                  <p className="font-display text-lg font-bold text-[var(--ink)]">
                    {profile.following}
                  </p>
                  <p className="text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    Following
                  </p>
                </div>
              </div>

              {profile.location ? (
                <p className="relative mt-5 text-[13px] text-[var(--ink-muted)]">
                  Location:{" "}
                  <span className="text-[var(--ink-dim)]">{profile.location}</span>
                </p>
              ) : null}

              <a
                href={profile.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--forest)] px-5 py-2.5 text-sm font-semibold text-[var(--paper)] transition hover:opacity-90"
              >
                <GithubIcon size={16} />
                View GitHub Profile
              </a>
            </div>
          </Reveal>

          {/* Repositories */}
          <div className="grid gap-4 sm:grid-cols-2">
            {repos.length === 0 ? (
              <div className="sm:col-span-2 rounded-2xl border border-dashed border-[var(--rule)] p-8 text-center text-sm text-[var(--ink-muted)]">
                No public repositories yet — check back soon.
              </div>
            ) : (
              repos.map((repo, i) => (
                <Reveal key={repo.id} delay={i * 0.05}>
                  <motion.a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -5, rotate: i % 2 === 0 ? -0.6 : 0.6 }}
                    transition={{ type: "spring", stiffness: 250, damping: 20 }}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--rule-soft)] bg-[var(--paper)] p-5 transition-colors hover:border-[var(--ink)] hover:bg-[var(--paper-card)] hover:shadow-[var(--shadow-card)]"
                  >
                    <div className="mb-2.5 flex items-start justify-between gap-3">
                      <h4 className="truncate font-display text-[15px] font-bold text-[var(--ink)]">
                        {repo.name}
                      </h4>
                      <ExternalLink
                        size={14}
                        className="shrink-0 text-[var(--ink-muted)] transition group-hover:text-[var(--ink)]"
                      />
                    </div>

                    <p className="flex-1 text-[13px] leading-relaxed text-[var(--ink-muted)]">
                      {repo.description ?? "No description provided."}
                    </p>

                    <div className="mt-4 flex items-center gap-4 text-[12px] text-[var(--ink-muted)]">
                      {repo.language ? (
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{
                              background:
                                languageColors[repo.language] ?? "#8B5CF6",
                            }}
                          />
                          {repo.language}
                        </span>
                      ) : null}
                      <span className="inline-flex items-center gap-1.5">
                        <Star size={13} /> {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <GitFork size={13} /> {repo.forks_count}
                      </span>
                    </div>
                  </motion.a>
                </Reveal>
              ))
            )}

            <div className="flex items-center justify-center gap-2 rounded-2xl border border-dashed border-[var(--rule)] p-5 text-[13px] text-[var(--ink-muted)] sm:col-span-2">
              <Users size={15} className="text-[var(--forest-soft)]" />
              Contribution graphs are not exposed by the public REST API — visit
              the profile for the full activity view.
            </div>
          </div>
        </div>
      ) : null}
    </Section>
  );
}

export default GitHubSection;