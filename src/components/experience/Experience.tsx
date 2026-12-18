'use client';

import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/animations/gsap';
import { experienceData } from '@/data/experience';
import { ExperienceTimeline } from './ExperienceTimeline';
import { LeadershipSection } from './LeadershipSection';
import { SectionMotionAccent } from '@/components/common/SectionMotionAccent';

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const elements = [
        '.experience-label-group',
        '.experience-heading',
        '.experience-subheading',
        '.experience-node',
        '.leadership-section',
        '.leadership-card',
      ];

      if (prefersReducedMotion) {
        gsap.set(elements, { opacity: 1, y: 0 });
        gsap.set('.timeline-progress-line', { scaleY: 1 });
        return;
      }

      gsap.set(elements, { opacity: 0 });

      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });

      tl.fromTo(
        '.experience-label-group',
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.45 }
      )
        .fromTo(
          '.experience-heading',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.2'
        )
        .fromTo(
          '.experience-subheading',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.35'
        )
        .fromTo(
          '.experience-node',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 },
          '-=0.2'
        )
        .fromTo(
          '.leadership-section',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.2'
        )
        .fromTo(
          '.leadership-card',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.08 },
          '-=0.3'
        );

      // Scroll-linked animated timeline progress line
      gsap.fromTo(
        '.timeline-progress-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.experience-timeline-container',
            start: 'top 75%',
            end: 'bottom 65%',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-label="Professional Experience and Leadership Timeline"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-white/[0.06] relative overflow-x-clip"
    >
      {/* Invisible anchor target for backwards-compatible #journey navigation */}
      <div id="journey" className="absolute -top-24 pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto w-full space-y-14 sm:space-y-16">
        {/* Clean Section Header */}
        <div className="space-y-5 max-w-3xl">
          <div className="experience-label-group flex items-center gap-3">
            <span className="font-mono text-xs text-accent tracking-technical uppercase">
              {experienceData.sectionTag}
            </span>
            <span className="h-[1px] w-12 bg-white/[0.1]" />
            <SectionMotionAccent variant="circuit" className="hidden sm:block" />
          </div>

          <div className="experience-heading space-y-2">
            <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-sans font-semibold tracking-tight text-[#f6f7f2] leading-[1.12]">
              {experienceData.heading}
            </h2>
          </div>

          <p className="experience-subheading text-base sm:text-lg text-[#98a096] font-light leading-relaxed">
            {experienceData.subheading}
          </p>
        </div>

        {/* 1. Main Continuous Timeline */}
        <ExperienceTimeline items={experienceData.timeline} />

        {/* 2. Leadership & Community Initiatives Subsection */}
        <LeadershipSection initiatives={experienceData.initiatives} />
      </div>
    </section>
  );
}
