import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  Share2,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setCopyError(false);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  };

  return (
    <section id="contacto" className="py-16 scroll-mt-24">
      <div className="w-full bg-surface-container-low rounded-2xl p-6 sm:p-10 lg:p-14 border border-outline-variant/20 shadow-2xl relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary/10 rounded-full blur-[90px] pointer-events-none"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="font-mono text-xs font-medium text-secondary uppercase tracking-widest">
              Contacto profesional
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-on-surface leading-[1.12] tracking-tight [text-wrap:balance]">
              Hablemos.
            </h2>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {PROFILE.email && (
                <>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container font-display text-sm font-semibold hover:bg-primary hover:text-on-primary transition-all shadow-[0_0_20px_rgba(14,165,233,0.3)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>{PROFILE.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-live="polite"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-highest text-on-surface font-mono text-xs font-medium hover:bg-surface-bright transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-secondary shrink-0" />
                        <span className="text-secondary">¡Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 shrink-0" />
                        <span>Copiar correo</span>
                      </>
                    )}
                  </button>
                </>
              )}
              {copyError && (
                <span className="text-xs text-error" role="status">
                  No se pudo copiar. Correo: {PROFILE.email}
                </span>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/20 flex flex-col gap-4 shadow-xl">
            <div className="flex items-center justify-between pb-1">
              <span className="font-mono text-xs font-medium text-primary uppercase tracking-wider">
                Perfiles profesionales
              </span>
              <span className="font-mono text-[11px] text-secondary">
                {PROFILE.name}
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {PROFILE.phone && (
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 p-3 rounded-lg bg-surface-container hover:bg-surface-container-high transition-colors text-on-surface"
                >
                  <Phone className="w-4 h-4 text-secondary shrink-0" />
                  <span className="font-display text-sm font-medium">{PROFILE.phone}</span>
                </a>
              )}
              {PROFILE.whatsappUrl && (
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-lg bg-surface-container hover:bg-surface-container-high transition-colors text-on-surface"
                >
                  <MessageCircle className="w-4 h-4 text-secondary shrink-0" />
                  <span className="font-display text-sm font-medium">WhatsApp</span>
                </a>
              )}

              {PROFILE.linkedinUrl && (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-lg bg-surface-container hover:bg-surface-container-high transition-colors text-on-surface"
                >
                  <Share2 className="w-4 h-4 text-primary shrink-0" />
                  <span className="font-display text-sm font-medium">LinkedIn</span>
                </a>
              )}

              {PROFILE.upworkUrl && (
                <a
                  href={PROFILE.upworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-lg bg-surface-container hover:bg-surface-container-high transition-colors text-on-surface"
                >
                  <ExternalLink className="w-4 h-4 text-secondary shrink-0" />
                  <span className="font-display text-sm font-medium">Upwork</span>
                </a>
              )}

              {PROFILE.githubUrl && (
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-lg bg-surface-container hover:bg-surface-container-high transition-colors text-on-surface"
                >
                  <Terminal className="w-4 h-4 text-secondary shrink-0" />
                  <span className="font-display text-sm font-medium">GitHub</span>
                </a>
              )}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
