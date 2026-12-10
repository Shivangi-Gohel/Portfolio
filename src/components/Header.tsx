"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { profile, sections } from "@/data/portfolio";
import { cn, ease } from "./ui";

const navItems = sections.filter((s) => !["home", "github"].includes(s.id));

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState("");
  useEffect(() => {
    if (!enabled) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) setActive("contact");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [enabled]);
  return enabled ? active : "";
}

export function Header() {
  const pathname = usePathname();
  const active = useActiveSection(pathname === "/");
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 160);
    setScrolled(y > 24);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open ? "-100%" : 0 }}
        transition={{ duration: 0.4, ease }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300",
          scrolled || open ? "border-b border-line bg-paper/95 backdrop-blur-md" : "border-b border-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:h-[72px] lg:px-12">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            aria-label={`${profile.name} — home`}
            className="group flex items-baseline text-[28px] leading-none tracking-tight"
          >
            <span className="font-display font-bold">S</span>
            <span className="font-serif italic">G</span>
            <span className="ml-[3px] inline-block size-[7px] rounded-full bg-accent transition-transform duration-300 group-hover:scale-150" />
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((s) => (
              <Link
                key={s.id}
                href={`/#${s.id}`}
                className={cn(
                  "relative text-sm transition-colors",
                  active === s.id ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {s.label}
                {active === s.id && (
                  <motion.span layoutId="nav-dot" className="absolute -bottom-2 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent" />
                )}
              </Link>
            ))}
            <a href={profile.resume} target="_blank" className="link-u text-sm font-medium">
              Resume ↗
            </a>
          </nav>

          <button
            onClick={() => setOpen((o) => !o)}
            className="label text-ink md:hidden"
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </motion.header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col bg-paper px-5 pb-10 pt-24 sm:px-8 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease }}
          >
            <nav className="flex flex-col">
              {navItems.map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease }}
                  className="border-b border-line"
                >
                  <Link href={`/#${s.id}`} onClick={() => setOpen(false)} className="block py-4 font-display text-4xl font-semibold tracking-tight">
                    {s.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto flex items-center justify-between text-sm">
              <a href={profile.resume} target="_blank" className="link-u font-medium">Resume ↗</a>
              <a href={`mailto:${profile.email}`} className="link-u text-muted">{profile.email}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
