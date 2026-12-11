import type { CSSProperties } from "react";
import { AudioLines, ChartColumn, Database, Network, type LucideIcon } from "lucide-react";
import {
  siClerk,
  siCloudinary,
  siCss,
  siDjango,
  siDocker,
  siExpress,
  siGit,
  siGitlab,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siMongodb,
  siMongoose,
  siMui,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPostman,
  siPython,
  siRazorpay,
  siReact,
  siRender,
  siScikitlearn,
  siShadcnui,
  siSqlite,
  siTailwindcss,
  siTensorflow,
  siTypescript,
  siVercel,
  siYolo,
  siYoutube,
  type SimpleIcon,
} from "simple-icons";
import { cn } from "@/lib/cn";

// Brand logos from Simple Icons (CC0). Skills without an official mark use a neutral Lucide glyph.
const brand: Record<string, SimpleIcon> = {
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  Python: siPython,
  Java: siOpenjdk,
  HTML: siHtml5,
  CSS: siCss,
  "React.js": siReact,
  "Next.js": siNextdotjs,
  "Tailwind CSS": siTailwindcss,
  "shadcn/ui": siShadcnui,
  "Material UI": siMui,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  NestJS: siNestjs,
  Django: siDjango,
  PostgreSQL: siPostgresql,
  MongoDB: siMongodb,
  Mongoose: siMongoose,
  SQLite: siSqlite,
  "Scikit-learn": siScikitlearn,
  TensorFlow: siTensorflow,
  YOLOv8: siYolo,
  "Gemini API": siGooglegemini,
  Git: siGit,
  GitLab: siGitlab,
  Docker: siDocker,
  Vercel: siVercel,
  Render: siRender,
  Cloudinary: siCloudinary,
  Postman: siPostman,
  Clerk: siClerk,
  Razorpay: siRazorpay,
  "YouTube API": siYoutube,
};

const generic: Record<string, LucideIcon> = {
  SQL: Database,
  Recharts: ChartColumn,
  "REST APIs": Network,
  Vapi: AudioLines,
};

/** Near-black brand colours would vanish on the ink pill and in dark mode, so those fall back to the text colour. */
function brandColor(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum < 0.2 ? "currentColor" : `#${hex}`;
}

/** The colour a skill lights up in: its brand colour, or the site accent for generic glyphs. */
export function skillColor(skill: string) {
  const icon = brand[skill];
  return icon ? brandColor(icon.hex) : "var(--accent)";
}

/**
 * Renders the skill's logo in the current text colour. It switches to the brand colour
 * when a `group` ancestor is hovered, or when `active` is set.
 */
export function SkillIcon({ skill, active, className }: { skill: string; active?: boolean; className?: string }) {
  const icon = brand[skill];
  const base = cn(
    "shrink-0 transition-colors duration-300",
    active ? "text-(--brand)" : "group-hover:text-(--brand) group-focus-visible:text-(--brand)",
    className,
  );

  if (icon) {
    return (
      <svg
        role="img"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={base}
        style={{ "--brand": brandColor(icon.hex) } as CSSProperties}
      >
        <path d={icon.path} />
      </svg>
    );
  }

  const Glyph = generic[skill];
  if (!Glyph) return null;
  return <Glyph aria-hidden="true" strokeWidth={1.75} className={base} style={{ "--brand": "var(--accent)" } as CSSProperties} />;
}
