'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { CertificationItem } from '@/data/certifications';
import { X, Award, ShieldCheck, ExternalLink, Terminal } from 'lucide-react';

interface CertificationModalProps {
  certification: CertificationItem | null;
  onClose: () => void;
}

export function CertificationModal({ certification, onClose }: CertificationModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!certification) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [certification, onClose]);

  if (!certification) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certification-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#050506]/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div
        ref={modalRef}
        className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-sm border border-white/[0.1] bg-[#0c0f17] shadow-2xl flex flex-col focus:outline-none"
      >
        {/* Modal Top Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-[#0c0f17]/95 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider text-accent uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span>CREDENTIAL SPEC // {certification.issuer}</span>
          </div>

          <button
            ref={closeButtonRef}
            onClick={onClose}
            aria-label="Close modal dialog"
            className="p-1.5 rounded-sm text-[#98a096] hover:text-white hover:bg-white/[0.05] transition-colors focus-visible:ring-1 focus-visible:ring-accent"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Certificate Media Viewport */}
          {certification.image ? (
            <div className="relative w-full aspect-[4/3] rounded-sm overflow-hidden border border-white/[0.08] bg-[#080b11]">
              <Image
                src={certification.image}
                alt={`${certification.title} issued by ${certification.issuer} certificate`}
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-contain p-2"
              />
            </div>
          ) : (
            /* Technical Credential Inspection Visual */
            <div className="relative w-full aspect-[16/7] rounded-sm overflow-hidden bg-[#080b11] border border-white/[0.08] p-6 flex flex-col justify-between">
              <div
                className="absolute inset-0 opacity-[0.06] pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #a3e635 1px, transparent 1px), linear-gradient(to bottom, #a3e635 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />
              <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#98a096]">
                <span className="flex items-center gap-1.5 text-accent">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>ISSUER // {certification.issuer}</span>
                </span>
                <span className="text-accent font-mono text-[10px]">[ VERIFIED_RECORD ]</span>
              </div>
              <div className="relative z-10 space-y-1 text-center my-auto">
                <span className="text-sm sm:text-base font-mono text-[#f6f7f2] uppercase tracking-wide block font-medium">
                  {certification.title}
                </span>
                <span className="text-[11px] font-mono text-accent/80 block">
                  {certification.category}
                </span>
              </div>
              <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#5a6158]">
                <span>ISSUING BODY: {certification.issuer}</span>
                <span className="text-[#98a096]">STATUS: DOCUMENTED</span>
              </div>
            </div>
          )}

          {/* Credential Header */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-accent">
              <span>{certification.issuer}</span>
              <span className="text-[#5a6158]">{'//'}</span>
              <span className="text-[#98a096]">{certification.category}</span>
            </div>
            <h2 id="certification-modal-title" className="text-2xl sm:text-3xl font-sans font-medium text-[#f6f7f2]">
              {certification.title}
            </h2>
          </div>

          {/* Metadata Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="p-3 rounded-sm bg-white/[0.02] border border-white/[0.06] space-y-1">
              <span className="text-[10px] font-mono text-[#71717a] uppercase block">
                Issuing Entity:
              </span>
              <span className="text-sm font-sans font-medium text-white/90">
                {certification.issuer}
              </span>
            </div>

            <div className="p-3 rounded-sm bg-white/[0.02] border border-white/[0.06] space-y-1">
              <span className="text-[10px] font-mono text-[#71717a] uppercase block flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-accent" />
                <span>Verification State:</span>
              </span>
              <span className="text-sm font-mono text-accent">
                {certification.status || 'VERIFIED RECORD'}
              </span>
            </div>
          </div>

          {/* Description */}
          {certification.description && (
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-accent block">
                SCOPE &amp; FOUNDATIONS
              </span>
              <p className="text-xs sm:text-sm text-[#98a096] font-light leading-relaxed">
                {certification.description}
              </p>
            </div>
          )}

          {/* External Verification URL (Only when verified URL exists) */}
          {certification.verificationUrl && (
            <div className="pt-2">
              <a
                href={certification.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-accent/10 border border-accent/30 text-xs font-mono text-accent hover:bg-accent/20 transition-colors"
              >
                <span>VERIFY ON ISSUER REGISTRY</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {/* Tags */}
          <div className="pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
            {certification.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-[10px] font-mono rounded-sm bg-white/[0.02] border border-white/[0.06] text-[#71717a]"
              >
                [ {tag} ]
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
