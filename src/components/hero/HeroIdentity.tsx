'use client';

import React, { useState } from 'react';
import { ArrowDownRight, FileText, ArrowUpRight } from 'lucide-react';
import { HeroConfig } from '@/data/hero';
import { HeroSocialLinks } from './HeroSocialLinks';
import { useSmoothScroll } from '@/components/navigation/SmoothScrollProvider';

interface HeroIdentityProps {
  config: HeroConfig;
}

export function HeroIdentity({ config }: HeroIdentityProps) {
  const { lenis } = useSmoothScroll();
  const [resumeNotice, setResumeNotice] = useState(false);

  const handleScrollToWork = (e: React.MouseEvent) => {
    e.preventDefault();
    const targetElement = document.getElementById(config.ctas.primary.targetId);
    if (targetElement) {
      if (lenis) {
        lenis.scrollTo(targetElement, { offset: -60, duration: 1.2 });
      } else {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleResumeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!config.ctas.secondary.resumeUrl) {
      e.preventDefault();
      setResumeNotice(true);
      setTimeout(() => setResumeNotice(false), 3500);
    }
  };

  return (
    <div className="flex flex-col justify-center space-y-5 sm:space-y-6 max-w-xl">
      {/* 1. Availability Status */}
      {config.availability.isAvailable && (
        <div className="hero-label-group flex items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-lemon/10 border border-lemon/25 text-[11px] font-mono text-lemon tracking-wider uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-lemon animate-pulse" />
            <span>{config.availability.status}</span>
          </div>
        </div>
      )}

      {/* 2. Name, Role & Main Headline */}
      <div className="hero-headline-group space-y-3">
        <p className="font-mono text-xs sm:text-sm text-accent uppercase tracking-technical">
          {config.identity.fullName}
        </p>

        <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-sans font-semibold tracking-tight text-[#f6f7f2] leading-[1.08]">
          <span className="block">{config.headline.primary}</span>
          <span className="block bg-gradient-to-r from-lemon via-accent to-[#98a096] bg-clip-text text-transparent">
            {config.headline.secondary}
          </span>
        </h1>
      </div>

      {/* 3. Concise Supporting Copy */}
      <p className="hero-summary text-sm sm:text-base text-[#98a096] font-normal leading-relaxed max-w-lg">
        {config.summary}
      </p>

      {/* 4. CTA Action Buttons */}
      <div className="hero-cta-group flex flex-wrap items-center gap-3 pt-1">
        {/* Primary CTA */}
        <button
          type="button"
          onClick={handleScrollToWork}
          className="group relative inline-flex items-center justify-center gap-2 h-11 px-6 rounded-sm bg-accent hover:bg-accent-hover text-black text-xs font-mono tracking-wider uppercase font-semibold shadow-[0_0_22px_rgba(163,230,53,0.28)] hover:shadow-[0_0_28px_rgba(253,224,71,0.42)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span>{config.ctas.primary.label}</span>
          <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
        </button>

        {/* Secondary CTA */}
        <div className="relative">
          <a
            href={config.ctas.secondary.resumeUrl || '#resume'}
            onClick={handleResumeClick}
            target={config.ctas.secondary.resumeUrl ? '_blank' : undefined}
            rel="noopener noreferrer"
            aria-label="Open Resume PDF in a new tab"
            className="group inline-flex items-center justify-center gap-2 h-11 px-5 rounded-sm bg-white/[0.03] hover:bg-lemon/[0.06] border border-white/[0.1] hover:border-lemon/40 text-[#f6f7f2] text-xs font-mono tracking-wider uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lemon"
          >
            <FileText className="w-3.5 h-3.5 text-lemon transition-transform duration-300 group-hover:scale-110" />
            <span>{config.ctas.secondary.label}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#98a096] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* Ephemeral Feedback for Pending Resume Attachment */}
          {resumeNotice && (
            <div
              role="status"
              aria-live="polite"
              className="absolute left-0 -bottom-8 px-2 py-1 rounded-sm bg-[#111315] border border-white/[0.1] text-[10px] font-mono text-accent whitespace-nowrap z-20 shadow-md"
            >
              {'// Resume link will be activated once PDF is provided'}
            </div>
          )}
        </div>
      </div>

      {/* 5. Social Links */}
      <div className="hero-socials-group pt-1">
        <HeroSocialLinks socials={config.socials} />
      </div>
    </div>
  );
}
