'use client';

import React from 'react';
import { InitiativeItem } from '@/data/experience';
import { Award, Compass, Flag } from 'lucide-react';

interface LeadershipSectionProps {
  initiatives: InitiativeItem[];
}

export function LeadershipSection({ initiatives }: LeadershipSectionProps) {
  return (
    <div className="leadership-section space-y-8 pt-8 border-t border-white/[0.08]">
      {/* Subsection Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs text-accent tracking-technical uppercase">
            LEADERSHIP &amp; COMMUNITY INITIATIVES
          </span>
          <span className="h-[1px] w-8 bg-white/[0.1]" />
        </div>
        <span className="text-[11px] font-mono text-[#98a096] tracking-wider uppercase">
          CAMPUS HACKATHONS &bull; CLOUD WORKSHOPS &bull; STARTUP EXPOS
        </span>
      </div>

      {/* Initiatives Matrix Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {initiatives.map((item) => (
          <div
            key={item.id}
            className="leadership-card group relative p-5 rounded-sm border border-white/[0.08] bg-[#0b0c0e] hover:border-accent/45 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between space-y-4 shadow-lg"
          >
            {/* Top Indicator Strip */}
            <div className="flex items-center justify-between text-[10px] font-mono text-[#98a096] tracking-wider uppercase border-b border-white/[0.05] pb-2.5">
              <span className="text-accent">{item.category}</span>
              {item.badge && (
                <span className="px-2 py-0.5 rounded-sm bg-lemon/10 border border-lemon/25 text-lemon text-[9px]">
                  {item.badge}
                </span>
              )}
            </div>

            {/* Title & Role */}
            <div className="space-y-1">
              <h4 className="text-base font-sans font-medium text-[#f6f7f2] group-hover:text-white transition-colors">
                {item.title}
              </h4>
              <p className="text-xs font-mono text-accent">
                {item.role}
              </p>
              <p className="text-[11px] font-mono text-[#98a096]">
                {item.context} &bull; {item.period}
              </p>
            </div>

            {/* Description */}
            <p className="text-xs font-sans text-[#98a096] font-light leading-relaxed">
              {item.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/[0.04]">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-sm bg-white/[0.02] border border-white/[0.05] text-[10px] font-mono text-[#98a096]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
