"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { usePathname, useRouter } from "next/navigation";
import { X } from "lucide-react";
import { education, experience, profile, projects, sections, skillSections } from "@/data/portfolio";

type Line = { id: number; content: ReactNode };

const quick = ["about", "experience", "projects", "skills", "contact", "resume", "help"];

export function Terminal() {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);
  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();

  const print = (content: ReactNode) =>
    setLines((l) => [...l, { id: idRef.current++, content }]);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-terminal", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-terminal", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  const goto = (id: string) => {
    setOpen(false);
    setTimeout(() => {
      // other pages may keep the homepage mounted but hidden, so check the route
      if (pathname === "/") document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      else router.push(`/#${id}`);
    }, 150);
  };

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    print(
      <span>
        <span className="text-ink font-medium">visitor@shivangi</span>
        <span className="text-muted">:~$</span> {raw}
      </span>,
    );
    if (!cmd) return;
    setHistory((h) => [raw, ...h]);
    setHIdx(-1);

    const [name, arg] = cmd.split(/\s+/);
    switch (name) {
      case "help":
        print(
          <div className="grid grid-cols-[110px_1fr] gap-x-3 text-muted">
            {[
              ["about", "who I am"],
              ["experience", "where I've worked"],
              ["projects", "what I've built"],
              ["skills", "my toolkit"],
              ["education", "degree & CGPA"],
              ["contact", "how to reach me"],
              ["resume", "open my resume"],
              ["goto <section>", sections.map((s) => s.id).join(" | ")],
              ["theme", "toggle light / dark"],
              ["clear", "clear the screen"],
              ["exit", "close terminal"],
            ].map(([c, d]) => (
              <div key={c} className="contents">
                <span className="text-accent">{c}</span>
                <span>{d}</span>
              </div>
            ))}
          </div>,
        );
        break;
      case "about":
      case "whoami":
        print(<p className="text-muted">{profile.summary}</p>);
        break;
      case "experience":
        print(
          <div className="space-y-1">
            {experience.map((e) => (
              <p key={e.company}>
                <span className="text-accent">{e.company}</span> — {e.role}{" "}
                <span className="text-muted">({e.period})</span>
              </p>
            ))}
          </div>,
        );
        break;
      case "projects":
        print(
          <div className="space-y-1">
            {projects.map((p) => (
              <p key={p.title}>
                <span className="text-accent">{p.title}</span>{" "}
                <span className="text-muted">— {p.tagline}</span>
              </p>
            ))}
          </div>,
        );
        break;
      case "skills":
        print(
          <div className="space-y-1">
            {skillSections.map((g) => (
              <p key={g.title}>
                <span className="text-accent">{g.title}:</span>{" "}
                <span className="text-muted">{g.items.join(", ")}</span>
              </p>
            ))}
          </div>,
        );
        break;
      case "education":
        print(
          <p>
            {education.degree}, {education.school}{" "}
            <span className="text-muted">({education.period})</span> · CGPA{" "}
            <span className="text-accent">{education.cgpa}</span>
          </p>,
        );
        break;
      case "contact":
        print(
          <div className="text-muted">
            <p>email    → <a className="text-accent underline" href={`mailto:${profile.email}`}>{profile.email}</a></p>
            <p>github   → <a className="text-accent underline" href={profile.github} target="_blank">{profile.github}</a></p>
            {profile.linkedin && (
              <p>linkedin → <a className="text-accent underline" href={profile.linkedin} target="_blank">{profile.linkedin}</a></p>
            )}
          </div>,
        );
        break;
      case "resume":
        window.open(profile.resume, "_blank");
        print(<p className="text-muted">Opening resume…</p>);
        break;
      case "goto":
      case "cd":
        if (arg && sections.some((s) => s.id === arg)) goto(arg);
        else print(<p className="text-red-600 dark:text-red-400">Unknown section. Try: {sections.map((s) => s.id).join(", ")}</p>);
        break;
      case "theme":
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
        print(<p className="text-muted">Theme toggled.</p>);
        break;
      case "clear":
        setLines([]);
        break;
      case "exit":
        setOpen(false);
        break;
      case "sudo":
        print(<p className="text-muted">Nice try 😄 — but you can hire me instead: type <span className="text-accent">contact</span>.</p>);
        break;
      default:
        print(<p className="text-red-600 dark:text-red-400">command not found: {name}. Type <span className="text-accent">help</span>.</p>);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      run(value);
      setValue("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const n = Math.min(hIdx + 1, history.length - 1);
      if (history[n] !== undefined) {
        setHIdx(n);
        setValue(history[n]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const n = hIdx - 1;
      setHIdx(Math.max(n, -1));
      setValue(n >= 0 ? history[n] : "");
    } else if (e.key === "Tab") {
      e.preventDefault();
      const match = [...quick, "education", "goto", "theme", "clear", "exit"].find((c) => c.startsWith(value.toLowerCase()));
      if (match && value) setValue(match);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-start justify-center bg-ink/40 px-4 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-label="Terminal"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => {
              e.stopPropagation();
              inputRef.current?.focus();
            }}
            className="w-full max-w-2xl overflow-hidden rounded-[20px] border border-line bg-paper font-mono text-sm shadow-2xl"
          >
            <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
              <span className="size-3 rounded-full bg-red-400/80" />
              <span className="size-3 rounded-full bg-yellow-400/80" />
              <span className="size-3 rounded-full bg-green-400/80" />
              <span className="ml-3 text-xs text-muted">shivangi@portfolio — zsh</span>
              <button onClick={() => setOpen(false)} aria-label="Close" className="ml-auto text-muted hover:text-ink">
                <X className="size-4" />
              </button>
            </div>

            <div ref={bodyRef} className="max-h-[50vh] min-h-[260px] space-y-2 overflow-y-auto p-4">
              <p className="text-muted">
                Welcome! 👋 Type <span className="text-accent">help</span> to see what I can do.
              </p>
              {lines.map((l) => (
                <div key={l.id}>{l.content}</div>
              ))}
              <div className="flex items-center gap-2">
                <span className="shrink-0">
                  <span className="text-ink font-medium">visitor@shivangi</span>
                  <span className="text-muted">:~$</span>
                </span>
                <input
                  ref={inputRef}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={onKeyDown}
                  spellCheck={false}
                  autoComplete="off"
                  aria-label="Terminal input"
                  className="flex-1 bg-transparent caret-accent outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-line px-4 py-3">
              {quick.map((q) => (
                <button
                  key={q}
                  onClick={() => run(q)}
                  className="rounded-md border border-line bg-paper-2 px-2 py-0.5 text-xs text-muted transition hover:text-accent"
                >
                  {q}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
