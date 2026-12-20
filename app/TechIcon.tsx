import {
  BrainCircuit,
  Compass,
  Database,
  Drama,
  Network,
  RefreshCcw,
  ScanEye,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import {
  siDocker,
  siEslint,
  siGit,
  siGithub,
  siJavascript,
  siMaplibre,
  siNextdotjs,
  siOpenjdk,
  siPostgresql,
  siPython,
  siReact,
  siReacthookform,
  siReactquery,
  siSpringboot,
  siStorybook,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVitest,
  siZod,
  type SimpleIcon,
} from "simple-icons";

const BRANDS: Record<string, SimpleIcon> = {
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Python: siPython,
  Java: siOpenjdk,
  "Next.js": siNextdotjs,
  React: siReact,
  "Tailwind CSS": siTailwindcss,
  "TanStack Query": siReactquery,
  "React Hook Form": siReacthookform,
  Zod: siZod,
  Supabase: siSupabase,
  PostgreSQL: siPostgresql,
  "Spring Boot": siSpringboot,
  MapLibre: siMaplibre,
  Vitest: siVitest,
  Storybook: siStorybook,
  ESLint: siEslint,
  Docker: siDocker,
  Git: siGit,
  GitHub: siGithub,
};

// Conceptos sin logo de marca (en ambos idiomas).
const GENERIC: Record<string, LucideIcon> = {
  SQL: Database,
  "Turf.js": Compass,
  Playwright: Drama,
  "CI/CD": Workflow,
  Scrum: RefreshCcw,
  "Neural networks": BrainCircuit,
  "Redes neuronales": BrainCircuit,
  "Computer vision": ScanEye,
  "Visión por computadora": ScanEye,
  "LLMs & RAG": Sparkles,
  "LLM y RAG": Sparkles,
  "Computer networks": Network,
  "Redes computacionales": Network,
};

/** Los logos muy oscuros (Next.js, GitHub, Java) usan el color del texto para verse en ambos temas. */
function brandColor(hex: string) {
  const n = parseInt(hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luminance < 0.2 ? "currentColor" : `#${hex}`;
}

export default function TechIcon({ name }: { name: string }) {
  const brand = BRANDS[name];
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill={brandColor(brand.hex)} aria-hidden>
        <path d={brand.path} />
      </svg>
    );
  }
  const Icon = GENERIC[name];
  return Icon ? <Icon className="h-4 w-4 shrink-0 text-accent" aria-hidden /> : null;
}
