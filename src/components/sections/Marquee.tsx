const words = [
  "React.js",
  "Next.js",
  "Node.js",
  "NestJS",
  "MongoDB",
  "PostgreSQL",
  "Django",
  "TypeScript",
  "Gemini AI",
  "YOLOv8",
  "Docker",
  "Tailwind CSS",
];

/** Running band of the core stack: a visual hinge between hero and about. */
export function Marquee() {
  const row = (hidden?: boolean) => (
    <div aria-hidden={hidden} className="flex shrink-0 items-center">
      {words.map((w) => (
        <span key={w} className="flex items-center">
          <span className="px-6 font-display text-3xl font-semibold tracking-tight sm:px-10 sm:text-5xl">{w}</span>
          <span className="font-serif text-3xl text-accent sm:text-5xl">✳</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="overflow-hidden bg-ink py-6 text-on-ink sm:py-8" aria-label="Core technologies">
      <div className="marquee flex w-max">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}
