"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { education, experience, profile } from "@/data/portfolio";
import { Container, Reveal, cn } from "../ui";

// Headline is the resume summary's closing line; words in `em` render in italic serif.
const headline = "Passionate about solving real-world problems with tech.".split(" ");
const em = new Set(["real-world", "problems"]);

// Everything below is taken from the resume.
const pillars = [
  {
    title: "MERN stack",
    detail: "React.js, Node.js, Express.js and MongoDB: a CRM backend at Acryonix and an e-learning platform with Razorpay payments.",
  },
  {
    title: "Python",
    detail: "A Django backend for GenFitPlan, and a YOLOv8 model trained and fine-tuned for stock detection at HackNUThon.",
  },
  {
    title: "AI integrations",
    detail: "Personalised workout and diet plans generated with Gemini AI, plus a real-time AI assistant chatbot.",
  },
];

function Word({ word, italic, progress, range }: { word: string; italic: boolean; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className={cn("mr-[0.22em] inline-block", italic && "font-serif font-normal italic")}>
      {word}
    </motion.span>
  );
}

export function About() {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.55"] });
  const current = experience.find((e) => e.current);
  const intern = experience.find((e) => !e.current);

  const facts = [
    ["Based in", profile.location],
    ["Currently", `${current?.role}, ${current?.company}`],
    ["Studying", `${education.degree}, ${education.school}`],
    ["Status", profile.openToWork ? "Open to opportunities" : "Not looking right now"],
  ];

  return (
    <section id="about" className="py-24 sm:py-32 lg:py-40">
      <Container>
        <Reveal>
          <p className="label mb-8 flex items-center gap-3 text-muted">
            <span className="inline-block h-px w-8 bg-accent" />
            About me
          </p>
        </Reveal>

        <h2
          ref={ref}
          className="max-w-[16ch] font-display text-[clamp(2.4rem,6.4vw,5.75rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
        >
          {headline.map((w, i) => (
            <Word
              key={i}
              word={w}
              italic={em.has(w)}
              progress={scrollYProgress}
              range={[i / headline.length, (i + 1) / headline.length]}
            />
          ))}
        </h2>

        <div className="mt-16 grid gap-14 sm:mt-20 lg:grid-cols-12 lg:gap-8">
          {/* portrait */}
          <Reveal className="lg:col-span-4">
            <div className="relative mx-auto aspect-[5/4] w-full max-w-sm sm:aspect-[4/5] overflow-hidden rounded-[28px] bg-ink text-paper lg:sticky lg:top-28 lg:mx-0">
              {profile.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={profile.photo} alt={profile.name} className="size-full object-cover" />
              ) : (
                <div className="flex size-full flex-col justify-between p-7">
                  <span className="self-start rounded-full bg-accent px-3 py-1 text-xs font-medium text-white">{profile.role}</span>
                  <div>
                    <p className="font-display text-5xl font-semibold leading-none tracking-tight">Shivangi</p>
                    <p className="mt-1 font-serif text-6xl italic leading-none">
                      Gohel<span className="text-accent">.</span>
                    </p>
                    <p className="label mt-6 text-paper/60">{profile.location}</p>
                  </div>
                </div>
              )}
            </div>
          </Reveal>

          {/* story + focus */}
          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal className="space-y-5 text-lg leading-relaxed text-muted sm:text-xl">
              <p>
                I&apos;m a <span className="text-ink">full-stack web developer</span> who builds modern apps with MERN, Python and AI
                integrations, currently pursuing a B.Tech at {education.school}.
              </p>
              <p>
                At {current?.company} I work on web applications, business dashboards and the company&apos;s Next.js website. At{" "}
                {intern?.company} I built REST APIs and MongoDB schemas for a CRM and containerised it with Docker.
              </p>
            </Reveal>

            <div className="mt-14">
              <Reveal>
                <p className="label mb-2 text-muted">What I work with</p>
              </Reveal>
              <div>
                {pillars.map((p, i) => (
                  <Reveal
                    key={p.title}
                    delay={i * 0.08}
                    className="group grid gap-2 border-t border-line py-6 last:border-b sm:grid-cols-[11rem_1fr] sm:gap-8"
                  >
                    <>
                      <h3 className="flex items-center gap-3 self-start font-display text-xl font-semibold tracking-tight">
                        <span className="inline-block size-1.5 rounded-full bg-accent transition-transform duration-300 group-hover:scale-[2]" />
                        {p.title}
                      </h3>
                      <p className="text-muted">{p.detail}</p>
                    </>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>

        <dl className="mt-20 grid gap-x-8 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
          {facts.map(([k, v], i) => (
            <Reveal key={k} delay={i * 0.06} className="flex flex-col gap-1.5 border-t border-ink py-5">
              <dt className="label text-muted">{k}</dt>
              <dd className="text-lg">{v}</dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
