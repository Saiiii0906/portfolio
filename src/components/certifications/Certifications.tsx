'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/animations/gsap';
import { SectionMotionAccent } from '@/components/common/SectionMotionAccent';
import {
  certificationsData,
  certificationsSectionConfig,
  CertificationItem,
} from '@/data/certifications';
import { CertificationCard } from './CertificationCard';
import { CertificationModal } from './CertificationModal';

export function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const animatedElements = [
        '.cert-label-group',
        '.cert-heading',
        '.cert-subheading',
        '.certification-card',
      ];

      if (prefersReducedMotion) {
        gsap.set(animatedElements, { opacity: 1, y: 0 });
        return;
      }

      // Initial state
      gsap.set(animatedElements, { opacity: 0, y: 20 });

      // ScrollTrigger timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      tl.fromTo(
        '.cert-label-group',
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
      )
        .fromTo(
          '.cert-heading',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65 },
          '-=0.2'
        )
        .fromTo(
          '.cert-subheading',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.35'
        )
        .fromTo(
          '.certification-card',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 },
          '-=0.25'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="certifications"
      ref={sectionRef}
      aria-label="Technical Certifications and Verified Credentials"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-white/[0.06] relative overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto w-full space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="space-y-6 max-w-3xl">
          {/* Section Tag */}
          <div className="cert-label-group flex items-center gap-3">
            <span className="font-mono text-xs text-accent tracking-technical uppercase">
              {certificationsSectionConfig.sectionTag}
            </span>
            <span className="h-[1px] w-12 bg-white/[0.1]" />
            <SectionMotionAccent variant="circuit" className="hidden sm:block" />
          </div>

          {/* Heading */}
          <div className="cert-heading space-y-2">
            <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-sans font-semibold tracking-tight text-[#f6f7f2] leading-[1.12]">
              {certificationsSectionConfig.heading}
            </h2>
          </div>

          {/* Subheading */}
          <p className="cert-subheading text-base sm:text-lg text-[#98a096] font-light leading-relaxed">
            {certificationsSectionConfig.subheading}
          </p>
        </div>

        {/* Credential Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {certificationsData.map((cert) => (
            <CertificationCard
              key={cert.id}
              certification={cert}
              onSelect={setSelectedCert}
              className="h-full"
            />
          ))}
        </div>
      </div>

      {/* Detail Modal Dialog */}
      <CertificationModal
        certification={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}

// Backwards-compatible export
export default Certifications;
