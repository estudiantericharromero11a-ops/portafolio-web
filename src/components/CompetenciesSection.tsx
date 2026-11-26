import React, { useState } from 'react';
import { ArrowRight, Cloud, Cpu, Database, Network, Server, X } from 'lucide-react';
import { COMPETENCY_PILLARS, SkillItem } from '../data/portfolioData';

interface CompetenciesSectionProps {
  selectedTech: string | null;
  onSelectTech: (tech: string | null) => void;
  onJumpToProjects: () => void;
}

const pillarIconMap = {
  dns: Server,
  cloud_circle: Cloud,
  database: Database,
  network_check: Network,
  hardware: Cpu,
};

const iconColorMap = {
  primary: 'text-primary',
  secondary: 'text-secondary',
  tertiary: 'text-tertiary',
};

export const CompetenciesSection: React.FC<CompetenciesSectionProps> = ({
  selectedTech,
  onSelectTech,
  onJumpToProjects,
}) => {
  const [inspectedSkill, setInspectedSkill] = useState<{
    pillarTitle: string;
    skill: SkillItem;
  } | null>(null);

  const handleSkillClick = (pillarTitle: string, skill: SkillItem) => {
    if (inspectedSkill?.skill.name === skill.name) {
      setInspectedSkill(null);
      onSelectTech(null);
    } else {
      setInspectedSkill({ pillarTitle, skill });
      onSelectTech(skill.name);
    }
  };

  return (
    <section
      id="habilidades"
      className="py-16 flex flex-col gap-10 scroll-mt-24"
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-xs font-medium text-primary uppercase tracking-wider">
            Tecnologías y herramientas
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-on-surface tracking-tight">
            Stack profesional
          </h2>
        </div>
        <p className="max-w-3xl text-left text-base text-on-surface-variant">
          Desarrollo web, datos, inteligencia artificial, contenido multimedia y soporte
          técnico de computadores.
        </p>
      </div>

      {/* 4 Pillars Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5 gap-4">
        {COMPETENCY_PILLARS.map((pillar) => {
          const IconComponent = pillarIconMap[pillar.icon];
          return (
            <div
              key={pillar.id}
              className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/15 flex flex-col justify-between gap-6 shadow-sm hover:bg-surface-container transition-colors duration-200"
            >
              <div className="flex flex-col gap-4">
                <div
                  className={`w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center ${iconColorMap[pillar.iconColor]}`}
                >
                  <IconComponent className="w-5 h-5" />
                </div>

                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-xl font-semibold text-on-surface leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {pillar.skills.map((skill) => {
                    const isSelected = selectedTech === skill.name;
                    const baseStyle =
                      skill.highlight === 'primary'
                        ? 'bg-primary-container/20 text-primary'
                        : skill.highlight === 'secondary'
                        ? 'bg-secondary/10 text-secondary'
                        : skill.highlight === 'tertiary'
                        ? 'bg-tertiary/10 text-tertiary'
                        : 'bg-surface-container-highest text-on-surface';

                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => handleSkillClick(pillar.title, skill)}
                        className={`px-2 py-1 rounded font-mono text-xs font-medium transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                          isSelected
                            ? 'ring-2 ring-primary bg-primary-container/30 text-on-surface'
                            : `${baseStyle} hover:brightness-125`
                        }`}
                      >
                        {skill.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="px-2.5 py-2 rounded bg-surface-container-lowest font-mono text-[11px] text-outline flex items-center justify-between gap-2">
                <span className="truncate">{pillar.footerKey}</span>
                <span
                  className={`font-medium shrink-0 ${
                    pillar.footerValueColor === 'secondary'
                      ? 'text-secondary'
                      : 'text-tertiary'
                  }`}
                >
                  {pillar.footerValue}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Skill Detail Drawer */}
      {inspectedSkill && (
        <div className="bg-surface-container rounded-xl border border-primary/30 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-primary">
              <span>{inspectedSkill.pillarTitle}</span>
              <span aria-hidden="true">·</span>
              <span className="text-secondary">Área de conocimiento</span>
            </div>
            <h4 className="font-display text-lg font-bold text-on-surface">
              {inspectedSkill.skill.name}
            </h4>
            <p className="text-sm text-on-surface-variant">{inspectedSkill.skill.detail}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onJumpToProjects}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary-container/20 text-primary font-mono text-xs font-semibold hover:bg-primary-container/30 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Ver en Proyectos</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setInspectedSkill(null);
                onSelectTech(null);
              }}
              aria-label="Cerrar detalle de habilidad"
              className="p-2 rounded-lg bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
