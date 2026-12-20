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
import { content, type Lang, type Project } from "./content";
import LangSwitch from "./LangSwitch";

const CV_URL = "/cv-enrique-martinez.pdf";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-xs font-bold tracking-[0.25em] text-accent">{children}</p>;
}

function Chip({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full border border-line bg-accent-soft px-3 py-1 text-xs">{children}</span>;
}

function RepoLink({ href, label }: { href: string; label: string }) {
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

function ProjectMeta({ p, people, repo }: { p: Project; people: string; repo: string }) {
  return (
    <div className="flex items-end justify-between gap-4 border-t border-line pt-4">
      <div className="flex gap-6">
        <div>
          <p className="text-2xl font-extrabold leading-none text-accent">{p.commits}</p>
          <p className="mt-1 font-mono text-[10px] tracking-widest text-muted">COMMITS</p>
        </div>
        <div>
          <p className="text-2xl font-extrabold leading-none text-accent">{p.people}</p>
          <p className="mt-1 font-mono text-[10px] tracking-widest text-muted">{people}</p>
        </div>
      </div>
      <RepoLink href={p.href} label={repo} />
    </div>
  );
}

function ProjectCover({ p, alt, tall = false }: { p: Project; alt: string; tall?: boolean }) {
  const { logo, from, to, accent } = p.cover;
  const svg = logo.endsWith(".svg");
  return (
    <div
      className={`relative isolate flex items-center justify-center overflow-hidden rounded-xl ${tall ? "h-48 md:h-56" : "h-40"}`}
      style={{ backgroundImage: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      {/* textura de puntos */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-25"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,.55) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
          maskImage: "linear-gradient(120deg, black 20%, transparent 85%)",
        }}
      />
      {/* brillos con el color de acento de la marca */}
      <div aria-hidden className="absolute -right-12 -top-16 -z-10 h-48 w-48 rounded-full opacity-60 blur-3xl" style={{ background: accent }} />
      <div aria-hidden className="absolute -bottom-20 -left-10 -z-10 h-40 w-40 rounded-full opacity-30 blur-3xl" style={{ background: accent }} />
      {/* logo grande y tenue de fondo */}
      <Image
        src={logo}
        alt=""
        aria-hidden
        width={200}
        height={200}
        unoptimized={svg}
        className="pointer-events-none absolute -bottom-10 -right-6 -z-10 h-44 w-44 rotate-12 object-contain opacity-[0.12] brightness-0 invert"
      />
      {/* logo principal */}
      <div
        className={`grid place-items-center rounded-2xl bg-white shadow-2xl ring-4 ring-white/20 transition duration-300 group-hover:-translate-y-1 group-hover:scale-105 ${tall ? "h-28 w-28 p-4" : "h-24 w-24 p-3.5"}`}
      >
        <Image src={logo} alt={alt} width={160} height={160} unoptimized={svg} className="h-full w-full object-contain" />
      </div>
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

export default function Portfolio({ lang }: { lang: Lang }) {
  const t = content[lang];
  const { featured, projects } = t;
  const ps = t.projectsSection;
  const ed = t.education;

  const totalCommits = [featured, ...projects].reduce((sum, p) => sum + p.commits, 0);

  const stats = [
    { value: `${projects.length + 1}`, label: t.stats.projects },
    { value: `${totalCommits}`, label: t.stats.commits },
    { value: t.stats.semesterValue, label: t.stats.semester },
    { value: "91.7", label: t.stats.gpa },
  ];

  const links = [
    { label: t.contact.email, href: "mailto:enrimar0217@gmail.com", Icon: Mail, text: "enrimar0217@gmail.com" },
    { label: "GitHub", href: "https://github.com/EnrMar17", Icon: Github, text: "EnrMar17" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/enrique-martinez-100895171", Icon: Linkedin, text: "Enrique Martínez" },
  ];

  return (
    <>
      <header role="banner" className="sticky top-0 z-50 border-b border-line bg-background/80 backdrop-blur">
        <nav aria-label={t.nav.label} className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-5 py-3">
          <a href="#inicio" className="font-mono text-sm font-bold tracking-wide text-accent">
            EnrMar<span className="text-foreground">_</span>
          </a>
          <div className="flex items-center gap-5">
            <ul className="hidden items-center gap-5 text-sm sm:flex">
              <li><a href="#proyectos" className="text-muted transition hover:text-accent">{t.nav.projects}</a></li>
              <li><a href="#formacion" className="text-muted transition hover:text-accent">{t.nav.education}</a></li>
              <li><a href="#tecnologias" className="text-muted transition hover:text-accent">{t.nav.tech}</a></li>
              <li><a href="#contacto" className="text-muted transition hover:text-accent">{t.nav.contact}</a></li>
            </ul>
            <LangSwitch lang={lang} label={t.switchTo.label} aria={t.switchTo.aria} />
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
              {t.hero.status}
            </p>
            <h1 id="hero-title" className="mt-5 text-5xl font-extrabold tracking-tight md:text-7xl">
              Enrique Martínez
            </h1>
            <div className="mt-5 h-1.5 w-16 rounded-full bg-accent" />
            <p className="mt-6 text-xl font-semibold text-accent md:text-2xl">{t.hero.role}</p>
            <p className="mt-1 text-lg">{t.hero.school}</p>
            <p className="mt-4 max-w-xl text-muted">{t.hero.bio}</p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted">
              <MapPin className="h-4 w-4" aria-hidden /> {t.hero.location}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#proyectos"
                className="rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-background transition hover:opacity-90"
              >
                {t.hero.viewProjects}
              </a>
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-panel px-5 py-2.5 text-sm font-bold transition hover:border-accent"
              >
                <Download className="h-4 w-4" aria-hidden /> {t.hero.downloadCv}
              </a>
            </div>
          </div>

          <aside aria-label={t.hero.summaryAria} className="rounded-2xl border border-line bg-panel p-6">
            <div className="flex items-center gap-3 rounded-xl bg-accent p-4 text-background">
              <Trophy className="h-8 w-8 shrink-0" aria-hidden />
              <div>
                <p className="font-mono text-[10px] font-bold tracking-[0.2em] opacity-80">{t.hero.awardLabel}</p>
                <p className="font-extrabold leading-tight">{t.hero.award}</p>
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
          <Eyebrow>{ps.eyebrow}</Eyebrow>
          <h2 id="projects-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
            {ps.title}
          </h2>

          <article className="group relative mt-10 overflow-hidden rounded-2xl border-2 border-accent bg-panel p-6 md:p-8">
            <ProjectCover p={featured} alt={ps.logo.replace("{name}", featured.name)} tall />
            <div className="mt-6 flex flex-wrap items-start justify-between gap-3">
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
                <p className="font-mono text-xs font-bold tracking-[0.2em] text-accent">{ps.contribution}</p>
                <Points points={featured.points} />
              </div>
            </div>
            <div className="mt-6">
              <ProjectMeta p={featured} people={ps.people} repo={ps.repo} />
            </div>
          </article>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <article
                key={p.name}
                className="group flex flex-col rounded-2xl border border-line bg-panel p-6 transition hover:-translate-y-1 hover:border-accent"
              >
                <ProjectCover p={p} alt={ps.logo.replace("{name}", p.name)} />
                <header className="mt-5 flex items-start justify-between gap-3">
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

                <p className="mt-5 font-mono text-xs font-bold tracking-[0.2em] text-accent">{ps.contribution}</p>
                <Points points={p.points} />

                <div className="mt-auto pt-6">
                  <div className="mb-4 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>
                  <ProjectMeta p={p} people={ps.people} repo={ps.repo} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="formacion" aria-labelledby="education-title" className="py-16">
          <Eyebrow>{ed.eyebrow}</Eyebrow>
          <h2 id="education-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
            {ed.title}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-line bg-panel p-6">
              <GraduationCap className="h-6 w-6 text-accent" aria-hidden />
              <p className="mt-3 font-mono text-xs font-bold tracking-[0.2em] text-muted">{ed.degreeDate}</p>
              <h3 className="mt-1 text-lg font-extrabold">{ed.degree}</h3>
              <p className="text-sm">Instituto Tecnológico de Morelia (TecNM)</p>
              <p className="mt-3 text-sm text-muted">{ed.degreeDetail}</p>
            </article>

            <article className="rounded-2xl border border-line bg-panel p-6">
              <FlaskConical className="h-6 w-6 text-accent" aria-hidden />
              <p className="mt-3 font-mono text-xs font-bold tracking-[0.2em] text-muted">{ed.researchDate}</p>
              <h3 className="mt-1 text-lg font-extrabold">{ed.research}</h3>
              <p className="text-sm">{ed.researchVenue}</p>
              <p className="mt-3 text-sm text-muted">{ed.researchDetail}</p>
            </article>

            {t.coursework.map((c) => (
              <article key={c.name} className="flex flex-col rounded-2xl border border-line bg-panel p-6">
                <BookOpen className="h-6 w-6 text-accent" aria-hidden />
                <p className="mt-3 font-mono text-xs font-bold tracking-[0.2em] text-muted">{ed.courseworkLabel}</p>
                <h3 className="mt-1 text-lg font-extrabold">{c.name}</h3>
                <p className="mt-2 text-sm text-muted">{c.desc}</p>
                <div className="mt-auto pt-4">
                  <RepoLink href={c.href} label={ps.repo} />
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-line bg-panel p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <Award className="h-6 w-6 shrink-0 text-accent" aria-hidden />
              <div>
                <p className="font-mono text-xs font-bold tracking-[0.2em] text-muted">{ed.coursesDate}</p>
                <p className="font-semibold">{ed.courses}</p>
              </div>
            </div>
            <p className="text-sm text-muted">MOOC · Tecnológico Nacional de México</p>
          </div>
        </section>

        <section id="tecnologias" aria-labelledby="tech-title" className="py-16">
          <Eyebrow>{t.techSection.eyebrow}</Eyebrow>
          <h2 id="tech-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
            {t.techSection.title}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.tech.map((g) => (
              <div key={g.group} className="rounded-2xl border border-line bg-panel p-6">
                <p className="font-mono text-xs font-bold tracking-[0.2em] text-accent">{g.group.toUpperCase()}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <span key={item} className="rounded-full border border-line bg-accent-soft px-3 py-1 text-sm">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contacto" aria-labelledby="contact-title" className="py-16">
          <Eyebrow>{t.contact.eyebrow}</Eyebrow>
          <h2 id="contact-title" className="mt-2 text-3xl font-extrabold md:text-4xl">
            {t.contact.title}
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
              <p className="mt-3 font-mono text-xs font-bold tracking-[0.2em] opacity-80">{t.contact.resume}</p>
              <p className="mt-1 font-semibold">{t.contact.downloadCv}</p>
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
