'use client';

import React from 'react';
import Image from 'next/image';
import { HeroConfig } from '@/data/hero';

interface HeroVisualProps {
  imageConfig: HeroConfig['image'];
  identity: HeroConfig['identity'];
}

export function HeroVisual({ imageConfig }: HeroVisualProps) {
  return (
    <div className="relative flex items-center justify-center w-full py-6 sm:py-8">
      {/* Centered Rotating Orbital Circles Behind Portrait */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] sm:w-[480px] sm:h-[480px] lg:w-[540px] lg:h-[540px] pointer-events-none select-none z-0"
        aria-hidden="true"
      >
        <svg viewBox="0 0 600 600" fill="none" className="w-full h-full">
          {/* Outer Bigger Circle - Clockwise */}
          <g className="origin-center animate-orbit-slow">
            <circle
              cx="300"
              cy="300"
              r="272"
              stroke="url(#heroOrbitGrad)"
              strokeWidth="1.2"
              strokeDasharray="6 10"
              strokeOpacity="0.45"
            />
            <circle cx="300" cy="28" r="4" fill="#a3e635" />
            <circle cx="572" cy="300" r="3" fill="#fde047" />
          </g>

          {/* Inner Circle - Anti-Clockwise (Visible in Background Around Portrait) */}
          <g className="origin-center animate-orbit-reverse">
            <circle
              cx="300"
              cy="300"
              r="222"
              stroke="#fde047"
              strokeWidth="1.1"
              strokeDasharray="3 10"
              strokeOpacity="0.4"
            />
            <circle cx="78" cy="300" r="3.5" fill="#fde047" />
            <circle cx="300" cy="522" r="3" fill="#a3e635" />
          </g>

          {/* Subtle Crosshair Axis Lines */}
          <line x1="300" y1="16" x2="300" y2="584" stroke="#a3e635" strokeOpacity="0.08" strokeWidth="1" />
          <line x1="16" y1="300" x2="584" y2="300" stroke="#fde047" strokeOpacity="0.08" strokeWidth="1" />

          <defs>
            <linearGradient id="heroOrbitGrad" x1="0" y1="0" x2="600" y2="600" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#a3e635" />
              <stop offset="50%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#a3e635" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-[250px] sm:max-w-[280px] lg:max-w-[300px] mx-auto">
        {/* Subtle Ambient Lemon & Lime Glow behind Image */}
        <div
          className="absolute -inset-3 bg-gradient-to-tr from-accent/20 via-lemon/10 to-transparent rounded-sm blur-2xl opacity-50 pointer-events-none"
          aria-hidden="true"
        />

        {/* Clean Framed Portrait Container */}
        <div className="relative group rounded-sm border border-white/[0.1] bg-[#0b0c0e] p-2.5 transition-all duration-500 hover:border-accent/50 shadow-2xl">
          {/* Minimal Corner Brackets */}
          <div
            className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t border-l border-accent/70 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t border-r border-lemon/70 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b border-l border-lemon/70 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b border-r border-accent/70 pointer-events-none"
            aria-hidden="true"
          />

          {/* Image Display Container */}
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-[#111315]">
            <Image
              src={imageConfig.src}
              alt={imageConfig.alt}
              fill
              priority
              sizes="(max-width: 640px) 250px, (max-width: 1024px) 280px, 300px"
              className="object-cover object-[center_18%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />

            {/* Subtle Motion Graphic Scanline Sweep */}
            <div
              className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-accent/10 to-transparent pointer-events-none animate-scanline"
              aria-hidden="true"
            />

            {/* Subtle Bottom Vignette */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#050506]/65 via-transparent to-transparent pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
