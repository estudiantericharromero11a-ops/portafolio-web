import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { DevSysLogo } from './DevSysLogo';

interface HeaderProps {
  activeSection: string;
  onOpenResume: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onOpenResume,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="no-print fixed top-0 w-full z-50 bg-surface/85 backdrop-blur-xl border-b border-outline-variant/25 shadow-[0_1px_12px_rgba(0,0,0,0.22)]">
      <div className="h-20 max-w-[1280px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Zone */}
        <a
          href="#sobre-mi"
          onClick={(e) => handleNavClick(e, 'sobre-mi')}
          className="flex items-center gap-3 shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-lg"
        >
          <DevSysLogo className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold text-on-surface tracking-tight leading-none whitespace-nowrap">
              {PROFILE.name}
            </span>
            <span className="font-mono text-[11px] font-medium text-on-surface-variant tracking-wider whitespace-nowrap mt-0.5">
              DESARROLLO WEB · ANÁLISIS DE DATOS
            </span>
          </div>
        </a>

        {/* Navigation Links (Desktop) */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-1 p-1 rounded-xl bg-surface-container-low/75 border border-outline-variant/20 backdrop-blur-md"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary ${
                  isActive
                    ? 'bg-surface-container-high text-primary font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Primary Action & Avatar */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-primary-container text-on-primary-container font-display text-sm font-semibold hover:bg-primary hover:text-on-primary shadow-[0_0_20px_rgba(14,165,233,0.25)] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>Descargar CV</span>
          </button>

          <a
            href="#sobre-mi"
            onClick={(e) => handleNavClick(e, 'sobre-mi')}
            title={`${PROFILE.name} — Perfil`}
            className="hidden sm:flex items-center justify-center w-9 h-9 ml-1 shrink-0 overflow-hidden rounded-full ring-2 ring-primary/25 focus-visible:outline-2 focus-visible:outline-primary"
          >
            <img
              src={PROFILE.photoUrl}
              alt=""
              className="w-full h-full object-cover"
              style={{ objectPosition: 'center 24%' }}
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-low border-t border-outline-variant/25 px-4 py-3">
          <nav className="flex flex-col gap-1" aria-label="Menú móvil">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-surface-container-high text-primary font-semibold'
                      : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
