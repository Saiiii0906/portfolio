'use client';

import React from 'react';
import { CertificationItem } from '@/data/certifications';
import { ShieldCheck } from 'lucide-react';

interface CertificationCardProps {
  certification: CertificationItem;
  onSelect: (certification: CertificationItem) => void;
  className?: string;
}

export function CertificationCard({
  certification,
  onSelect,
  className = '',
}: CertificationCardProps) {
  return (
    <article
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-label={`View credential details for ${certification.title} by ${certification.issuer}`}
      onClick={() => onSelect(certification)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(certification);
        }
      }}
      className={`certification-card group relative rounded-sm border border-white/[0.08] bg-[#0b0c0e] p-5 sm:p-6 transition-all duration-300 hover:border-accent/45 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(163,230,53,0.12)] flex flex-col justify-between cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-accent shadow-xl ${className}`}
    >
      {/* Top Metadata Header */}
      <div className="space-y-4">
        {/* Issuer // Category Bar */}
        <div className="flex items-center justify-between gap-2 text-[10px] font-mono tracking-wider">
          <span className="text-accent uppercase font-medium">
            {certification.issuer} {'//'} {certification.category}
          </span>
          <span className="inline-flex items-center gap-1 text-lemon text-[9px] uppercase px-1.5 py-0.5 rounded-sm bg-lemon/10 border border-lemon/25">
            <ShieldCheck className="w-2.5 h-2.5 text-lemon" />
            <span>VERIFIED</span>
          </span>
        </div>

        {/* Credential Name */}
        <div className="space-y-1">
          <h3 className="text-lg sm:text-xl font-sans font-semibold text-[#f6f7f2] group-hover:text-white transition-colors leading-snug">
            {certification.title}
          </h3>
          <p className="text-xs font-mono text-[#98a096]">
            Issuer: <strong className="text-[#f6f7f2] font-normal">{certification.issuer}</strong>
          </p>
        </div>

        {/* Short Summary */}
        {certification.description && (
          <p className="text-xs font-sans text-[#98a096] line-clamp-2 leading-relaxed font-light">
            {certification.description}
          </p>
        )}
      </div>

      {/* Bottom Footer: Tags */}
      <div className="pt-5 mt-5 border-t border-white/[0.06] flex flex-wrap gap-1.5">
        {certification.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 text-[10px] font-mono rounded-sm bg-white/[0.025] border border-white/[0.06] text-[#98a096] group-hover:border-accent/25 group-hover:text-[#f6f7f2] transition-colors"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
