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
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { content, type Lang, type Project } from "./content";
import Effects from "./Effects";
import LangSwitch from "./LangSwitch";
import TechIcon from "./TechIcon";

const CV_URL = "/cv-enrique-martinez.pdf";

/** Retraso de animación por elemento (escalonado). */
function delay(seconds: number) {
  return { "--d": `${seconds}s` } as React.CSSProperties;
}

function SectionTitle({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  return (
    <div data-reveal>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="mt-2 text-3xl font-extrabold md:text-4xl">
        {title}
      </h2>
    </div>
  );
}

function IconBadge({ Icon }: { Icon: LucideIcon }) {
  return (
    <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-accent-soft">
      <Icon className="h-5 w-5 text-accent" aria-hidden />
    </span>
  );
}

function CodeWindow({ status }: { status: string }) {
  const K = "text-fuchsia-300";
  const P = "text-violet-300";
  const S = "text-emerald-300";
  const D = "text-violet-200/60";
  const q = (v: string) => <span className={S}>&quot;{v}&quot;</span>;
  const lines: React.ReactNode[] = [
    <><span className={K}>const</span> <span className={P}>enrique</span> <span className={D}>= {"{"}</span></>,
    <>{"  "}<span className={P}>role</span><span className={D}>: </span>{q("frontend + full stack")}<span className={D}>,</span></>,
    <>{"  "}<span className={P}>stack</span><span className={D}>: [</span>{q("Next.js")}<span className={D}>, </span>{q("React")}<span className={D}>, </span>{q("TS")}<span className={D}>],</span></>,
    <>{"  "}<span className={P}>data</span><span className={D}>: [</span>{q("Supabase")}<span className={D}>, </span>{q("SQL")}<span className={D}>],</span></>,
    <>{"  "}<span className={P}>status</span><span className={D}>: </span>{q(status)}<span className={D}>,</span></>,
    <><span className={D}>{"};"}</span><span className="caret ml-1 inline-block h-4 w-2 translate-y-0.5 bg-violet-400" /></>,
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0f0b18] shadow-2xl shadow-violet-900/40 ring-1 ring-accent/20">
      <div className="flex items-center gap-2 border-b border-white/10 bg-[#1c1530] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#f87171]" />
        <span className="h-3 w-3 rounded-full bg-[#fbbf24]" />
        <span className="h-3 w-3 rounded-full bg-[#34d399]" />
        <span className="ml-auto font-mono text-xs text-violet-200/60">enrique.ts</span>
      </div>
      <pre className="overflow-x-auto px-5 pb-6 pt-5 font-mono text-[13px] leading-7 text-violet-100" aria-hidden>
        {lines.map((ln, i) => (
          <span key={i} className="code-line block" style={delay(0.6 + i * 0.3)}>
            {ln}
          </span>
        ))}
      </pre>
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs font-bold tracking-[0.25em] text-accent">
      <span aria-hidden className="h-px w-8 bg-gradient-to-r from-transparent to-accent" />
      {children}
    </p>
  );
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
    <div className="relative isolate overflow-x-clip">
      <Effects />

      {/* Fondo con profundidad: brillos difuminados y cuadrícula de puntos */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[1100px] overflow-hidden">
        <div className="glow left-[-10%] top-[-12%] h-[520px] w-[520px]" style={{ background: "var(--glow-1)" }} />
        <div
          className="glow right-[-8%] top-[18%] h-[440px] w-[440px]"
          style={{ background: "var(--glow-2)", animationDelay: "-6s" }}
        />
        <div
          className="dot-grid absolute inset-0"
          style={{ maskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, black 20%, transparent 75%)" }}
        />
      </div>

      <header role="banner" className="sticky top-0 z-50 border-b border-line bg-background/70 backdrop-blur-md">
        <nav aria-label={t.nav.label} className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-5 py-3">
          <a href="#inicio" className="font-mono text-sm font-bold tracking-wide text-accent">
            EnrMar<span className="text-foreground">_</span>
          </a>
          <div className="flex items-center gap-5">
            <ul className="hidden items-center gap-5 text-sm md:flex">
              <li><a href="#proyectos" className="text-muted transition hover:text-accent">{t.nav.projects}</a></li>
              <li><a href="#formacion" className="text-muted transition hover:text-accent">{t.nav.education}</a></li>
              <li><a href="#tecnologias" className="text-muted transition hover:text-accent">{t.nav.tech}</a></li>
              <li><a href="#contacto" className="text-muted transition hover:text-accent">{t.nav.contact}</a></li>
            </ul>
            <LangSwitch lang={lang} aria={t.langSwitch} />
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
          className="grid items-center gap-12 pb-6 pt-14 md:grid-cols-[1.2fr_1fr] md:pb-10 md:pt-20"
        >
          <div>
            <p className="enter inline-flex items-center gap-2 rounded-full border border-line bg-panel/70 px-3 py-1 text-xs font-semibold backdrop-blur">
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {t.hero.status}
            </p>
            <h1
              id="hero-title"
              className="enter text-gradient mt-5 pb-2 text-5xl font-extrabold tracking-tight md:text-7xl"
              style={delay(0.08)}
            >
              Enrique Martínez
            </h1>
            <div className="enter mt-3 flex gap-1.5" style={delay(0.16)} aria-hidden>
              <span className="h-1.5 w-16 rounded-full bg-accent" />
              <span className="h-1.5 w-4 rounded-full bg-accent/40" />
            </div>
            <p className="enter mt-6 text-xl font-semibold text-accent md:text-2xl" style={delay(0.2)}>
              {t.hero.role}
            </p>
            <p className="enter mt-1 text-lg" style={delay(0.24)}>{t.hero.school}</p>
            <p className="enter mt-4 max-w-xl text-muted" style={delay(0.28)}>{t.hero.bio}</p>
            <p className="enter mt-3 inline-flex items-center gap-1.5 text-sm text-muted" style={delay(0.32)}>
              <MapPin className="h-4 w-4" aria-hidden /> {t.hero.location}
            </p>
            <div className="enter mt-8 flex flex-wrap gap-3" style={delay(0.36)}>
              <a
                href="#proyectos"
                className="rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-background shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:shadow-accent/40"
              >
                {t.hero.viewProjects}
              </a>
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-panel/70 px-5 py-2.5 text-sm font-bold backdrop-blur transition hover:-translate-y-0.5 hover:border-accent"
              >
                <Download className="h-4 w-4" aria-hidden /> {t.hero.downloadCv}
              </a>
            </div>

            <dl
              aria-label={t.hero.summaryAria}
              className="enter mt-10 grid grid-cols-2 gap-y-5 border-t border-line pt-6 sm:grid-cols-4"
              style={delay(0.44)}
            >
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end pr-3">
                  <dt className="mt-1.5 font-mono text-[10px] leading-snug tracking-widest text-muted">{s.label}</dt>
                  <dd className="text-3xl font-extrabold leading-none text-accent" data-count={s.value}>
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="enter relative" style={delay(0.3)}>
            <p className="absolute -top-5 left-6 z-10 inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 font-mono text-xs font-bold text-background shadow-lg shadow-accent/30">
              <Trophy className="h-4 w-4" aria-hidden /> {t.hero.award}
            </p>
            <CodeWindow status={t.hero.codeStatus} />
          </div>
        </section>

        <section id="proyectos" aria-labelledby="projects-title" className="py-20">
          <SectionTitle id="projects-title" eyebrow={ps.eyebrow} title={ps.title} />

          <article
            data-reveal
            className="spotlight shine-border group mt-10 overflow-hidden rounded-2xl p-6 md:p-8"
          >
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
            {projects.map((p, i) => (
              <article
                key={p.name}
                data-reveal
                style={delay((i % 2) * 0.12)}
                className="spotlight group flex flex-col rounded-2xl border border-line bg-panel p-6 hover:-translate-y-1 hover:border-accent"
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

        <section id="formacion" aria-labelledby="education-title" className="band py-20">
          <SectionTitle id="education-title" eyebrow={ed.eyebrow} title={ed.title} />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <article data-reveal className="spotlight rounded-2xl border border-line bg-panel p-6 hover:border-accent">
              <IconBadge Icon={GraduationCap} />
              <p className="mt-4 font-mono text-xs font-bold tracking-[0.2em] text-muted">{ed.degreeDate}</p>
              <h3 className="mt-1 text-lg font-extrabold">{ed.degree}</h3>
              <p className="text-sm">Instituto Tecnológico de Morelia (TecNM)</p>
              <p className="mt-3 text-sm text-muted">{ed.degreeDetail}</p>
            </article>

            <article
              data-reveal
              style={delay(0.12)}
              className="spotlight rounded-2xl border border-line bg-panel p-6 hover:border-accent"
            >
              <IconBadge Icon={FlaskConical} />
              <p className="mt-4 font-mono text-xs font-bold tracking-[0.2em] text-muted">{ed.researchDate}</p>
              <h3 className="mt-1 text-lg font-extrabold">{ed.research}</h3>
              <p className="text-sm">{ed.researchVenue}</p>
              <p className="mt-3 text-sm text-muted">{ed.researchDetail}</p>
            </article>

            {t.coursework.map((c, i) => (
              <article
                key={c.name}
                data-reveal
                style={delay((i % 2) * 0.12)}
                className="spotlight flex flex-col rounded-2xl border border-line bg-panel p-6 hover:border-accent"
              >
                <IconBadge Icon={BookOpen} />
                <p className="mt-4 font-mono text-xs font-bold tracking-[0.2em] text-muted">{ed.courseworkLabel}</p>
                <h3 className="mt-1 text-lg font-extrabold">{c.name}</h3>
                <p className="mt-2 text-sm text-muted">{c.desc}</p>
                <div className="mt-auto pt-4">
                  <RepoLink href={c.href} label={ps.repo} />
                </div>
              </article>
            ))}
          </div>

          <div
            data-reveal
            className="mt-6 flex flex-col gap-3 rounded-2xl border border-line bg-panel p-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-4">
              <IconBadge Icon={Award} />
              <div>
                <p className="font-mono text-xs font-bold tracking-[0.2em] text-muted">{ed.coursesDate}</p>
                <p className="font-semibold">{ed.courses}</p>
              </div>
            </div>
            <p className="text-sm text-muted">MOOC · Tecnológico Nacional de México</p>
          </div>
        </section>

        <section id="tecnologias" aria-labelledby="tech-title" className="py-20">
          <SectionTitle id="tech-title" eyebrow={t.techSection.eyebrow} title={t.techSection.title} />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.tech.map((g, i) => (
              <div
                key={g.group}
                data-reveal
                style={delay((i % 3) * 0.1)}
                className="spotlight rounded-2xl border border-line bg-panel p-6 hover:border-accent"
              >
                <p className="font-mono text-xs font-bold tracking-[0.2em] text-accent">{g.group.toUpperCase()}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-accent-soft px-3 py-1 text-sm transition hover:-translate-y-0.5 hover:border-accent"
                    >
                      <TechIcon name={item} />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contacto" aria-labelledby="contact-title" className="band py-20">
          <SectionTitle id="contact-title" eyebrow={t.contact.eyebrow} title={t.contact.title} />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {links.map(({ label, href, Icon, text }, i) => (
              <a
                key={label}
                href={href}
                data-reveal
                style={delay(i * 0.08)}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="spotlight group rounded-2xl border border-line bg-panel p-5 hover:-translate-y-1 hover:border-accent"
              >
                <IconBadge Icon={Icon} />
                <p className="mt-4 font-mono text-xs font-bold tracking-[0.2em] text-muted">{label.toUpperCase()}</p>
                <p className="mt-1 break-all font-semibold group-hover:text-accent">{text}</p>
              </a>
            ))}
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              style={delay(0.24)}
              className="group rounded-2xl border border-accent bg-accent p-5 text-background shadow-lg shadow-accent/25 hover:-translate-y-1"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-background/15">
                <Download className="h-5 w-5" aria-hidden />
              </span>
              <p className="mt-4 font-mono text-xs font-bold tracking-[0.2em] opacity-80">{t.contact.resume}</p>
              <p className="mt-1 font-semibold">{t.contact.downloadCv}</p>
            </a>
          </div>
        </section>
      </main>

      <footer role="contentinfo" className="border-t border-line py-6">
        <p className="mx-auto max-w-5xl px-5 text-sm text-muted">© {new Date().getFullYear()} Enrique Martínez</p>
      </footer>
    </div>
  );
}
