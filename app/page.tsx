import { Mail, Github, Linkedin, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    name: "Adopciones CAAM",
    desc: "Gestión de adopciones del Centro de Atención Animal de Morelia.",
    role: "Full stack",
    href: "https://github.com/TonyMed12/Adopciones-CAAM",
    commits: 60,
    people: 7,
    points: [
      "Vistas de administrador y usuario: usuarios, documentos, citas y seguimiento.",
      "Capa de datos con TanStack Query, paginación y logs.",
      "Skeletons y diseño responsive.",
    ],
    stack: ["Next.js", "Supabase", "TanStack Query"],
  },
  {
    name: "ProjeXus",
    desc: "Plataforma de convocatorias con evaluación por jueces y reconocimientos con QR, planeada para ICTI.",
    role: "Frontend",
    href: "https://github.com/TonyMed12/ProjeXus",
    commits: 42,
    people: 4,
    image: "/Project.png",
    points: [
      "Diseño de login, registro y landing.",
      "Dashboards de administrador, participante y juez.",
      "CRUD de instituciones, convocatorias y modal de evaluación.",
    ],
    stack: ["Next.js", "Spring Boot", "Supabase"],
  },
  {
    name: "Kuni",
    desc: "Innovation Fest 2026. Monitoreo remoto de pacientes con enfermedades crónicas.",
    role: "Desarrollo de la app",
    href: "https://github.com/EnrMar17/Kuni",
    commits: 13,
    people: 3,
    points: [
      "Dashboard clínico y flujo de acceso.",
      "Formularios, estadísticas, censo y acciones clínicas.",
      "Integración de las vistas de la app.",
    ],
    stack: ["Next.js", "Supabase", "Zod"],
  },
  {
    name: "RutaSegura ITM",
    desc: "Hackathon de movilidad urbana con mapas.",
    role: "Geolocalización",
    href: "https://github.com/EnrMar17/Hackapony",
    commits: 9,
    people: 4,
    points: [
      "Trazado de rutas con paradas.",
      "Ciclo de vida de reportes y panel de administrador.",
      "Simulador con pausa, velocidad y eventos.",
    ],
    stack: ["Next.js", "MapLibre", "Zustand"],
  },
];

const tech = [
  { group: "Lenguajes", items: ["TypeScript", "JavaScript", "Python", "Java"] },
  { group: "Frontend", items: ["Next.js", "React", "Tailwind CSS", "TanStack Query", "React Hook Form", "Zod"] },
  { group: "Datos y backend", items: ["Supabase", "PostgreSQL", "Spring Boot"] },
  { group: "Mapas y calidad", items: ["MapLibre", "Turf.js", "Vitest", "Playwright", "Storybook"] },
];

const links = [
  { label: "Correo", href: "mailto:enrimar0217@gmail.com", Icon: Mail, text: "enrimar0217@gmail.com" },
  { label: "GitHub", href: "https://github.com/EnrMar17", Icon: Github, text: "EnrMar17" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/enrique-martinez-100895171", Icon: Linkedin, text: "Enrique Martínez" },
];

export default function Home() {
  return (
    <>
      <header role="banner" className="sticky top-0 z-50 border-b border-line bg-background/80 backdrop-blur">
        <nav aria-label="Principal" className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-5 py-3">
          <a href="#inicio" className="font-mono text-sm font-bold tracking-wide text-accent">
            EnrMar<span className="text-foreground">_</span>
          </a>
          <ul className="flex items-center gap-5 text-sm">
            <li><a href="#proyectos" className="text-muted transition hover:text-accent">Proyectos</a></li>
            <li><a href="#tecnologias" className="text-muted transition hover:text-accent">Tecnologías</a></li>
            <li><a href="#contacto" className="text-muted transition hover:text-accent">Contacto</a></li>
          </ul>
        </nav>
      </header>

      <main id="content" className="mx-auto max-w-5xl px-5">
        <section id="inicio" aria-labelledby="hero-title" className="py-20 md:py-28">
          <p className="font-mono text-xs font-bold tracking-[0.25em] text-accent">PORTAFOLIO</p>
          <h1 id="hero-title" className="mt-4 text-5xl font-extrabold tracking-tight md:text-7xl">
            Enrique Martínez
          </h1>
          <div className="mt-5 h-1.5 w-16 rounded-full bg-accent" />
          <p className="mt-6 text-xl font-semibold text-accent md:text-2xl">
            Estudiante de Ingeniería en Sistemas Computacionales
          </p>
          <p className="mt-1 text-lg">Instituto Tecnológico de Morelia</p>
          <p className="mt-3 max-w-xl text-muted">
            Me estoy especializando en tecnologías de desarrollo de software. Construyo
            interfaces, paneles de administración y sistemas que manejan datos.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#proyectos"
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-background transition hover:opacity-90"
            >
              Ver proyectos
            </a>
            <a
              href="#contacto"
              className="rounded-lg border border-line bg-panel px-5 py-2.5 text-sm font-bold transition hover:border-accent"
            >
              Contacto
            </a>
          </div>
        </section>

        <section id="proyectos" aria-labelledby="projects-title" className="py-16">
          <p className="font-mono text-xs font-bold tracking-[0.25em] text-accent">01 · SELECCIÓN</p>
          <h2 id="projects-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
            Proyectos destacados
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <article
                key={p.name}
                className="flex flex-col rounded-2xl border border-line bg-panel p-6 transition hover:-translate-y-1 hover:border-accent"
              >
                <header className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-extrabold">{p.name}</h3>
                  <span className="shrink-0 rounded-full bg-accent px-3 py-1 font-mono text-xs font-bold text-background">
                    {p.role}
                  </span>
                </header>
                <p className="mt-2 text-sm text-muted">{p.desc}</p>

                <p className="mt-5 font-mono text-xs font-bold tracking-[0.2em] text-accent">MI PARTICIPACIÓN</p>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {pt}
                    </li>
                  ))}
                </ul>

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
                  <div className="flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span key={s} className="rounded-full border border-line bg-accent-soft px-3 py-1 text-xs">
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-end justify-between border-t border-line pt-4">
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
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-bold text-accent hover:underline underline-offset-4"
                    >
                      Repositorio <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="tecnologias" aria-labelledby="tech-title" className="py-16">
          <p className="font-mono text-xs font-bold tracking-[0.25em] text-accent">02 · HERRAMIENTAS</p>
          <h2 id="tech-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
            Tecnologías
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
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
          <p className="font-mono text-xs font-bold tracking-[0.25em] text-accent">03 · HABLEMOS</p>
          <h2 id="contact-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
            Contacto
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {links.map(({ label, href, Icon, text }) => (
              <a
                key={label}
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group rounded-2xl border border-line bg-panel p-5 transition hover:-translate-y-1 hover:border-accent"
              >
                <Icon className="h-6 w-6 text-accent" />
                <p className="mt-3 font-mono text-xs font-bold tracking-[0.2em] text-muted">{label.toUpperCase()}</p>
                <p className="mt-1 break-all font-semibold group-hover:text-accent">{text}</p>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer role="contentinfo" className="border-t border-line py-6">
        <p className="mx-auto max-w-5xl px-5 text-sm text-muted">© {new Date().getFullYear()} Enrique Martínez</p>
      </footer>
    </>
  );
}
