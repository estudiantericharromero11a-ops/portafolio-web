import React, { useEffect, useRef, useState } from 'react';
import { Check, Download, Printer, X } from 'lucide-react';
import {
  ACADEMIC_BACKGROUND,
  CERTIFICATIONS,
  COMPETENCY_PILLARS,
  EXPERIENCE_TIMELINE,
  IBM_LEARNING_PATHWAY,
  LANGUAGES,
  MARKDOWN_CV_CONTENT,
  PORTFOLIO_PROJECTS,
  PERSONAL_STRENGTHS,
  PROFILE,
  RESEARCH_PROJECTS,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [downloaded, setDownloaded] = useState(false);
  const printSheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrintPdf = () => {
    const printSheet = printSheetRef.current;
    const previousScrollTop = printSheet?.scrollTop ?? 0;

    if (printSheet) {
      printSheet.scrollTop = 0;
      window.addEventListener(
        'afterprint',
        () => {
          printSheet.scrollTop = previousScrollTop;
        },
        { once: true }
      );
    }

    window.print();
  };

  const handleDownloadMarkdown = () => {
    const blob = new Blob([MARKDOWN_CV_CONTENT], {
      type: 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${PROFILE.name.replace(/\s+/g, '_')}_CV.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2200);
  };

  return (
    <div
      className="print-dialog-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-surface-container-lowest/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        ref={printSheetRef}
        className="print-only-sheet w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-surface-container-low rounded-2xl border border-outline-variant/30 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print p-4 sm:p-6 border-b border-outline-variant/20 flex flex-wrap items-center justify-between gap-3 sticky top-0 bg-surface-container-low/95 backdrop-blur-md z-10">
          <div>
            <span className="font-mono text-xs text-primary uppercase tracking-wider">
              Currículum
            </span>
            <h3 id="cv-modal-title" className="font-display text-xl font-bold text-on-surface">
              {PROFILE.name} — {PROFILE.role}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/hoja-de-vida.pdf"
              download="Hoja_de_Vida_Richar_Romero.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-container text-on-primary-container font-display text-xs font-semibold hover:bg-primary transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Descargar Hoja de vida (PDF)</span>
            </a>

            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-container text-on-primary-container font-display text-xs font-semibold hover:bg-primary transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir / Guardar PDF</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-high text-on-surface font-mono text-xs font-medium hover:bg-surface-container-highest transition-colors cursor-pointer"
            >
              {downloaded ? (
                <>
                  <Check className="w-4 h-4 text-secondary" />
                  <span className="text-secondary">Descargado (.md)</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Descargar (.md)</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar currículum"
              className="p-2 rounded-lg bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-10 flex flex-col gap-6 text-sm">
          <div className="border-b border-outline-variant/25 pb-5 flex flex-col gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-on-surface print:text-slate-900">
                {PROFILE.name}
              </h2>
              <p className="font-display text-base font-semibold text-primary print:text-sky-700">
                {PROFILE.role} · {PROFILE.specialization}
              </p>
            </div>
            <div className="font-mono text-xs text-on-surface-variant print:text-slate-600 flex flex-wrap items-center gap-x-4 gap-y-2">
              {PROFILE.email && (
                <a href={`mailto:${PROFILE.email}`} className="hover:underline">
                  {PROFILE.email}
                </a>
              )}
              {PROFILE.phone && (
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="hover:underline"
                >
                  Teléfono: {PROFILE.phone}
                </a>
              )}
              {PROFILE.whatsappUrl && (
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  WhatsApp: {PROFILE.phone || PROFILE.whatsappUrl}
                </a>
              )}
              {PROFILE.githubUrl && (
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  GitHub
                </a>
              )}
              {PROFILE.linkedinUrl && (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  LinkedIn
                </a>
              )}
              {PROFILE.upworkUrl && (
                <a
                  href={PROFILE.upworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Upwork
                </a>
              )}
            </div>
          </div>

          <section className="flex flex-col gap-2">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-primary print:text-sky-700">
              Perfil Profesional
            </h4>
            <p className="text-on-surface-variant print:text-slate-700 leading-relaxed">
              {PROFILE.summary}
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-primary print:text-sky-700">
              Habilidades
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {COMPETENCY_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="p-3.5 rounded-lg bg-surface-container print:bg-slate-50 border border-outline-variant/20 print:border-slate-200"
                >
                  <h5 className="font-display font-bold text-on-surface print:text-slate-900">
                    {pillar.title}
                  </h5>
                  <p className="text-xs text-on-surface-variant print:text-slate-700 mt-1">
                    {pillar.skills.map((skill) => skill.name).join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {EXPERIENCE_TIMELINE.length > 0 && (
            <section className="flex flex-col gap-3">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-primary print:text-sky-700">
                Experiencia Profesional
              </h4>
              {EXPERIENCE_TIMELINE.map((role) => (
                <div key={role.id} className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-display text-base font-bold text-on-surface print:text-slate-900">
                      {role.role} · {role.company}
                    </span>
                    <span className="font-mono text-xs text-outline print:text-slate-600">
                      {role.period}
                    </span>
                  </div>
                  <p className="text-on-surface-variant print:text-slate-700">
                    {role.summary}
                  </p>
                  {role.highlights.length > 0 && (
                    <ul className="list-disc pl-5 text-on-surface-variant print:text-slate-700 flex flex-col gap-1">
                      {role.highlights.map((highlight, index) => (
                        <li key={index}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </section>
          )}

          {PORTFOLIO_PROJECTS.length > 0 && (
            <section className="flex flex-col gap-3">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-primary print:text-sky-700">
                Proyectos destacados
              </h4>
              {PORTFOLIO_PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="p-3.5 rounded-lg bg-surface-container print:bg-slate-50 border border-outline-variant/20 print:border-slate-200"
                >
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display font-bold text-primary print:text-sky-700 hover:underline"
                  >
                    {project.title}
                  </a>
                  <p className="text-xs text-on-surface-variant print:text-slate-700 mt-1">
                    {project.description}
                  </p>
                  {(project.contribution || project.outcome) && (
                    <p className="text-xs text-on-surface-variant print:text-slate-700 mt-1">
                      {project.contribution && `Aporte: ${project.contribution}. `}
                      {project.outcome && `Resultado: ${project.outcome}.`}
                    </p>
                  )}
                  <p className="text-xs text-on-surface-variant print:text-slate-600 mt-1">
                    {project.technologies.join(' · ')}
                  </p>
                </div>
              ))}
            </section>
          )}

          {RESEARCH_PROJECTS.length > 0 && (
            <section className="flex flex-col gap-3">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-primary print:text-sky-700">
                Investigación en curso
              </h4>
              {RESEARCH_PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="p-3.5 rounded-lg bg-surface-container print:bg-slate-50 border border-outline-variant/20 print:border-slate-200"
                >
                  <h5 className="font-display font-bold text-on-surface print:text-slate-900">
                    {project.title}
                  </h5>
                  <p className="text-xs text-on-surface-variant print:text-slate-700 mt-1">
                    {project.group} · {project.period}
                  </p>
                  <p className="text-xs text-on-surface-variant print:text-slate-700 mt-1">
                    {project.summary}
                  </p>
                  <p className="text-xs text-on-surface-variant print:text-slate-700 mt-1">
                    Rol: {project.role} · Evaluación: {project.score} ·{' '}
                    {project.nextMilestone}
                  </p>
                </div>
              ))}
            </section>
          )}

          <section className="flex flex-col gap-3">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-primary print:text-sky-700">
              Idiomas y competencias personales
            </h4>
            <p className="text-xs text-on-surface-variant print:text-slate-700">
              {LANGUAGES.map((language) => `${language.name}: ${language.level}`).join(' · ')}
            </p>
            <p className="text-xs text-on-surface-variant print:text-slate-700">
              {PERSONAL_STRENGTHS.join(' · ')}
            </p>
          </section>

          <section className="flex flex-col gap-3 pt-1">
            <div>
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-primary print:text-sky-700 mb-2">
                Formación Académica
              </h4>
              <p className="text-xs font-semibold text-on-surface print:text-slate-900">
                {ACADEMIC_BACKGROUND.program}
              </p>
              <p className="text-xs text-on-surface-variant print:text-slate-600 mt-1">
                {ACADEMIC_BACKGROUND.institution}
              </p>
              <p className="text-xs text-on-surface-variant print:text-slate-600 mt-1">
                Semestres 1.º–{ACADEMIC_BACKGROUND.completedSemesters}.º completados;
                {' '}{ACADEMIC_BACKGROUND.currentSemester}.º en curso.
              </p>
              <p className="text-xs text-on-surface-variant print:text-slate-600 mt-1">
                Graduación estimada: {ACADEMIC_BACKGROUND.estimatedGraduation}.
              </p>
            </div>
          </section>

          {CERTIFICATIONS.length > 0 && (
            <section>
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-primary print:text-sky-700 mb-2">
                Certificaciones y cursos
              </h4>
              <p className="text-xs text-on-surface-variant print:text-slate-700 mb-2">
                Ruta IBM SkillsBuild: {IBM_LEARNING_PATHWAY}
              </p>
              <ul className="text-xs text-on-surface-variant print:text-slate-700 flex flex-col gap-1">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.id} className="flex flex-wrap gap-x-1">
                    <span>• {cert.name} ({cert.issuer})</span>
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary print:text-sky-700 hover:underline"
                    >
                      Ver credencial
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
