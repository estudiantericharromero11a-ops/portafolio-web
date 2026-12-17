import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  FlaskConical,
  GraduationCap,
  Languages,
  ShieldCheck,
} from 'lucide-react';
import {
  ACADEMIC_BACKGROUND,
  CERTIFICATIONS,
  CertificationItem,
  EXPERIENCE_TIMELINE,
  IBM_LEARNING_PATHWAY,
  LANGUAGES,
  PERSONAL_STRENGTHS,
  RESEARCH_PROJECTS,
} from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  const [expandedCertId, setExpandedCertId] = useState<string | null>(null);

  const toggleCert = (cert: CertificationItem) => {
    setExpandedCertId((prev) => (prev === cert.id ? null : cert.id));
  };

  return (
    <section id="experiencia" className="py-16 flex flex-col gap-10 scroll-mt-24">
      <div className="flex flex-col gap-1.5">
        <span className="font-mono text-xs font-medium text-primary uppercase tracking-wider">
          Trayectoria profesional y académica
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface tracking-tight">
          Experiencia, formación e investigación
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 flex flex-col gap-6">
          {EXPERIENCE_TIMELINE.length > 0 && (
            <section className="flex flex-col gap-4">
              <h3 className="font-display text-xl font-semibold text-on-surface">
                Experiencia profesional
              </h3>
              <div className="flex flex-col gap-6">
                {EXPERIENCE_TIMELINE.map((role) => (
                  <article
                    key={role.id}
                    className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/15 flex flex-col gap-3 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-col">
                        <h3 className="font-display text-xl font-bold text-on-surface">
                          {role.role}
                        </h3>
                        <span className="font-mono text-xs font-medium text-primary">
                          {role.company}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-outline bg-surface-container-highest px-3 py-1 rounded">
                        {role.period}
                      </span>
                    </div>
                    <p className="text-base text-on-surface-variant leading-relaxed">
                      {role.summary}
                    </p>
                    <ul className="flex flex-col gap-2 pt-1 text-sm text-on-surface-variant">
                      {role.highlights.map((item, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          )}

          {RESEARCH_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/15 flex flex-col gap-3 shadow-sm"
            >
              <div className="flex items-center gap-2 text-secondary">
                <FlaskConical className="w-5 h-5 shrink-0" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wide">
                  Investigación · {project.period}
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-on-surface leading-snug">
                {project.title}
              </h3>
              <p className="font-mono text-xs text-primary">{project.group}</p>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {project.summary}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="px-2.5 py-1 rounded bg-surface-container-highest font-mono text-xs text-primary">
                  {project.role}
                </span>
                <span className="px-2.5 py-1 rounded bg-surface-container-highest font-mono text-xs text-secondary">
                  Evaluación: {project.score}
                </span>
                <span className="px-2.5 py-1 rounded bg-surface-container-highest font-mono text-xs text-on-surface-variant">
                  {project.nextMilestone}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="lg:col-span-4 flex flex-col gap-4">
          <section className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/15 flex flex-col gap-4 shadow-sm">
            <div className="flex items-center gap-2 text-primary">
              <GraduationCap className="w-5 h-5 shrink-0" />
              <h3 className="font-display text-xl font-semibold text-on-surface">
                Formación académica
              </h3>
            </div>
            <div className="flex flex-col gap-1">
              <p className="font-display text-sm font-semibold text-on-surface">
                {ACADEMIC_BACKGROUND.program}
              </p>
              <p className="text-sm text-on-surface-variant">
                {ACADEMIC_BACKGROUND.institution}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono text-on-surface-variant">
                Semestres 1.º–{ACADEMIC_BACKGROUND.completedSemesters}.º completados
              </span>
              <span className="font-mono font-semibold text-secondary bg-surface-container px-2 py-1 rounded">
                {ACADEMIC_BACKGROUND.currentSemester}.º en curso
              </span>
            </div>
            <p className="font-mono text-xs text-outline">
              Graduación estimada: {ACADEMIC_BACKGROUND.estimatedGraduation}
            </p>
          </section>

          <section className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/15 flex flex-col gap-4 shadow-sm">
            <div className="flex items-center gap-2 text-primary">
              <Languages className="w-5 h-5 shrink-0" />
              <h3 className="font-display text-xl font-semibold text-on-surface">
                Idiomas y competencias
              </h3>
            </div>
            <div className="flex flex-col gap-2">
              {LANGUAGES.map((language) => (
                <div
                  key={language.name}
                  className="flex items-center justify-between gap-3 text-sm"
                >
                  <span className="text-on-surface">{language.name}</span>
                  <span className="font-mono text-xs text-secondary">
                    {language.level}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5 border-t border-outline-variant/20 pt-3">
              {PERSONAL_STRENGTHS.map((strength) => (
                <span
                  key={strength}
                  className="px-2 py-1 rounded bg-surface-container-highest font-mono text-[11px] text-on-surface-variant"
                >
                  {strength}
                </span>
              ))}
            </div>
          </section>

        </div>
      </div>

      {CERTIFICATIONS.length > 0 && (
        <section className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/15 flex flex-col gap-5 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-secondary">
                <Award className="w-5 h-5 shrink-0" />
                <h3 className="font-display text-xl font-semibold text-on-surface">
                  Certificaciones
                </h3>
              </div>
              <p className="text-sm text-on-surface-variant">
                Ruta IBM SkillsBuild: {IBM_LEARNING_PATHWAY}
              </p>
            </div>
            <span className="font-mono text-xs text-secondary">
              {CERTIFICATIONS.length} credenciales verificables
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CERTIFICATIONS.map((cert) => {
              const isExpanded = expandedCertId === cert.id;
              return (
                <article
                  key={cert.id}
                  className="rounded-lg bg-surface-container border border-outline-variant/15 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleCert(cert)}
                    aria-expanded={isExpanded}
                    className="w-full min-h-[76px] p-3 flex items-center justify-between gap-3 text-left hover:bg-surface-container-high transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <span className="flex flex-col min-w-0 gap-1">
                      <span className="font-display text-sm font-semibold text-on-surface leading-snug">
                        {cert.name}
                      </span>
                      <span className="font-mono text-xs text-outline">
                        {cert.issuer}
                      </span>
                    </span>
                    <span className="flex items-center gap-1.5 shrink-0">
                      <span className="font-mono text-[10px] text-secondary font-bold">
                        {cert.status}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-outline transition-transform duration-150 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>
                  {isExpanded && (
                    <div className="px-3 pb-3 pt-2 border-t border-outline-variant/20 bg-surface-container-lowest/70 flex flex-col gap-2 text-xs">
                      <div className="flex items-center gap-1.5 font-mono text-secondary">
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                        <span>{cert.credentialNote}</span>
                      </div>
                      <ul className="flex flex-col gap-1 text-on-surface-variant">
                        {cert.scope.map((line, index) => (
                          <li key={index}>• {line}</li>
                        ))}
                      </ul>
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] text-primary break-all hover:underline"
                      >
                        Ver credencial en Credly
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}
    </section>
  );
};
