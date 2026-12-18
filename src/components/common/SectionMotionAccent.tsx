'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from '@/animations/gsap';

interface SectionMotionAccentProps {
  variant?: 'waveform' | 'orbit' | 'circuit';
  className?: string;
}

export function SectionMotionAccent({
  variant = 'waveform',
  className = '',
}: SectionMotionAccentProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to('.section-pulse-line', {
        strokeDashoffset: -80,
        duration: 4.5,
        ease: 'none',
        repeat: -1,
      });

      gsap.to('.section-float-dot', {
        opacity: 0.45,
        duration: 1.8,
        ease: 'sine.inOut',
        stagger: 0.4,
        repeat: -1,
        yoyo: true,
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {variant === 'waveform' && (
        <svg className="w-40 h-8 opacity-55" viewBox="0 0 160 32" fill="none">
          <path
            d="M2 16 H28 L36 6 L46 26 L56 10 L64 22 L72 16 H158"
            stroke="url(#secWaveGrad)"
            strokeWidth="1.25"
            strokeDasharray="6 6"
            className="section-pulse-line"
          />
          <circle cx="36" cy="6" r="2" fill="#fde047" className="section-float-dot" />
          <circle cx="64" cy="22" r="2" fill="#a3e635" className="section-float-dot" />
          <defs>
            <linearGradient id="secWaveGrad" x1="0" y1="0" x2="160" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#a3e635" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#fde047" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#a3e635" stopOpacity="0.15" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {variant === 'orbit' && (
        <svg className="w-16 h-16 opacity-45" viewBox="0 0 64 64" fill="none">
          <g className="origin-center animate-orbit-slow">
            <circle
              cx="32"
              cy="32"
              r="24"
              stroke="#a3e635"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <circle cx="32" cy="8" r="2.2" fill="#fde047" />
          </g>
          <g className="origin-center animate-orbit-reverse">
            <circle
              cx="32"
              cy="32"
              r="14"
              stroke="#fde047"
              strokeWidth="0.9"
              strokeDasharray="2 5"
              strokeOpacity="0.7"
            />
          </g>
          <circle cx="32" cy="32" r="2.5" fill="#a3e635" />
        </svg>
      )}

      {variant === 'circuit' && (
        <svg className="w-44 h-10 opacity-50" viewBox="0 0 176 40" fill="none">
          <path
            d="M0 28 H48 L60 12 H116 L128 24 H176"
            stroke="#a3e635"
            strokeWidth="1.1"
            strokeDasharray="6 6"
            className="section-pulse-line"
          />
          <circle cx="60" cy="12" r="2.2" fill="#fde047" className="section-float-dot" />
          <circle cx="128" cy="24" r="2.2" fill="#a3e635" className="section-float-dot" />
        </svg>
      )}
    </div>
  );
}
