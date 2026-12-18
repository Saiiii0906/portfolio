'use client';

import React from 'react';
import { ExperienceItem } from '@/data/experience';
import { Briefcase, CheckCircle2 } from 'lucide-react';

interface ExperienceNodeProps {
  item: ExperienceItem;
  index: number;
}

export function ExperienceNode({ item }: ExperienceNodeProps) {
  const isCurrent = item.status === 'Current';

  return (
    <div className="experience-node relative flex items-start gap-4 sm:gap-7 group">
      {/* Timeline Node Indicator (w-4 h-4 => center at 8px) */}
      <div className="relative shrink-0 flex flex-col items-center z-10 pt-1.5">
        <div
          className={`w-4 h-4 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
            isCurrent
              ? 'border-lemon bg-[#050506] group-hover:bg-lemon/20 group-hover:shadow-[0_0_12px_rgba(253,224,71,0.75)]'
              : 'border-accent/60 bg-[#050506] group-hover:border-accent group-hover:bg-accent/25 group-hover:shadow-[0_0_10px_rgba(163,230,53,0.6)]'
          }`}
          aria-hidden="true"
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isCurrent ? 'bg-lemon animate-pulse' : 'bg-accent/80'
            }`}
          />
        </div>
      </div>

      {/* Node Content Card */}
      <div className="flex-1 pb-8 sm:pb-10">
        <div className="p-5 sm:p-6 rounded-sm border border-white/[0.08] bg-[#0b0c0e] group-hover:border-accent/45 group-hover:-translate-y-0.5 transition-all duration-300 shadow-xl space-y-4">
          {/* Card Top Strip: Period & Status */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono tracking-wider uppercase border-b border-white/[0.06] pb-3">
            <div className="flex items-center gap-2">
              <span className="text-accent font-medium">{item.period}</span>
              <span className="text-[#5a6158]">&bull;</span>
              <span className="text-[#98a096]">{item.type}</span>
            </div>

            {isCurrent ? (
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm bg-lemon/10 border border-lemon/25 text-lemon text-[9px]">
                <span className="w-1 h-1 rounded-full bg-lemon animate-pulse" />
                <span>ACTIVE</span>
              </span>
            ) : (
              <span className="text-[#5a6158] text-[9px]">COMPLETED</span>
            )}
          </div>

          {/* Role & Organization */}
          <div className="space-y-1">
            <h3 className="text-lg sm:text-xl font-sans font-semibold tracking-tight text-[#f6f7f2] group-hover:text-white transition-colors">
              {item.role}
            </h3>
            <p className="text-xs sm:text-sm font-mono text-[#98a096] flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-accent/80 shrink-0" />
              <span>{item.organization}</span>
            </p>
          </div>

          {/* Concise Context Description */}
          <p className="text-xs sm:text-sm font-sans text-[#98a096] leading-relaxed">
            {item.description}
          </p>

          {/* Key Contributions */}
          <div className="p-3.5 rounded-sm bg-white/[0.015] border border-white/[0.05] space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-technical text-accent/90 flex items-center gap-1.5">
              <CheckCircle2 className="w-3 h-3 text-accent" />
              <span>KEY IMPACT</span>
            </span>
            <ul className="space-y-1.5 text-xs font-sans text-[#f6f7f2]">
              {item.contributions.map((contribution, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-accent mt-0.5 shrink-0">&rarr;</span>
                  <span className="leading-snug">{contribution}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-sm bg-white/[0.025] border border-white/[0.06] text-[10px] font-mono text-[#98a096] uppercase"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
