'use client';

import React from 'react';
import Image from 'next/image';
import { Project } from '@/data/projects';
import { Terminal } from 'lucide-react';

interface ProjectVisualProps {
  project: Project;
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  return (
    <div className="relative w-full h-40 sm:h-44 overflow-hidden bg-[#08090b] border-b border-white/[0.08] select-none">
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.name} — ${project.tagline} product interface preview`}
          fill
          sizes="(max-width: 640px) 290px, 350px"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        /* Purpose-Built Technical Blueprint Visual Placeholder */
        <div className="absolute inset-0 p-4 flex flex-col justify-between transition-transform duration-700 ease-out group-hover:scale-[1.02]">
          {/* Subtle Blueprint Grid Pattern */}
          <div
            className="absolute inset-0 opacity-25 pointer-events-none bg-[radial-gradient(#a3e635_1px,transparent_1px)] [background-size:16px_16px]"
            aria-hidden="true"
          />

          {/* Corner Crosshairs */}
          <div
            className="absolute top-2 left-2 text-[10px] font-mono text-white/20 pointer-events-none"
            aria-hidden="true"
          >
            +
          </div>
          <div
            className="absolute top-2 right-2 text-[10px] font-mono text-white/20 pointer-events-none"
            aria-hidden="true"
          >
            +
          </div>
          <div
            className="absolute bottom-2 left-2 text-[10px] font-mono text-white/20 pointer-events-none"
            aria-hidden="true"
          >
            +
          </div>
          <div
            className="absolute bottom-2 right-2 text-[10px] font-mono text-white/20 pointer-events-none"
            aria-hidden="true"
          >
            +
          </div>

          {/* Top Bar Metadata */}
          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#98a096] tracking-wider">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="text-[#f6f7f2]">PROJ // {project.number}</span>
            </div>
            <span className="px-2 py-0.5 rounded-sm bg-white/[0.04] border border-white/[0.08] text-lemon text-[9px]">
              {project.visualTag.badge}
            </span>
          </div>

          {/* Center Blueprint Typography */}
          <div className="relative z-10 my-auto text-center space-y-1">
            <h4 className="text-base sm:text-lg font-mono font-semibold tracking-tight text-[#f6f7f2] group-hover:text-white transition-colors">
              {project.visualTag.title}
            </h4>
            <p className="text-[10px] font-mono text-[#98a096] tracking-widest uppercase">
              {project.visualTag.subtitle}
            </p>
          </div>

          {/* Bottom Bar Telemetry */}
          <div className="relative z-10 flex items-center justify-between text-[9px] font-mono text-[#5a6158] border-t border-white/[0.06] pt-2">
            <span>RUNTIME // PRODUCTION_READY</span>
            <span className="text-accent/70 flex items-center gap-1">
              <Terminal className="w-2.5 h-2.5" />
              <span>KERNEL_VERIFIED</span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
