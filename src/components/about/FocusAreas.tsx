'use client';

import React from 'react';
import { FocusArea } from '@/data/about';

interface FocusAreasProps {
  areas: FocusArea[];
}

export function FocusAreas({ areas }: FocusAreasProps) {
  return (
    <div className="about-focus-section space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-accent tracking-technical uppercase">
            CURRENTLY EXPLORING
          </span>
          <span className="h-[1px] w-8 bg-white/[0.1]" />
        </div>
        <span className="text-[11px] font-mono text-[#98a096] tracking-wider uppercase">
          ACTIVE TECHNICAL DOMAINS &bull; LEARNING THROUGH IMPLEMENTATION
        </span>
      </div>

      {/* Focus Area Tags */}
      <div className="flex flex-wrap gap-2.5">
        {areas.map((area) => (
          <div
            key={area.id}
            className="about-focus-tag group flex items-center gap-2 px-3 py-2 rounded-sm border border-white/[0.07] bg-[#0c0c10] hover:border-accent/40 hover:bg-white/[0.02] transition-all duration-300"
          >
            <span className="w-1 h-1 rounded-full bg-accent/60 group-hover:bg-accent transition-colors" />
            <span className="text-xs font-sans text-[#f6f7f2] group-hover:text-white transition-colors">
              {area.name}
            </span>
            <span className="text-[9px] font-mono text-[#5a6158] group-hover:text-[#98a096] tracking-wider uppercase transition-colors">
              [{area.category}]
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
