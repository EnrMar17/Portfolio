export type Lang = "en" | "es";

export const LANGS: Lang[] = ["en", "es"];

export const HOME: Record<Lang, string> = { es: "/", en: "/en" };

export type Project = {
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
  cover: Cover;
  award?: string;
};

/** Portada de la tarjeta: logo del proyecto sobre un degradado con los colores de su marca. */
export type Cover = { logo: string; from: string; to: string; accent: string };

type Content = {
  meta: { title: string; description: string };
  nav: { label: string; projects: string; education: string; tech: string; contact: string };
  langSwitch: string;
  hero: {
    status: string;
    role: string;
    school: string;
    bio: string;
    location: string;
    viewProjects: string;
    downloadCv: string;
    summaryAria: string;
    awardLabel: string;
    award: string;
    codeStatus: string;
  };
  stats: { projects: string; commits: string; semesterValue: string; semester: string; gpa: string };
  projectsSection: { eyebrow: string; title: string; contribution: string; people: string; repo: string; logo: string };
  featured: Project;
  projects: Project[];
  education: {
    eyebrow: string;
    title: string;
    degreeDate: string;
    degree: string;
    degreeDetail: string;
    researchDate: string;
    research: string;
    researchVenue: string;
    researchDetail: string;
    courseworkLabel: string;
    coursesDate: string;
    courses: string;
  };
  coursework: { name: string; desc: string; href: string }[];
  techSection: { eyebrow: string; title: string };
  tech: { group: string; items: string[] }[];
  contact: { eyebrow: string; title: string; email: string; resume: string; downloadCv: string };
};

const featuredBase = {
  name: "RutaSegura ITM",
  date: "11/2026",
  context: "Hackapony ITM 2026",
  href: "https://github.com/EnrMar17/Hackapony",
  commits: 9,
  people: "4",
  stack: ["Next.js", "MapLibre", "Zustand"],
  cover: { logo: "/projects/rutasegura.svg", from: "#172554", to: "#2563eb", accent: "#f97316" },
};

const projectsBase = {
  cfdi: { name: "Gestor CFDI", date: "2026", href: "https://github.com/TonyMed12/gestor-cfdi", commits: 45, people: "6", stack: ["Next.js", "Supabase", "SQL"], cover: { logo: "/projects/gestor-cfdi.svg", from: "#022c22", to: "#0e7c66", accent: "#34d399" } },
  kuni: { name: "Kuni", date: "09/2026", href: "https://github.com/EnrMar17/Kuni", commits: 13, people: "5", stack: ["Next.js", "Supabase", "Zod"], cover: { logo: "/projects/kuni.png", from: "#082f49", to: "#0284c7", accent: "#7dd3fc" } },
  caam: { name: "Adopciones CAAM", date: "08/2025 – 12/2025", href: "https://github.com/TonyMed12/Adopciones-CAAM", commits: 60, people: "7", stack: ["Next.js", "Supabase", "TanStack Query"], cover: { logo: "/projects/caam.png", from: "#4a1020", to: "#9b2c45", accent: "#e8b84a" } },
  projexus: { name: "ProjeXus", date: "01/2025 – 06/2025", href: "https://github.com/TonyMed12/ProjeXus", commits: 42, people: "4", stack: ["Next.js", "Spring Boot", "Supabase"], cover: { logo: "/projects/projexus.png", from: "#0a1f44", to: "#1d4f91", accent: "#4fa3d8" } },
};

const IA_REPO = "https://github.com/EnrMar17/IA";
const WEB_REPO = "https://github.com/EnrMar17/TopicosWeb_movil";

export const content: Record<Lang, Content> = {
  en: {
    meta: {
      title: "Enrique Martínez | Frontend & full stack",
      description:
        "Portfolio of Enrique Martínez, Computer Systems Engineering student at Instituto Tecnológico de Morelia. Projects built with Next.js, React, TypeScript and Supabase; 1st place at Hackapony ITM 2026.",
    },
    nav: { label: "Main", projects: "Projects", education: "Education", tech: "Tech stack", contact: "Contact" },
    langSwitch: "Language",
    hero: {
      status: "Open to internship opportunities",
      role: "Frontend & full stack",
      school: "Computer Systems Engineering · Instituto Tecnológico de Morelia",
      bio: "I build interfaces, admin dashboards and data-driven systems with Next.js, React, TypeScript and Supabase, working in teams of 4 to 7 people with Scrum.",
      location: "Morelia, Michoacán, Mexico",
      viewProjects: "View projects",
      downloadCv: "Download CV",
      summaryAria: "Summary",
      awardLabel: "AWARD",
      award: "1st place · Hackapony ITM 2026",
      codeStatus: "open to internships",
    },
    stats: { projects: "TEAM PROJECTS", commits: "COMMITS", semesterValue: "9th", semester: "SEMESTER", gpa: "GPA (OUT OF 100)" },
    projectsSection: {
      eyebrow: "01 · HIGHLIGHTS",
      title: "Featured projects",
      contribution: "MY CONTRIBUTION",
      people: "PEOPLE",
      repo: "Repository",
      logo: "{name} logo",
    },
    featured: {
      ...featuredBase,
      desc: "Map-based urban mobility platform for public transit in Morelia.",
      role: "Geolocation",
      award: "1st place · Hackapony ITM 2026",
      points: [
        "Route mapping with stops (Gray, Orange, Red).",
        "Citizen report lifecycle and admin panel.",
        "Simulator with play, pause, speed control and events.",
      ],
    },
    projects: [
      {
        ...projectsBase.cfdi,
        context: "Accounting firm",
        desc: "Reading and classification of CFDI invoices for an accounting firm.",
        role: "Classification & rules",
        points: [
          "Automatic CFDI invoice classification.",
          "Suggested deductibility by expense type.",
          "Review inbox sorted by risk.",
        ],
      },
      {
        ...projectsBase.kuni,
        context: "Innovation Fest 2026",
        desc: "Remote monitoring of patients with chronic diseases.",
        role: "App development",
        points: [
          "Clinical dashboard and access flow.",
          "Forms, statistics, census and clinical actions.",
          "App views integrated with Stitch.",
        ],
      },
      {
        ...projectsBase.caam,
        context: "Morelia Animal Care Center",
        desc: "Pet adoption management platform.",
        role: "Full stack",
        points: [
          "Admin and user views: users, documents, appointments and follow-up.",
          "Data layer with TanStack Query, pagination and logs.",
          "Skeletons and responsive design.",
        ],
      },
      {
        ...projectsBase.projexus,
        context: "Calls for entries for ICTI",
        desc: "Calls for entries with judge evaluation and QR certificates.",
        role: "Frontend",
        points: [
          "Login, sign-up and landing page design.",
          "Admin, participant and judge dashboards.",
          "CRUD for institutions, calls and evaluation modal.",
        ],
      },
    ],
    education: {
      eyebrow: "02 · BACKGROUND",
      title: "Education",
      degreeDate: "2022 – PRESENT",
      degree: "B.Eng. in Computer Systems Engineering",
      degreeDetail: "Specialization in Software Development Technologies · 9th semester · GPA 91.7/100",
      researchDate: "12/2025 · RESEARCH",
      research: "Domain-specific virtual assistants",
      researchVenue: "Research proposal · Undergraduate Research Conference 2025.3",
      researchDetail:
        "Conversational assistant for TecNM Morelia using LLMs, fine-tuning and RAG, with access levels and evaluation through SUS and UMUX-LITE. Advisor: J. Guadalupe Ramos Díaz.",
      courseworkLabel: "COURSEWORK",
      coursesDate: "01/2026 · COURSES",
      courses: "Artificial Intelligence and Cloud Foundations (preparatory courses)",
    },
    coursework: [
      {
        name: "Artificial Intelligence",
        desc: "Neural networks, computer vision and search, applied in lab work and final projects, including AI image generation.",
        href: IA_REPO,
      },
      {
        name: "Web & Mobile Topics",
        desc: "Web and mobile apps with containerized services and CI/CD automation, in individual and team projects.",
        href: WEB_REPO,
      },
    ],
    techSection: { eyebrow: "03 · TOOLS", title: "Tech stack" },
    tech: [
      { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "Java", "SQL"] },
      { group: "Frontend", items: ["Next.js", "React", "Tailwind CSS", "TanStack Query", "React Hook Form", "Zod"] },
      { group: "Data & backend", items: ["Supabase", "PostgreSQL", "Spring Boot"] },
      { group: "Maps & quality", items: ["MapLibre", "Turf.js", "Vitest", "Playwright", "Storybook", "ESLint"] },
      { group: "DevOps & AI", items: ["Docker", "CI/CD", "Neural networks", "Computer vision", "LLMs & RAG"] },
      { group: "Practices", items: ["Git", "GitHub", "Scrum", "Computer networks"] },
    ],
    contact: { eyebrow: "04 · GET IN TOUCH", title: "Contact", email: "Email", resume: "RESUME", downloadCv: "Download CV (PDF)" },
  },

  es: {
    meta: {
      title: "Enrique Martínez | Frontend y full stack",
      description:
        "Portafolio de Enrique Martínez, estudiante de Ingeniería en Sistemas Computacionales en el Instituto Tecnológico de Morelia. Proyectos con Next.js, React, TypeScript y Supabase; 1.er lugar en Hackapony ITM 2026.",
    },
    nav: { label: "Principal", projects: "Proyectos", education: "Formación", tech: "Tecnologías", contact: "Contacto" },
    langSwitch: "Idioma",
    hero: {
      status: "Buscando residencia profesional",
      role: "Frontend y full stack",
      school: "Ingeniería en Sistemas Computacionales · Instituto Tecnológico de Morelia",
      bio: "Construyo interfaces, paneles de administración y sistemas que manejan datos con Next.js, React, TypeScript y Supabase, trabajando en equipos de 4 a 7 personas con Scrum.",
      location: "Morelia, Michoacán",
      viewProjects: "Ver proyectos",
      downloadCv: "Descargar CV",
      summaryAria: "Resumen",
      awardLabel: "RECONOCIMIENTO",
      award: "1.er lugar · Hackapony ITM 2026",
      codeStatus: "buscando residencia",
    },
    stats: { projects: "PROYECTOS EN EQUIPO", commits: "COMMITS", semesterValue: "9.º", semester: "SEMESTRE", gpa: "PROMEDIO" },
    projectsSection: {
      eyebrow: "01 · SELECCIÓN",
      title: "Proyectos destacados",
      contribution: "MI PARTICIPACIÓN",
      people: "PERSONAS",
      repo: "Repositorio",
      logo: "Logo de {name}",
    },
    featured: {
      ...featuredBase,
      desc: "Plataforma de movilidad urbana con mapas para el transporte público de Morelia.",
      role: "Geolocalización",
      award: "1.er lugar · Hackapony ITM 2026",
      points: [
        "Trazado de rutas con paradas (Gris, Naranja, Roja).",
        "Ciclo de vida de reportes ciudadanos y panel de administración.",
        "Simulador con reproducción, pausa, control de velocidad y eventos.",
      ],
    },
    projects: [
      {
        ...projectsBase.cfdi,
        context: "Despacho contable",
        desc: "Lectura y clasificación de facturas CFDI para un despacho contable.",
        role: "Clasificación y reglas",
        points: [
          "Clasificación automática de facturas CFDI.",
          "Deducibilidad sugerida según el tipo de gasto.",
          "Bandeja de revisión ordenada por riesgo.",
        ],
      },
      {
        ...projectsBase.kuni,
        context: "Innovation Fest 2026",
        desc: "Monitoreo remoto de pacientes con enfermedades crónicas.",
        role: "Desarrollo de la app",
        points: [
          "Dashboard clínico y flujo de acceso.",
          "Formularios, estadísticas, censo y acciones clínicas.",
          "Integración de las vistas de la app con Stitch.",
        ],
      },
      {
        ...projectsBase.caam,
        context: "Centro de Atención Animal de Morelia",
        desc: "Plataforma de gestión de adopciones de mascotas.",
        role: "Full stack",
        points: [
          "Vistas de administrador y usuario: usuarios, documentos, citas y seguimiento.",
          "Capa de datos con TanStack Query, paginación y logs.",
          "Skeletons y diseño responsive.",
        ],
      },
      {
        ...projectsBase.projexus,
        context: "Convocatorias para ICTI",
        desc: "Convocatorias con evaluación por jueces y reconocimientos con QR.",
        role: "Frontend",
        points: [
          "Diseño de login, registro y landing.",
          "Dashboards de administrador, participante y juez.",
          "CRUD de instituciones, convocatorias y modal de evaluación.",
        ],
      },
    ],
    education: {
      eyebrow: "02 · TRAYECTORIA",
      title: "Formación",
      degreeDate: "2022 – PRESENTE",
      degree: "Ingeniería en Sistemas Computacionales",
      degreeDetail: "Especialidad en Tecnologías de Desarrollo de Software · 9.º semestre · Promedio 91.7",
      researchDate: "12/2025 · INVESTIGACIÓN",
      research: "Asistentes virtuales de dominio específico",
      researchVenue: "Protocolo · Jornadas de Investigación de Pregrado 2025.3",
      researchDetail:
        "Asistente conversacional para el TecNM Morelia con LLM, fine-tuning y RAG, con niveles de acceso y evaluación con SUS y UMUX-LITE. Asesor: J. Guadalupe Ramos Díaz.",
      courseworkLabel: "PRÁCTICAS DE CURSO",
      coursesDate: "01/2026 · CURSOS",
      courses: "Propedéutico de Inteligencia Artificial y Propedéutico Nube",
    },
    coursework: [
      {
        name: "Inteligencia Artificial",
        desc: "Redes neuronales, visión por computadora y búsqueda, aplicadas en prácticas y proyectos finales, entre ellos generación de imágenes con IA.",
        href: IA_REPO,
      },
      {
        name: "Tópicos Web y Móvil",
        desc: "Apps web y móviles con servicios en contenedores y automatización con CI/CD, en proyectos individuales y de equipo.",
        href: WEB_REPO,
      },
    ],
    techSection: { eyebrow: "03 · HERRAMIENTAS", title: "Tecnologías" },
    tech: [
      { group: "Lenguajes", items: ["TypeScript", "JavaScript", "Python", "Java", "SQL"] },
      { group: "Frontend", items: ["Next.js", "React", "Tailwind CSS", "TanStack Query", "React Hook Form", "Zod"] },
      { group: "Datos y backend", items: ["Supabase", "PostgreSQL", "Spring Boot"] },
      { group: "Mapas y calidad", items: ["MapLibre", "Turf.js", "Vitest", "Playwright", "Storybook", "ESLint"] },
      { group: "DevOps e IA", items: ["Docker", "CI/CD", "Redes neuronales", "Visión por computadora", "LLM y RAG"] },
      { group: "Prácticas", items: ["Git", "GitHub", "Scrum", "Redes computacionales"] },
    ],
    contact: { eyebrow: "04 · HABLEMOS", title: "Contacto", email: "Correo", resume: "CURRÍCULUM", downloadCv: "Descargar CV (PDF)" },
  },
};
