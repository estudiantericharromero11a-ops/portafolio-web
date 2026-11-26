import React, { useState } from 'react';
import {
  FileText,
  GitBranch,
  Gauge,
  MessageCircle,
  Network,
  ShieldCheck,
  TrendingDown,
} from 'lucide-react';
import { HERO_METRICS, PROFILE, TERMINAL_PRESETS } from '../data/portfolioData';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
  onOpenResume: () => void;
}

const metricIconMap = {
  verified: ShieldCheck,
  speed: Gauge,
  trending_down: TrendingDown,
  hub: Network,
};

const metricColorMap = {
  surface: 'text-on-surface',
  primary: 'text-primary',
  secondary: 'text-secondary',
  tertiary: 'text-tertiary',
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenResume,
}) => {
  const [activePresetId, setActivePresetId] = useState<string>(TERMINAL_PRESETS[0].id);

  const activePreset =
    TERMINAL_PRESETS.find((preset) => preset.id === activePresetId) ?? TERMINAL_PRESETS[0];

  return (
    <section
      id="sobre-mi"
      className="relative pt-10 pb-16 flex flex-col gap-10 scroll-mt-24"
    >
      {/* Top Availability & Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-surface-container-high/90 border border-outline-variant/25 shadow-sm backdrop-blur-md">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary" />
          </span>
          <span className="font-mono text-xs font-medium text-secondary tracking-wide uppercase">
            Buscando oportunidades · Soluciones digitales
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-outline tabular-nums">
          <span>WEB · DATA · IA</span>
          <span aria-hidden="true">•</span>
          <span>STACK DIVERSO</span>
          <span aria-hidden="true">•</span>
          <span className="text-secondary font-medium">EN BÚSQUEDA</span>
        </div>
      </div>

      {/* Main Headline + Terminal Snapshot Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <img
              src={PROFILE.photoUrl}
              alt={`Retrato de ${PROFILE.name}`}
              className="w-28 h-28 sm:w-32 sm:h-32 shrink-0 self-center sm:self-auto rounded-full object-cover ring-2 ring-primary/40 shadow-[0_0_28px_rgba(14,165,233,0.2)]"
              style={{ objectPosition: 'center 24%' }}
            />
            <div className="flex min-w-0 flex-col gap-2">
              <span className="font-mono text-xs font-medium text-primary uppercase tracking-widest">
                HOLA, SOY {PROFILE.firstName.toUpperCase()}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-on-surface tracking-tight leading-[1.08] [text-wrap:balance]">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-tertiary to-secondary">
                  {PROFILE.role}
                </span>
              </h1>
              <p className="font-display text-lg sm:text-xl font-semibold text-on-surface">
                {PROFILE.specialization}
              </p>
            </div>
          </div>

          <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
            {PROFILE.summary}
          </p>

          {/* Interactive Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
            <a
              href="#proyectos"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('proyectos');
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary-container text-on-primary-container font-display text-sm font-semibold hover:bg-primary hover:text-on-primary transition-all duration-200 shadow-[0_0_24px_rgba(14,165,233,0.35)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <GitBranch className="w-4 h-4 shrink-0" />
              <span>Ver mis proyectos</span>
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-surface-container-high text-on-surface font-display text-sm font-medium hover:bg-surface-container-highest transition-all duration-150 shadow-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <FileText className="w-4 h-4 shrink-0 text-primary" />
              <span>Descargar mi CV (PDF)</span>
            </button>

            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contacto');
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-transparent text-primary font-display text-sm font-medium hover:bg-surface-container-low transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Contactarme</span>
            </a>
          </div>
        </div>

        {/* Terminal Architecture Snapshot Widget */}
        <div className="lg:col-span-4 w-full min-w-0 bg-surface-container-lowest rounded-xl p-4 border border-outline-variant/25 shadow-xl flex flex-col gap-3">
          <div className="flex items-center justify-between pb-1 border-b border-outline-variant/20">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-error" />
              <span className="w-2.5 h-2.5 rounded-full bg-tertiary" />
              <span className="w-2.5 h-2.5 rounded-full bg-secondary" />
            </div>
            <span className="font-mono text-[11px] text-outline">
              perfil::herramientas
            </span>
          </div>

          {/* Preset Switcher Tabs */}
          <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-lg">
            {TERMINAL_PRESETS.map((preset) => {
              const isSelected = preset.id === activePreset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setActivePresetId(preset.id)}
                  className={`min-w-0 flex-1 px-1.5 py-1 rounded text-center text-[10px] sm:text-[11px] leading-tight font-mono transition-colors cursor-pointer whitespace-normal break-words ${
                    isSelected
                      ? 'bg-surface-container-highest text-primary font-semibold'
                      : 'text-outline hover:text-on-surface-variant'
                  }`}
                >
                  {preset.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="font-mono text-[13px] text-on-surface-variant flex flex-col gap-1 leading-relaxed min-h-[156px]">
            {activePreset.lines.map((line, index) => {
              const toneClass =
                line.tone === 'command'
                  ? 'text-secondary mt-1 first:mt-0'
                  : line.tone === 'highlight'
                  ? 'text-on-surface'
                  : line.tone === 'secondary'
                  ? 'text-primary'
                  : 'text-outline';
              return (
                <p key={`${activePreset.id}-${index}`} className={toneClass}>
                  {line.text}
                </p>
              );
            })}

            <div className="mt-auto pt-2">
              <div className="p-2 rounded bg-surface-container flex items-center justify-between text-primary">
                <span className="font-mono text-[11px] font-medium tracking-wider">
                  {activePreset.footerLabel}
                </span>
                <span className="font-mono text-xs font-bold tabular-nums">
                  {activePreset.footerValue}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Telemetry Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
        {HERO_METRICS.map((metric) => {
          const IconComponent = metricIconMap[metric.icon];
          return (
            <div
              key={metric.id}
              className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/15 flex flex-col gap-1.5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-medium text-outline uppercase tracking-wider">
                  {metric.label}
                </span>
                <IconComponent
                  className={`w-4 h-4 shrink-0 ${metricColorMap[metric.accent]}`}
                />
              </div>
              <div
                className={`font-mono text-xl sm:text-2xl break-words leading-tight font-bold tracking-tight tabular-nums ${metricColorMap[metric.accent]}`}
              >
                {metric.value}
              </div>
              <span className="text-sm text-on-surface-variant">{metric.sublabel}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
