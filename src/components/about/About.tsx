'use client';

import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/animations/gsap';
import { SectionMotionAccent } from '@/components/common/SectionMotionAccent';
import { aboutData } from '@/data/about';
import { ProfileReadout } from './ProfileReadout';
import { BuildPhilosophy } from './BuildPhilosophy';
import { Terminal } from 'lucide-react';

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const animatedElements = [
        '.about-label-group',
        '.about-heading',
        '.about-description',
        '.about-quote',
        '.about-readout-panel',
        '.about-readout-row',
        '.about-philosophy-section',
        '.about-philosophy-step',
        '.about-focus-section',
        '.about-focus-tag',
      ];

      if (prefersReducedMotion) {
        gsap.set(animatedElements, { opacity: 1, y: 0 });
        return;
      }

      // Initial state
      gsap.set(
        [
          '.about-label-group',
          '.about-heading',
          '.about-description',
          '.about-quote',
          '.about-readout-panel',
          '.about-philosophy-step',
          '.about-focus-tag',
        ],
        { opacity: 0, y: 20 }
      );

      // ScrollTrigger timeline for upper block
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      tl.fromTo(
        '.about-label-group',
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
      )
        .fromTo(
          '.about-heading',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65 },
          '-=0.2'
        )
        .fromTo(
          '.about-description',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.35'
        )
        .fromTo(
          '.about-quote',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.3'
        )
        .fromTo(
          '.about-readout-panel',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.45'
        )
        .fromTo(
          '.about-philosophy-step',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.08 },
          '-=0.2'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="System Profile and About Section"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-white/[0.06] relative overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto w-full space-y-16 sm:space-y-20">
        {/* Upper Block: Narrative & Structured Readout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start lg:items-center">
          {/* Left Column: Heading, Bio, & Perspective */}
          <div className="lg:col-span-7 space-y-8">
            {/* Section Tag */}
            <div className="about-label-group flex items-center gap-3">
              <span className="font-mono text-xs text-accent tracking-technical uppercase">
                {aboutData.sectionTag}
              </span>
              <span className="h-[1px] w-12 bg-white/[0.1]" />
              <SectionMotionAccent variant="waveform" className="hidden sm:block" />
            </div>

            {/* Main Section Heading */}
            <div className="about-heading space-y-2">
              <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-sans font-semibold tracking-tight text-[#f6f7f2] leading-[1.12]">
                <span className="block">{aboutData.title.line1}</span>
                <span className="block text-[#98a096]">{aboutData.title.line2}</span>
              </h2>
            </div>

            {/* Profile Summary Narrative */}
            <p className="about-description text-base sm:text-lg text-[#98a096] font-light leading-relaxed max-w-xl">
              {aboutData.summary}
            </p>

            {/* Engineering Perspective / Differentiator */}
            <div className="about-quote relative p-5 rounded-sm border border-white/[0.08] bg-white/[0.015] space-y-2 max-w-xl">
              <div className="flex items-center gap-2 text-[10px] font-mono text-accent tracking-wider uppercase">
                <Terminal className="w-3.5 h-3.5" />
                <span>ENGINEERING PERSPECTIVE</span>
              </div>
              <p className="text-sm font-sans text-[#f6f7f2] leading-relaxed italic text-opacity-90">
                &ldquo;{aboutData.approachQuote}&rdquo;
              </p>
            </div>
          </div>

          {/* Right Column: Structured Readout Panel */}
          <div className="lg:col-span-5">
            <ProfileReadout
              fields={aboutData.profileReadout}
              systemMeta={aboutData.systemMeta}
            />
          </div>
        </div>

        {/* Lower Block: Build Philosophy */}
        <BuildPhilosophy steps={aboutData.philosophySteps} />
      </div>
    </section>
  );
}
