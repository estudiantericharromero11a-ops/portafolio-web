import React from 'react';
import { ArrowUpRight, Code2, Github } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';

interface ProjectsSectionProps {
  selectedTech: string | null;
  onClearTechFilter: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  selectedTech,
  onClearTechFilter,
}) => {
  const filteredProjects = PORTFOLIO_PROJECTS.filter((project) => {
    if (!selectedTech) return true;
    const filter = selectedTech.toLowerCase().split(' ')[0];
    return project.technologies.some((technology) =>
      technology.toLowerCase().includes(filter)
    );
  });

  return (
    <section id="proyectos" className="py-16 flex flex-col gap-10 scroll-mt-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-xs font-medium text-primary uppercase tracking-wider">
            Proyectos publicados en GitHub
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface tracking-tight">
            Proyectos destacados
          </h2>
          <p className="text-base text-on-surface-variant max-w-2xl">
            Aplicaciones de inteligencia artificial, compiladores, APIs y sistemas web.
          </p>
        </div>

        {selectedTech && (
          <button
            type="button"
            onClick={onClearTechFilter}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-container-high text-xs font-mono text-primary hover:bg-surface-container-highest transition-colors self-start cursor-pointer"
          >
            <span>Filtro: {selectedTech}</span>
            <span aria-hidden="true">✕</span>
          </button>
        )}
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/15 shadow-lg flex flex-col gap-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-primary">
                    <Code2 className="w-3.5 h-3.5" />
                    {project.language}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-on-surface tracking-tight">
                    {project.title}
                  </h3>
                </div>
                <Github className="w-5 h-5 text-on-surface-variant shrink-0" aria-hidden="true" />
              </div>

              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed flex-1">
                {project.description}
              </p>

              {(project.contribution || project.outcome) && (
                <div className="flex flex-col gap-2 rounded-lg bg-surface-container-lowest p-3">
                  {project.contribution && (
                    <p className="text-xs text-on-surface-variant">
                      <span className="font-mono font-semibold text-primary">
                        APORTE
                      </span>
                      <span className="mx-2 text-outline" aria-hidden="true">
                        ·
                      </span>
                      {project.contribution}
                    </p>
                  )}
                  {project.outcome && (
                    <p className="text-xs text-on-surface-variant">
                      <span className="font-mono font-semibold text-secondary">
                        RESULTADO
                      </span>
                      <span className="mx-2 text-outline" aria-hidden="true">
                        ·
                      </span>
                      {project.outcome}
                    </p>
                  )}
                </div>
              )}

              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="px-2 py-1 rounded bg-surface-container-highest font-mono text-xs text-on-surface"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 self-start text-primary font-mono text-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-primary rounded"
              >
                <span>Ver repositorio en GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </article>
          ))}
        </div>
      ) : (
        <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/15">
          <p className="text-on-surface-variant">
            No hay repositorios asociados con “{selectedTech}” por ahora.
          </p>
        </div>
      )}
    </section>
  );
};
