export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface HeroMetric {
  id: string;
  label: string;
  value: string;
  sublabel: string;
  icon: 'verified' | 'speed' | 'trending_down' | 'hub';
  accent: 'secondary' | 'primary' | 'tertiary' | 'surface';
}

export interface TerminalPreset {
  id: string;
  tabLabel: string;
  lines: Array<{
    text: string;
    tone: 'command' | 'muted' | 'highlight' | 'secondary';
  }>;
  footerLabel: string;
  footerValue: string;
}

export interface SkillItem {
  name: string;
  highlight?: 'primary' | 'secondary' | 'tertiary';
  detail: string;
}

export interface CompetencyPillar {
  id: string;
  title: string;
  description: string;
  icon: 'dns' | 'cloud_circle' | 'database' | 'network_check' | 'hardware';
  iconColor: 'primary' | 'secondary' | 'tertiary';
  skills: SkillItem[];
  footerKey: string;
  footerValue: string;
  footerValueColor: 'secondary' | 'tertiary';
}

export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  repositoryUrl: string;
  technologies: string[];
  language: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  isCurrent: boolean;
  summary: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  status: 'VERIFIED' | 'ACTIVE';
  credentialUrl: string;
  validThrough: string;
  scope: string[];
}

export interface ResearchProject {
  id: string;
  title: string;
  group: string;
  period: string;
  summary: string;
}

export const PROFILE = {
  name: 'Richar Romero',
  firstName: 'Richar',
  role: 'Desarrollador Web & Analista de Datos',
  specialization: 'Especialista en Soluciones Digitales',
  summary:
    'Apasionado del ecosistema digital, enfocado en crear soluciones funcionales desde el desarrollo web hasta el análisis de datos. Cuento con dominio en tecnologías frontend y backend (React, JavaScript, Python, HTML5/CSS), bases de datos relacionales (PostgreSQL, Supabase, Neon) y despliegue en la nube (Vercel). Además, integro análisis de negocios con Power BI, automatización con Inteligencia Artificial (modelos locales con Ollama y herramientas en la nube) y creación de contenido multimedia (DaVinci Resolve, Figma). También tengo conocimientos en ensamble y componentes de PC, mantenimiento preventivo e instalación de sistemas operativos y programas.',
  email: 'romero1704p@gmail.com',
  phone: '+57 3116976597',
  photoUrl: '/richar-profile.jpg',
  whatsappUrl: 'https://wa.me/573116976597',
  linkedinUrl: 'https://www.linkedin.com/in/richar-romero-a42bb736a',
  githubUrl: 'https://github.com/estudiantericharromero11a-ops',
  upworkUrl: 'https://www.upwork.com/freelancers/~011d3a81f7b1e8e8a0',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'sobre-mi', label: 'Sobre mí', href: '#sobre-mi' },
  { id: 'habilidades', label: 'Habilidades', href: '#habilidades' },
  { id: 'proyectos', label: 'Proyectos', href: '#proyectos' },
  { id: 'experiencia', label: 'Formación', href: '#experiencia' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
];

export const TERMINAL_PRESETS: TerminalPreset[] = [
  {
    id: 'web',
    tabLabel: 'desarrollo web',
    lines: [
      { text: '$ stack --area desarrollo-web', tone: 'command' },
      { text: 'React · JavaScript', tone: 'highlight' },
      { text: 'HTML5 · CSS', tone: 'muted' },
      { text: '$ enfoque --tipo aplicaciones', tone: 'command' },
      { text: 'Frontend + backend', tone: 'secondary' },
    ],
    footerLabel: 'ÁREA',
    footerValue: 'Desarrollo web',
  },
  {
    id: 'datos',
    tabLabel: 'análisis de datos',
    lines: [
      { text: '$ stack --area datos', tone: 'command' },
      { text: 'Python · Power BI', tone: 'highlight' },
      { text: 'PostgreSQL · Supabase · Neon', tone: 'muted' },
      { text: '$ enfoque --tipo negocio', tone: 'command' },
      { text: 'Análisis de negocio', tone: 'secondary' },
    ],
    footerLabel: 'ÁREA',
    footerValue: 'Datos y negocio',
  },
  {
    id: 'soluciones',
    tabLabel: 'soluciones digitales',
    lines: [
      { text: '$ stack --area soluciones', tone: 'command' },
      { text: 'Vercel · Ollama', tone: 'highlight' },
      { text: 'IA local + herramientas en la nube', tone: 'muted' },
      { text: '$ stack --area multimedia', tone: 'command' },
      { text: 'DaVinci Resolve · Figma', tone: 'secondary' },
    ],
    footerLabel: 'ENFOQUE',
    footerValue: 'Soluciones funcionales',
  },
];

export const HERO_METRICS: HeroMetric[] = [
  {
    id: 'web',
    label: 'Desarrollo web',
    value: 'React · JavaScript',
    sublabel: 'Frontend y backend',
    icon: 'verified',
    accent: 'primary',
  },
  {
    id: 'analysis',
    label: 'Análisis de negocio',
    value: 'Power BI · Python',
    sublabel: 'Análisis y visualización de datos',
    icon: 'speed',
    accent: 'secondary',
  },
  {
    id: 'databases',
    label: 'Bases de datos',
    value: 'PostgreSQL · Supabase · Neon',
    sublabel: 'Bases de datos relacionales',
    icon: 'hub',
    accent: 'tertiary',
  },
  {
    id: 'digital',
    label: 'Soluciones digitales',
    value: 'Vercel · Ollama',
    sublabel: 'Cloud, IA y contenido multimedia',
    icon: 'trending_down',
    accent: 'secondary',
  },
];

export const COMPETENCY_PILLARS: CompetencyPillar[] = [
  {
    id: 'web',
    title: 'Desarrollo Web',
    description:
      'Desarrollo de soluciones web funcionales con tecnologías frontend y backend.',
    icon: 'dns',
    iconColor: 'primary',
    skills: [
      {
        name: 'React',
        highlight: 'primary',
        detail: 'Desarrollo de interfaces y aplicaciones web.',
      },
      {
        name: 'JavaScript',
        highlight: 'primary',
        detail: 'Desarrollo de funcionalidades para aplicaciones web.',
      },
      {
        name: 'Python',
        detail: 'Tecnología aplicada al desarrollo y al análisis de datos.',
      },
      {
        name: 'HTML5',
        detail: 'Estructura de páginas y experiencias web.',
      },
      {
        name: 'CSS',
        detail: 'Estilos y presentación de interfaces web.',
      },
    ],
    footerKey: 'ENFOQUE',
    footerValue: 'Frontend + backend',
    footerValueColor: 'secondary',
  },
  {
    id: 'data',
    title: 'Datos y Análisis de Negocio',
    description:
      'Análisis de información y apoyo a la toma de decisiones mediante herramientas de datos y BI.',
    icon: 'database',
    iconColor: 'tertiary',
    skills: [
      {
        name: 'Power BI',
        highlight: 'tertiary',
        detail: 'Análisis de negocios y visualización de información.',
      },
      {
        name: 'Python',
        highlight: 'primary',
        detail: 'Análisis y procesamiento de datos.',
      },
      {
        name: 'PostgreSQL',
        detail: 'Gestión de bases de datos relacionales.',
      },
      {
        name: 'Supabase',
        highlight: 'secondary',
        detail: 'Plataforma de datos para soluciones digitales.',
      },
      {
        name: 'Neon',
        detail: 'Base de datos PostgreSQL en la nube.',
      },
    ],
    footerKey: 'ÁREA',
    footerValue: 'Datos + negocio',
    footerValueColor: 'tertiary',
  },
  {
    id: 'cloud-ai',
    title: 'Cloud e Inteligencia Artificial',
    description:
      'Despliegue en la nube y automatización con modelos de IA locales y herramientas en la nube.',
    icon: 'cloud_circle',
    iconColor: 'secondary',
    skills: [
      {
        name: 'Vercel',
        highlight: 'secondary',
        detail: 'Despliegue de aplicaciones y soluciones web en la nube.',
      },
      {
        name: 'Ollama',
        highlight: 'primary',
        detail: 'Uso de modelos locales para explorar automatizaciones con IA.',
      },
      {
        name: 'Modelos de IA en la nube',
        detail: 'Integración de herramientas de inteligencia artificial en la nube.',
      },
    ],
    footerKey: 'ENFOQUE',
    footerValue: 'Cloud + automatización',
    footerValueColor: 'secondary',
  },
  {
    id: 'creative',
    title: 'Contenido Multimedia',
    description:
      'Creación y preparación de contenido visual y multimedia para soluciones digitales.',
    icon: 'network_check',
    iconColor: 'primary',
    skills: [
      {
        name: 'DaVinci Resolve',
        highlight: 'primary',
        detail: 'Edición y producción de contenido multimedia.',
      },
      {
        name: 'Figma',
        highlight: 'tertiary',
        detail: 'Diseño y prototipado de interfaces y contenido visual.',
      },
    ],
    footerKey: 'ÁREA',
    footerValue: 'Diseño + multimedia',
    footerValueColor: 'tertiary',
  },
  {
    id: 'hardware',
    title: 'Soporte Técnico y Hardware',
    description:
      'Ensamble de computadores, mantenimiento preventivo e instalación de sistemas y programas.',
    icon: 'hardware',
    iconColor: 'secondary',
    skills: [
      {
        name: 'Ensamble de PC',
        highlight: 'secondary',
        detail: 'Conocimientos en montaje de computadores y selección de componentes compatibles.',
      },
      {
        name: 'Componentes de PC',
        detail: 'Identificación y conocimiento de los componentes de un computador.',
      },
      {
        name: 'Mantenimiento preventivo',
        highlight: 'primary',
        detail: 'Limpieza y tareas preventivas para el cuidado de computadores.',
      },
      {
        name: 'Sistemas operativos',
        detail: 'Instalación y configuración de sistemas operativos.',
      },
      {
        name: 'Instalación de programas',
        detail: 'Instalación y configuración de programas de uso general.',
      },
    ],
    footerKey: 'ÁREA',
    footerValue: 'Soporte + hardware',
    footerValueColor: 'secondary',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'thania-desktop',
    title: 'THANIA — Asistente virtual para escritorio',
    description:
      'Asistente personal de escritorio con IA local mediante Ollama y funciones multimedia.',
    repositoryUrl:
      'https://github.com/estudiantericharromero11a-ops/Asistente-virtual-para-escritorio',
    technologies: ['Python', 'Tkinter', 'Ollama', 'yt-dlp'],
    language: 'Python',
  },
  {
    id: 'luma-compiler',
    title: 'Luma — Compilador educativo para ESP32',
    description:
      'Compilador educativo con etapas de análisis léxico, sintáctico y semántico que genera código para MicroPython en ESP32 y Arduino C++.',
    repositoryUrl: 'https://github.com/estudiantericharromero11a-ops/Compilador',
    technologies: ['Python', 'Tkinter', 'MicroPython', 'ESP32', 'Arduino'],
    language: 'Python',
  },
  {
    id: 'thania-data-assistant',
    title: 'THANIA — Asistente de datos con SQL',
    description:
      'Asistente que traduce preguntas en lenguaje natural a consultas SQL de solo lectura (SELECT), consulta PostgreSQL y devuelve respuestas en español.',
    repositoryUrl: 'https://github.com/estudiantericharromero11a-ops/IA-0.0.3',
    technologies: ['Python', 'PostgreSQL', 'FastAPI', 'Transformers'],
    language: 'Python',
  },
  {
    id: 'university-api',
    title: 'API REST — Gestión de instalaciones universitarias',
    description:
      'API REST para gestionar instalaciones y datos universitarios, conectada a PostgreSQL y organizada en rutas, controladores y modelos.',
    repositoryUrl: 'https://github.com/estudiantericharromero11a-ops/Backend-0.0.1',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'JWT'],
    language: 'Python',
  },
  {
    id: 'university-frontend',
    title: 'Sistema de gestión universitaria — Frontend',
    description:
      'Interfaz web para consultar y administrar información académica, personas, instalaciones y otros datos del sistema universitario.',
    repositoryUrl: 'https://github.com/estudiantericharromero11a-ops/Fronted-0.0.1',
    technologies: ['Desarrollo frontend', 'Sistema de gestión'],
    language: 'Frontend web',
  },
];
export const EXPERIENCE_TIMELINE: ExperienceItem[] = [];
export const CERTIFICATIONS: CertificationItem[] = [];
export const ACADEMIC_BACKGROUND = {
  institution: 'Corporación Universitaria Latinoamericana',
  program: 'Ingeniería de Sistemas y Computación',
  completedSemesters: 5,
  currentSemester: 6,
};
export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'redcolsi-cul-2026',
    title:
      'Desarrollo de un aplicativo para la orientación a nuevos estudiantes con inteligencia artificial en la Corporación Universitaria Latinoamericana',
    group: 'Semillero de Investigación CUL · RedCOLSI',
    period: '2026 · En curso',
    summary:
      'Proyecto de investigación en curso enfocado en orientar a nuevos estudiantes mediante una aplicación con inteligencia artificial.',
  },
];

const skillsMarkdown = COMPETENCY_PILLARS.map(
  (pillar) =>
    `- ${pillar.title}: ${pillar.skills.map((skill) => skill.name).join(', ')}`
).join('\n');
const projectsMarkdown = PORTFOLIO_PROJECTS.map(
  (project) =>
    `- [${project.title}](${project.repositoryUrl}): ${project.description} Tecnologías: ${project.technologies.join(', ')}.`
).join('\n');
const experienceMarkdown = EXPERIENCE_TIMELINE.map((role) => {
  const highlights = role.highlights.map((highlight) => `  - ${highlight}`).join('\n');
  return `- ${role.role} — ${role.company} (${role.period})\n  ${role.summary}${
    highlights ? `\n${highlights}` : ''
  }`;
}).join('\n');
const certificationsMarkdown = CERTIFICATIONS.map(
  (cert) => `- ${cert.name} — ${cert.issuer}`
).join('\n');
const academicMarkdown = `- ${ACADEMIC_BACKGROUND.program} — ${ACADEMIC_BACKGROUND.institution}. Semestres 1–${ACADEMIC_BACKGROUND.completedSemesters} completados; semestre ${ACADEMIC_BACKGROUND.currentSemester} en curso.`;
const researchMarkdown = RESEARCH_PROJECTS.map(
  (project) =>
    `- ${project.title} — ${project.group} (${project.period}). ${project.summary}`
).join('\n');
const contactMarkdown = [
  PROFILE.email && `Email: ${PROFILE.email}`,
  PROFILE.phone && `Teléfono: ${PROFILE.phone}`,
  PROFILE.whatsappUrl && `WhatsApp: ${PROFILE.whatsappUrl}`,
  PROFILE.upworkUrl && `Upwork: ${PROFILE.upworkUrl}`,
  PROFILE.linkedinUrl && `LinkedIn: ${PROFILE.linkedinUrl}`,
  PROFILE.githubUrl && `GitHub: ${PROFILE.githubUrl}`,
]
  .filter(Boolean)
  .join(' | ');
const experienceMarkdownSection = experienceMarkdown
  ? `## Experiencia Profesional\n${experienceMarkdown}\n\n`
  : '';
const projectMarkdownSection = projectsMarkdown
  ? `## Proyectos\n${projectsMarkdown}\n\n`
  : '';
const researchMarkdownSection = researchMarkdown
  ? `## Investigación en curso\n${researchMarkdown}\n\n`
  : '';
const certificationMarkdownSection = certificationsMarkdown
  ? `## Certificaciones y cursos\n${certificationsMarkdown}\n`
  : '';

export const MARKDOWN_CV_CONTENT = `# ${PROFILE.name}
## ${PROFILE.role} | ${PROFILE.specialization}
${contactMarkdown}

## Perfil Profesional
${PROFILE.summary}

## Habilidades
${skillsMarkdown}

${experienceMarkdownSection}${projectMarkdownSection}

## Formación Académica
${academicMarkdown}

${researchMarkdownSection}${certificationMarkdownSection}
`;
