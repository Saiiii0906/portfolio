'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from '@/animations/gsap';
import { heroConfig } from '@/data/hero';
import { HeroIdentity } from './HeroIdentity';
import { HeroVisual } from './HeroVisual';
import { HeroMotionBackdrop } from './HeroMotionBackdrop';

interface HeroProps {
  isLoaded?: boolean;
}

export function Hero({ isLoaded = true }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const animTriggeredRef = useRef(false);

  useEffect(() => {
    // Only run when loaded and not already triggered
    if (!isLoaded || animTriggeredRef.current) return;
    animTriggeredRef.current = true;

    const ctx = gsap.context(() => {
      // Check prefers-reduced-motion
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const elements = [
        '.hero-label-group',
        '.hero-headline-group',
        '.hero-summary',
        '.hero-cta-group',
        '.hero-socials-group',
        '.hero-visual-card',
      ];

      if (prefersReducedMotion) {
        gsap.set(elements, { opacity: 1, y: 0, scale: 1 });
        return;
      }

      // Initial state
      gsap.set(elements, { opacity: 0 });

      // Clean sequential reveal timeline
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        delay: 0.1,
      });

      tl.fromTo(
        '.hero-label-group',
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
      )
        .fromTo(
          '.hero-headline-group',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65 },
          '-=0.2'
        )
        .fromTo(
          '.hero-summary',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.55 },
          '-=0.35'
        )
        .fromTo(
          '.hero-cta-group',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.3'
        )
        .fromTo(
          '.hero-socials-group',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.4 },
          '-=0.25'
        )
        .fromTo(
          '.hero-visual-card',
          { opacity: 0, scale: 0.96, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: 'power2.out' },
          '-=0.45'
        );
    }, heroRef);

    return () => ctx.revert();
  }, [isLoaded]);

  return (
    <section
      id="home"
      ref={heroRef}
      aria-label="System Introduction and Core Overview"
      className="relative min-h-[85vh] lg:min-h-[92vh] flex items-center justify-center pt-24 pb-16 sm:pt-28 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-white/[0.06] overflow-hidden"
    >
      {/* Landing Page Motion Graphics Backdrop */}
      <HeroMotionBackdrop />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
        {/* Left Column: Core Identity & Call to Action */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <HeroIdentity config={heroConfig} />
        </div>

        {/* Right Column: Balanced Portrait Frame */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end hero-visual-card">
          <HeroVisual imageConfig={heroConfig.image} identity={heroConfig.identity} />
        </div>
      </div>
    </section>
  );
}
