import React from 'react';
import {
  AtSign,
  ExternalLink,
  MessageCircle,
  Phone,
  Share2,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { DevSysLogo } from './DevSysLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="no-print w-full bg-surface-container-lowest mt-16 py-10 border-t border-outline-variant/20 shadow-[0_-1px_12px_rgba(0,0,0,0.18)]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <DevSysLogo className="h-6 w-6 shrink-0" />
              <span className="font-display text-lg font-semibold text-on-surface">
                {PROFILE.name}
              </span>
            </div>
            <p className="text-sm text-on-surface-variant max-w-md leading-relaxed">
              {PROFILE.role} | {PROFILE.specialization}
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-surface-container-high/80 border border-outline-variant/20">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary" />
            </span>
            <span className="font-mono text-xs text-secondary font-medium tracking-wide uppercase">
              Buscando oportunidades
            </span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t border-outline-variant/15">
          <div className="flex flex-wrap items-center gap-5">
            {PROFILE.githubUrl && (
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-on-surface-variant hover:text-primary transition-colors"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            )}
            {PROFILE.linkedinUrl && (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-on-surface-variant hover:text-primary transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
            )}
            {PROFILE.phone && (
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-on-surface-variant hover:text-primary transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Teléfono</span>
              </a>
            )}
            {PROFILE.whatsappUrl && (
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-on-surface-variant hover:text-primary transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            )}
            {PROFILE.upworkUrl && (
              <a
                href={PROFILE.upworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-on-surface-variant hover:text-primary transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Upwork</span>
              </a>
            )}
            {PROFILE.email && (
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-on-surface-variant hover:text-primary transition-colors"
              >
                <AtSign className="w-3.5 h-3.5" />
                <span>Email</span>
              </a>
            )}
          </div>

          <div className="font-mono text-xs text-outline text-center md:text-right">
            © {new Date().getFullYear()} {PROFILE.name}
          </div>
        </div>
      </div>
    </footer>
  );
};
