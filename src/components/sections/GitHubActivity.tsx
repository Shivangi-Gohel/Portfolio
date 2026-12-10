"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/portfolio";
import { GitHubIcon } from "../icons";
import { Container, Em, Reveal, SectionIntro } from "../ui";

type Repo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  fork: boolean;
  pushed_at: string;
};
type User = { public_repos: number };

const langColors: Record<string, string> = {
  JavaScript: "#d6b400",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Java: "#b07219",
  HTML: "#e34c26",
  CSS: "#563d7c",
};

export function GitHubActivity() {
  const [user, setUser] = useState<User | null>(null);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const base = `https://api.github.com/users/${profile.githubUsername}`;
    Promise.all([
      fetch(base).then((r) => (r.ok ? r.json() : Promise.reject())),
      fetch(`${base}/repos?per_page=100&sort=pushed`).then((r) => (r.ok ? r.json() : Promise.reject())),
    ])
      .then(([u, r]: [User, Repo[]]) => {
        setUser(u);
        setRepos(r.filter((x) => !x.fork));
      })
      .catch(() => setFailed(true));
  }, []);

  const allLangs = Object.entries(
    repos.reduce<Record<string, number>>((acc, r) => {
      if (r.language) acc[r.language] = (acc[r.language] ?? 0) + 1;
      return acc;
    }, {}),
  ).sort((a, b) => b[1] - a[1]);
  const langs = allLangs.slice(0, 4);
  const langTotal = langs.reduce((s, [, n]) => s + n, 0);

  return (
    <section id="github" className="border-t border-line py-24 sm:py-32">
      <Container>
        <SectionIntro
          label="GitHub"
          title={[<span key="l1">Live from</span>, <Em key="g">GitHub.</Em>]}
          aside={
            <a href={profile.github} target="_blank" className="link-u inline-flex items-center gap-2 font-medium text-ink">
              <GitHubIcon className="size-4" /> @{profile.githubUsername}
            </a>
          }
        />

        {failed ? (
          <p className="text-muted">
            Couldn&apos;t load GitHub right now —{" "}
            <a href={profile.github} target="_blank" className="link-u text-ink">visit my profile ↗</a>
          </p>
        ) : (
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-4">
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[20px] border border-line bg-line">
                {[
                  ["Public repos", user?.public_repos],
                  ["Languages", repos.length ? allLangs.length : undefined],
                ].map(([k, v]) => (
                  <div key={k as string} className="bg-paper p-6">
                    <p className="font-display text-4xl font-semibold tracking-tight">{v ?? "—"}</p>
                    <p className="mt-1 text-sm text-muted">{k}</p>
                  </div>
                ))}
              </div>
              <p className="label mt-8 text-muted">Most used languages</p>
              <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-paper-2">
                {langs.map(([l, n]) => (
                  <div key={l} style={{ width: `${(n / langTotal) * 100}%`, background: langColors[l] ?? "var(--accent)" }} />
                ))}
              </div>
              <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
                {langs.map(([l, n]) => (
                  <li key={l} className="flex items-center gap-2">
                    <span className="size-2 rounded-full" style={{ background: langColors[l] ?? "var(--accent)" }} />
                    {l} <span className="text-muted">{Math.round((n / langTotal) * 100)}%</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="lg:col-span-8">
              <p className="label mb-2 text-muted">Recently updated</p>
              {(repos.length ? repos.slice(0, 5) : Array.from({ length: 5 }, () => null)).map((r, i) =>
                r ? (
                  <Reveal key={r.name} delay={i * 0.05}>
                    <a
                      href={r.html_url}
                      target="_blank"
                      className="group grid grid-cols-[1fr_auto] items-center gap-4 border-b border-line py-5 sm:grid-cols-[1fr_140px_110px_auto]"
                    >
                      <span className="truncate font-display text-xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-1.5">
                        {r.name}
                      </span>
                      <span className="hidden items-center gap-2 text-sm text-muted sm:flex">
                        {r.language && <span className="size-2 rounded-full" style={{ background: langColors[r.language] ?? "var(--accent)" }} />}
                        {r.language ?? "—"}
                      </span>
                      <span className="hidden text-sm text-muted sm:block">
                        {new Date(r.pushed_at).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}
                      </span>
                      <ArrowUpRight className="size-5 text-muted transition-all duration-500 group-hover:rotate-45 group-hover:text-accent" />
                    </a>
                  </Reveal>
                ) : (
                  <div key={i} className="h-[69px] animate-pulse border-b border-line" />
                ),
              )}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
