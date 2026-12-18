'use client';

import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/animations/gsap';
import { projectsData } from '@/data/projects';
import { ProjectCard } from './ProjectCard';
import { FolderGit2 } from 'lucide-react';
import { SectionMotionAccent } from '@/components/common/SectionMotionAccent';

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const elements = [
        '.projects-label-group',
        '.projects-heading',
        '.projects-subheading',
        '.projects-meta-strip',
        '.projects-marquee-wrapper',
      ];

      if (prefersReducedMotion) {
        gsap.set(elements, { opacity: 1, y: 0 });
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
        '.projects-label-group',
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.45 }
      )
        .fromTo(
          '.projects-heading',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65 },
          '-=0.2'
        )
        .fromTo(
          '.projects-subheading',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.35'
        )
        .fromTo(
          '.projects-meta-strip',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.4 },
          '-=0.25'
        )
        .fromTo(
          '.projects-marquee-wrapper',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.2'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const projects = projectsData.projects;

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-label="Selected Work and Project Case Studies"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-white/[0.06] relative overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto w-full space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="space-y-6 max-w-3xl">
          {/* Label Group */}
          <div className="projects-label-group flex items-center gap-3">
            <span className="font-mono text-xs text-accent tracking-technical uppercase">
              {projectsData.sectionTag}
            </span>
            <span className="h-[1px] w-12 bg-white/[0.1]" />
            <SectionMotionAccent variant="waveform" className="hidden sm:block" />
          </div>

          {/* Heading */}
          <div className="projects-heading space-y-2">
            <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-sans font-semibold tracking-tight text-[#f6f7f2] leading-[1.12]">
              {projectsData.heading}
            </h2>
          </div>

          {/* Subheading */}
          <p className="projects-subheading text-base sm:text-lg text-[#98a096] font-light leading-relaxed">
            {projectsData.subheading}
          </p>

          {/* Technical Meta Strip */}
          <div className="projects-meta-strip flex flex-wrap items-center gap-4 pt-2 text-[11px] font-mono text-[#98a096]">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-white/[0.02] border border-white/[0.06]">
              <FolderGit2 className="w-3.5 h-3.5 text-accent" />
              <span>INDEX // 05 VERIFIED BUILDS</span>
            </div>
            <span className="text-[#5a6158] hidden sm:inline">
              HOVER TO PAUSE &bull; CONTINUOUS SHOWCASE
            </span>
          </div>
        </div>

        {/* Seamless Infinite Right-to-Left Project Marquee */}
        <div className="projects-marquee-wrapper group/marquee relative w-full overflow-hidden py-2">
          {/* Soft Left & Right Edge Fade Masks */}
          <div
            className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-12 z-20 bg-gradient-to-r from-[#050506] to-transparent"
            aria-hidden="true"
          />
          <div
            className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-12 z-20 bg-gradient-to-l from-[#050506] to-transparent"
            aria-hidden="true"
          />

          {/* Track: Two identical groups for a 100% seamless -50% loop */}
          <div className="flex w-max items-stretch animate-marquee-rtl group-hover/marquee:[animation-play-state:paused]">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex items-stretch gap-5 pr-5"
              >
                {projects.map((project) => (
                  <ProjectCard
                    key={`${dupIndex}-${project.id}`}
                    project={project}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
