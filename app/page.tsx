import {
  ArrowUpRight,
  Award,
  BookOpen,
  Download,
  FlaskConical,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Trophy,
} from "lucide-react";
import Image from "next/image";

const CV_URL = "/cv-enrique-martinez.pdf";

type Project = {
  name: string;
  date: string;
  context: string;
  desc: string;
  role: string;
  href: string;
  commits: number;
  people: string;
  points: string[];
  stack: string[];
  image?: string;
  award?: string;
};

const featured: Project = {
  name: "RutaSegura ITM",
  date: "11/2026",
  context: "Hackapony ITM 2026",
  desc: "Plataforma de movilidad urbana con mapas para el transporte público de Morelia.",
  role: "Geolocalización",
  href: "https://github.com/EnrMar17/Hackapony",
  commits: 9,
  people: "4",
  award: "1.er lugar · Hackapony ITM 2026",
  points: [
    "Trazado de rutas con paradas (Gris, Naranja, Roja).",
    "Ciclo de vida de reportes ciudadanos y panel de administración.",
    "Simulador con reproducción, pausa, control de velocidad y eventos.",
  ],
  stack: ["Next.js", "MapLibre", "Zustand"],
};

const projects: Project[] = [
  {
    name: "Gestor CFDI",
    date: "2026",
    context: "Despacho contable",
    desc: "Lectura y clasificación de facturas CFDI para un despacho contable.",
    role: "Clasificación y reglas",
    href: "https://github.com/TonyMed12/gestor-cfdi",
    commits: 45,
    people: "6",
    points: [
      "Clasificación automática de facturas CFDI.",
      "Deducibilidad sugerida según el tipo de gasto.",
      "Bandeja de revisión ordenada por riesgo.",
    ],
    stack: ["Next.js", "Supabase", "SQL"],
  },
  {
    name: "Kuni",
    date: "09/2026",
    context: "Innovation Fest 2026",
    desc: "Monitoreo remoto de pacientes con enfermedades crónicas.",
    role: "Desarrollo de la app",
    href: "https://github.com/EnrMar17/Kuni",
    commits: 13,
    people: "5",
    points: [
      "Dashboard clínico y flujo de acceso.",
      "Formularios, estadísticas, censo y acciones clínicas.",
      "Integración de las vistas de la app con Stitch.",
    ],
    stack: ["Next.js", "Supabase", "Zod"],
  },
  {
    name: "Adopciones CAAM",
    date: "08/2025 – 12/2025",
    context: "Centro de Atención Animal de Morelia",
    desc: "Plataforma de gestión de adopciones de mascotas.",
    role: "Full stack",
    href: "https://github.com/TonyMed12/Adopciones-CAAM",
    commits: 60,
    people: "7",
    points: [
      "Vistas de administrador y usuario: usuarios, documentos, citas y seguimiento.",
      "Capa de datos con TanStack Query, paginación y logs.",
      "Skeletons y diseño responsive.",
    ],
    stack: ["Next.js", "Supabase", "TanStack Query"],
  },
  {
    name: "ProjeXus",
    date: "01/2025 – 06/2025",
    context: "Convocatorias para ICTI",
    desc: "Convocatorias con evaluación por jueces y reconocimientos con QR.",
    role: "Frontend",
    href: "https://github.com/TonyMed12/ProjeXus",
    commits: 42,
    people: "4",
    image: "/Project.png",
    points: [
      "Diseño de login, registro y landing.",
      "Dashboards de administrador, participante y juez.",
      "CRUD de instituciones, convocatorias y modal de evaluación.",
    ],
    stack: ["Next.js", "Spring Boot", "Supabase"],
  },
];

const totalCommits = [featured, ...projects].reduce((sum, p) => sum + p.commits, 0);

const stats = [
  { value: `${projects.length + 1}`, label: "PROYECTOS EN EQUIPO" },
  { value: `${totalCommits}`, label: "COMMITS" },
  { value: "9.º", label: "SEMESTRE" },
  { value: "91.7", label: "PROMEDIO" },
];

const coursework = [
  {
    name: "Inteligencia Artificial",
    desc: "Redes neuronales, visión por computadora y búsqueda, aplicadas en prácticas y proyectos finales, entre ellos generación de imágenes con IA.",
    href: "https://github.com/EnrMar17/IA",
  },
  {
    name: "Tópicos Web y Móvil",
    desc: "Apps web y móviles con servicios en contenedores y automatización con CI/CD, en proyectos individuales y de equipo.",
    href: "https://github.com/EnrMar17/TopicosWeb_movil",
  },
];

const tech = [
  { group: "Lenguajes", items: ["TypeScript", "JavaScript", "Python", "Java", "SQL"] },
  { group: "Frontend", items: ["Next.js", "React", "Tailwind CSS", "TanStack Query", "React Hook Form", "Zod"] },
  { group: "Datos y backend", items: ["Supabase", "PostgreSQL", "Spring Boot"] },
  { group: "Mapas y calidad", items: ["MapLibre", "Turf.js", "Vitest", "Playwright", "Storybook", "ESLint"] },
  { group: "DevOps e IA", items: ["Docker", "CI/CD", "Redes neuronales", "Visión por computadora", "LLM y RAG"] },
  { group: "Prácticas", items: ["Git", "GitHub", "Scrum", "Redes computacionales"] },
];

const links = [
  { label: "Correo", href: "mailto:enrimar0217@gmail.com", Icon: Mail, text: "enrimar0217@gmail.com" },
  { label: "GitHub", href: "https://github.com/EnrMar17", Icon: Github, text: "EnrMar17" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/enrique-martinez-100895171", Icon: Linkedin, text: "Enrique Martínez" },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-xs font-bold tracking-[0.25em] text-accent">{children}</p>;
}

function Chip({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full border border-line bg-accent-soft px-3 py-1 text-xs">{children}</span>;
}

function RepoLink({ href, label = "Repositorio" }: { href: string; label?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-sm font-bold text-accent underline-offset-4 hover:underline"
    >
      {label} <ArrowUpRight className="h-4 w-4" aria-hidden />
    </a>
  );
}

function ProjectMeta({ p }: { p: Project }) {
  return (
    <div className="flex items-end justify-between gap-4 border-t border-line pt-4">
      <div className="flex gap-6">
        <div>
          <p className="text-2xl font-extrabold leading-none text-accent">{p.commits}</p>
          <p className="mt-1 font-mono text-[10px] tracking-widest text-muted">COMMITS</p>
        </div>
        <div>
          <p className="text-2xl font-extrabold leading-none text-accent">{p.people}</p>
          <p className="mt-1 font-mono text-[10px] tracking-widest text-muted">PERSONAS</p>
        </div>
      </div>
      <RepoLink href={p.href} />
    </div>
  );
}

function Points({ points }: { points: string[] }) {
  return (
    <ul className="mt-2 space-y-1.5 text-sm">
      {points.map((pt) => (
        <li key={pt} className="flex gap-2">
          <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          {pt}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <header role="banner" className="sticky top-0 z-50 border-b border-line bg-background/80 backdrop-blur">
        <nav aria-label="Principal" className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-5 py-3">
          <a href="#inicio" className="font-mono text-sm font-bold tracking-wide text-accent">
            EnrMar<span className="text-foreground">_</span>
          </a>
          <div className="flex items-center gap-5">
            <ul className="hidden items-center gap-5 text-sm sm:flex">
              <li><a href="#proyectos" className="text-muted transition hover:text-accent">Proyectos</a></li>
              <li><a href="#formacion" className="text-muted transition hover:text-accent">Formación</a></li>
              <li><a href="#tecnologias" className="text-muted transition hover:text-accent">Tecnologías</a></li>
              <li><a href="#contacto" className="text-muted transition hover:text-accent">Contacto</a></li>
            </ul>
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-accent px-3 py-1.5 text-sm font-bold text-accent transition hover:bg-accent hover:text-background"
            >
              <Download className="h-4 w-4" aria-hidden /> CV
            </a>
          </div>
        </nav>
      </header>

      <main id="content" className="mx-auto max-w-5xl px-5">
        <section
          id="inicio"
          aria-labelledby="hero-title"
          className="grid items-center gap-10 py-16 md:grid-cols-[1.35fr_1fr] md:py-24"
        >
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 text-xs font-semibold">
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Buscando residencia profesional
            </p>
            <h1 id="hero-title" className="mt-5 text-5xl font-extrabold tracking-tight md:text-7xl">
              Enrique Martínez
            </h1>
            <div className="mt-5 h-1.5 w-16 rounded-full bg-accent" />
            <p className="mt-6 text-xl font-semibold text-accent md:text-2xl">Frontend y full stack</p>
            <p className="mt-1 text-lg">Ingeniería en Sistemas Computacionales · Instituto Tecnológico de Morelia</p>
            <p className="mt-4 max-w-xl text-muted">
              Construyo interfaces, paneles de administración y sistemas que manejan datos con Next.js, React,
              TypeScript y Supabase, trabajando en equipos de 4 a 7 personas con Scrum.
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted">
              <MapPin className="h-4 w-4" aria-hidden /> Morelia, Michoacán
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#proyectos"
                className="rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-background transition hover:opacity-90"
              >
                Ver proyectos
              </a>
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-panel px-5 py-2.5 text-sm font-bold transition hover:border-accent"
              >
                <Download className="h-4 w-4" aria-hidden /> Descargar CV
              </a>
            </div>
          </div>

          <aside aria-label="Resumen" className="rounded-2xl border border-line bg-panel p-6">
            <div className="flex items-center gap-3 rounded-xl bg-accent p-4 text-background">
              <Trophy className="h-8 w-8 shrink-0" aria-hidden />
              <div>
                <p className="font-mono text-[10px] font-bold tracking-[0.2em] opacity-80">RECONOCIMIENTO</p>
                <p className="font-extrabold leading-tight">1.er lugar · Hackapony ITM 2026</p>
              </div>
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse rounded-xl border border-line p-4">
                  <dt className="mt-2 font-mono text-[10px] tracking-widest text-muted">{s.label}</dt>
                  <dd className="text-3xl font-extrabold leading-none text-accent">{s.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </section>

        <section id="proyectos" aria-labelledby="projects-title" className="py-16">
          <Eyebrow>01 · SELECCIÓN</Eyebrow>
          <h2 id="projects-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
            Proyectos destacados
          </h2>

          <article className="relative mt-10 overflow-hidden rounded-2xl border-2 border-accent bg-panel p-6 md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-mono text-xs font-bold text-background">
                  <Award className="h-3.5 w-3.5" aria-hidden /> {featured.award}
                </p>
                <h3 className="mt-3 text-2xl font-extrabold md:text-3xl">{featured.name}</h3>
                <p className="mt-1 font-mono text-xs text-muted">
                  {featured.date} · {featured.role}
                </p>
              </div>
            </div>
            <div className="mt-4 grid gap-6 md:grid-cols-2">
              <div>
                <p className="text-muted">{featured.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {featured.stack.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-mono text-xs font-bold tracking-[0.2em] text-accent">MI PARTICIPACIÓN</p>
                <Points points={featured.points} />
              </div>
            </div>
            <div className="mt-6">
              <ProjectMeta p={featured} />
            </div>
          </article>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <article
                key={p.name}
                className="flex flex-col rounded-2xl border border-line bg-panel p-6 transition hover:-translate-y-1 hover:border-accent"
              >
                <header className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-extrabold">{p.name}</h3>
                    <p className="mt-0.5 font-mono text-xs text-muted">
                      {p.date} · {p.context}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-accent px-3 py-1 font-mono text-xs font-bold text-background">
                    {p.role}
                  </span>
                </header>
                <p className="mt-3 text-sm text-muted">{p.desc}</p>

                <p className="mt-5 font-mono text-xs font-bold tracking-[0.2em] text-accent">MI PARTICIPACIÓN</p>
                <Points points={p.points} />

                {p.image && (
                  <Image
                    src={p.image}
                    alt={`Captura de ${p.name}`}
                    width={900}
                    height={520}
                    className="mt-5 rounded-lg border border-line"
                  />
                )}

                <div className="mt-auto pt-6">
                  <div className="mb-4 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>
                  <ProjectMeta p={p} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="formacion" aria-labelledby="education-title" className="py-16">
          <Eyebrow>02 · TRAYECTORIA</Eyebrow>
          <h2 id="education-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
            Formación
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-line bg-panel p-6">
              <GraduationCap className="h-6 w-6 text-accent" aria-hidden />
              <p className="mt-3 font-mono text-xs font-bold tracking-[0.2em] text-muted">2022 – PRESENTE</p>
              <h3 className="mt-1 text-lg font-extrabold">Ingeniería en Sistemas Computacionales</h3>
              <p className="text-sm">Instituto Tecnológico de Morelia (TecNM)</p>
              <p className="mt-3 text-sm text-muted">
                Especialidad en Tecnologías de Desarrollo de Software · 9.º semestre · Promedio 91.7
              </p>
            </article>

            <article className="rounded-2xl border border-line bg-panel p-6">
              <FlaskConical className="h-6 w-6 text-accent" aria-hidden />
              <p className="mt-3 font-mono text-xs font-bold tracking-[0.2em] text-muted">12/2025 · INVESTIGACIÓN</p>
              <h3 className="mt-1 text-lg font-extrabold">Asistentes virtuales de dominio específico</h3>
              <p className="text-sm">Protocolo · Jornadas de Investigación de Pregrado 2025.3</p>
              <p className="mt-3 text-sm text-muted">
                Asistente conversacional para el TecNM Morelia con LLM, fine-tuning y RAG, con niveles de acceso y
                evaluación con SUS y UMUX-LITE. Asesor: J. Guadalupe Ramos Díaz.
              </p>
            </article>

            {coursework.map((c) => (
              <article key={c.name} className="flex flex-col rounded-2xl border border-line bg-panel p-6">
                <BookOpen className="h-6 w-6 text-accent" aria-hidden />
                <p className="mt-3 font-mono text-xs font-bold tracking-[0.2em] text-muted">PRÁCTICAS DE CURSO</p>
                <h3 className="mt-1 text-lg font-extrabold">{c.name}</h3>
                <p className="mt-2 text-sm text-muted">{c.desc}</p>
                <div className="mt-auto pt-4">
                  <RepoLink href={c.href} />
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-line bg-panel p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <Award className="h-6 w-6 shrink-0 text-accent" aria-hidden />
              <div>
                <p className="font-mono text-xs font-bold tracking-[0.2em] text-muted">01/2026 · CURSOS</p>
                <p className="font-semibold">Propedéutico de Inteligencia Artificial y Propedéutico Nube</p>
              </div>
            </div>
            <p className="text-sm text-muted">MOOC · Tecnológico Nacional de México</p>
          </div>
        </section>

        <section id="tecnologias" aria-labelledby="tech-title" className="py-16">
          <Eyebrow>03 · HERRAMIENTAS</Eyebrow>
          <h2 id="tech-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
            Tecnologías
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tech.map((g) => (
              <div key={g.group} className="rounded-2xl border border-line bg-panel p-6">
                <p className="font-mono text-xs font-bold tracking-[0.2em] text-accent">{g.group.toUpperCase()}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <span key={t} className="rounded-full border border-line bg-accent-soft px-3 py-1 text-sm">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contacto" aria-labelledby="contact-title" className="py-16">
          <Eyebrow>04 · HABLEMOS</Eyebrow>
          <h2 id="contact-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
            Contacto
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {links.map(({ label, href, Icon, text }) => (
              <a
                key={label}
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group rounded-2xl border border-line bg-panel p-5 transition hover:-translate-y-1 hover:border-accent"
              >
                <Icon className="h-6 w-6 text-accent" aria-hidden />
                <p className="mt-3 font-mono text-xs font-bold tracking-[0.2em] text-muted">{label.toUpperCase()}</p>
                <p className="mt-1 break-all font-semibold group-hover:text-accent">{text}</p>
              </a>
            ))}
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-accent bg-accent p-5 text-background transition hover:-translate-y-1"
            >
              <Download className="h-6 w-6" aria-hidden />
              <p className="mt-3 font-mono text-xs font-bold tracking-[0.2em] opacity-80">CURRÍCULUM</p>
              <p className="mt-1 font-semibold">Descargar CV (PDF)</p>
            </a>
          </div>
        </section>
      </main>

      <footer role="contentinfo" className="border-t border-line py-6">
        <p className="mx-auto max-w-5xl px-5 text-sm text-muted">© {new Date().getFullYear()} Enrique Martínez</p>
      </footer>
    </>
  );
}
