"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";
export { cn };

export const ease = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts children in when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Each line slides up from behind a mask — used for big headings. */
export function MaskLines({
  lines,
  className,
  delay = 0,
  animateOnMount = false,
}: {
  lines: ReactNode[];
  className?: string;
  delay?: number;
  animateOnMount?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <span className={cn("block", className)}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block"
            initial={reduce ? false : { y: "105%" }}
            {...(animateOnMount
              ? { animate: { y: 0 } }
              : { whileInView: { y: 0 }, viewport: { once: true, margin: "-60px" } })}
            transition={{ duration: 1, delay: delay + i * 0.09, ease }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Section opener: mono label, then a large display title. */
export function SectionIntro({
  label,
  title,
  aside,
  inverted = false,
}: {
  label: string;
  title: ReactNode[];
  aside?: ReactNode;
  inverted?: boolean;
}) {
  return (
    <div className="mb-14 grid gap-8 md:mb-20 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-8">
        <Reveal>
          <p className={cn("label mb-6 flex items-center gap-3", inverted ? "text-on-ink-muted" : "text-muted")}>
            <span className="inline-block h-px w-8 bg-accent" />
            {label}
          </p>
        </Reveal>
        <h2 className="font-display text-[clamp(2.6rem,7vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
          <MaskLines lines={title} />
        </h2>
      </div>
      {aside && (
        <Reveal delay={0.15} className={cn("lg:col-span-4 lg:pb-3", inverted ? "text-on-ink-muted" : "text-muted")}>
          {aside}
        </Reveal>
      )}
    </div>
  );
}

/** Italic serif accent word inside display headings. */
export function Em({ children }: { children: ReactNode }) {
  return <span className="font-serif font-normal italic tracking-[-0.01em]">{children}</span>;
}

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border border-line px-3 py-1 text-xs", className)}>
      {children}
    </span>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12", className)}>{children}</div>;
}
