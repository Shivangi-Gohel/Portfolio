"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { education, experience, profile, projects, techCount } from "@/data/portfolio";
import { LocalTime } from "../LocalTime";
import { Container, Em, MaskLines, ease } from "../ui";

function CountUp({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, { duration: reduce ? 0 : 1.8, ease, onUpdate: setN });
    return () => c.stop();
  }, [inView, value, reduce]);
  return (
    <span ref={ref}>
      {n.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const stats = [
  { value: Number(education.cgpa), decimals: 1, label: "CGPA at LJ University" },
  { value: experience.length, label: "Industry internships" },
  { value: projects.length, label: "Featured projects" },
  { value: techCount, suffix: "+", label: "Tools & technologies" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);

  const fadeIn = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section id="home" ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24 lg:pt-28">
      <Container className="flex flex-1 flex-col">
        {/* meta row */}
        <motion.div {...fadeIn(0.1)} className="label flex flex-wrap items-center justify-between gap-3 text-muted">
          {profile.openToWork && (
            <span className="flex items-center gap-2 text-ink">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              Open to opportunities
            </span>
          )}
          <span>
            {profile.location} — <LocalTime />
          </span>
        </motion.div>

        {/* name */}
        <motion.h1
          style={{ y: nameY, opacity: fade }}
          className="mt-10 font-display text-[clamp(4.2rem,13.5vw,12.75rem)] font-semibold leading-[0.84] tracking-[-0.055em] lg:mt-8"
        >
          <MaskLines
            animateOnMount
            delay={0.15}
            lines={[
              <span key="l1">Shivangi</span>,
              <span key="g" className="flex items-baseline gap-[0.12em]">
                <Em>Gohel</Em>
                <span className="mb-[0.08em] inline-block size-[0.14em] rounded-full bg-accent" />
              </span>,
            ]}
          />
        </motion.h1>

        {/* intro + CTAs */}
        <div className="mt-10 grid gap-10 pb-12 lg:mt-10 lg:grid-cols-12 lg:gap-6 lg:pb-10">
          <motion.p {...fadeIn(0.55)} className="font-display text-2xl font-medium leading-tight tracking-tight sm:text-3xl lg:col-span-6">
            {profile.role} building <Em>modern apps</Em> with MERN, Python and AI integrations.
          </motion.p>
          <motion.div {...fadeIn(0.7)} className="flex flex-col justify-between gap-8 lg:col-span-5 lg:col-start-8">
            <p className="max-w-md text-muted">{profile.tagline} Currently a Full Stack Developer Intern at Cephei Infotech.</p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/#projects"
                className="group inline-flex items-center gap-3 rounded-full bg-ink py-3 pl-6 pr-3 text-sm font-medium text-paper transition-colors hover:bg-accent hover:text-white"
              >
                See selected work
                <span className="grid size-8 place-items-center rounded-full bg-paper text-ink transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
              <Link href="/#contact" className="link-u px-3 py-3 text-sm font-medium">
                Get in touch
              </Link>
            </div>
          </motion.div>
        </div>

        {/* stats strip */}
        <motion.div {...fadeIn(0.85)} className="mt-auto grid grid-cols-2 border-t border-line lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-6 lg:py-8 ${i % 2 ? "pl-5 sm:pl-8" : ""} ${i > 0 ? "lg:border-l lg:border-line lg:pl-8" : ""} ${i % 2 ? "border-l border-line lg:border-l" : ""} ${i < 2 ? "border-b border-line lg:border-b-0" : ""}`}
            >
              <p className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
