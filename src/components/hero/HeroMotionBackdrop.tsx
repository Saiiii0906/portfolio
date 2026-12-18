'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from '@/animations/gsap';

export function HeroMotionBackdrop() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Subtle opacity pulse for vertex nodes (pinned on path coordinates)
      gsap.to('.hero-float-node', {
        opacity: 0.45,
        duration: 1.8,
        ease: 'sine.inOut',
        stagger: 0.5,
        repeat: -1,
        yoyo: true,
      });

      // Subtle dash-offset signal flow along vector paths
      gsap.to('.hero-signal-path', {
        strokeDashoffset: -120,
        duration: 6,
        ease: 'none',
        repeat: -1,
      });

      // Breathing ambient glows
      gsap.to('.hero-glow-orb', {
        scale: 1.08,
        opacity: 0.75,
        duration: 4.5,
        ease: 'sine.inOut',
        stagger: 1.2,
        repeat: -1,
        yoyo: true,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
      aria-hidden="true"
    >
      {/* Ambient Lime & Lemon Glow Orbs */}
      <div className="hero-glow-orb absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-accent/[0.06] blur-[110px]" />
      <div className="hero-glow-orb absolute top-1/3 right-[-6%] w-[420px] h-[420px] rounded-full bg-lemon/[0.05] blur-[120px]" />

      {/* Left-Side Subtle Vector Signal Paths (Dots pinned exactly on vertices) */}
      <svg
        className="hidden md:block absolute left-0 bottom-10 w-[480px] h-[180px] opacity-40"
        viewBox="0 0 480 180"
        fill="none"
      >
        <path
          d="M0 140 H120 L155 105 H280 L315 70 H460"
          stroke="#a3e635"
          strokeWidth="1"
          strokeOpacity="0.4"
          strokeDasharray="8 8"
          className="hero-signal-path"
        />
        <path
          d="M0 160 H90 L125 125 H240"
          stroke="#fde047"
          strokeWidth="1"
          strokeOpacity="0.3"
          strokeDasharray="6 10"
          className="hero-signal-path"
        />
        <circle cx="155" cy="105" r="3" fill="#a3e635" className="hero-float-node" />
        <circle cx="315" cy="70" r="3" fill="#fde047" className="hero-float-node" />
        <circle cx="125" cy="125" r="2.5" fill="#fde047" className="hero-float-node" />
      </svg>
    </div>
  );
}
