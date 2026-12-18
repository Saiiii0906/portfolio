'use client';

import React from 'react';
import { ExperienceItem } from '@/data/experience';
import { ExperienceNode } from './ExperienceNode';

interface ExperienceTimelineProps {
  items: ExperienceItem[];
}

export function ExperienceTimeline({ items }: ExperienceTimelineProps) {
  return (
    <div className="experience-timeline-container relative max-w-4xl mx-auto">
      {/* Static Background Track Line (centered at 8px to match w-4 node dot) */}
      <div
        className="absolute left-[7px] top-3 bottom-8 w-[2px] bg-white/[0.08] pointer-events-none"
        aria-hidden="true"
      />

      {/* Animated Scroll-Linked Progress Line */}
      <div
        className="timeline-progress-line origin-top absolute left-[7px] top-3 bottom-8 w-[2px] bg-gradient-to-b from-accent via-lemon to-accent/40 pointer-events-none"
        aria-hidden="true"
      />

      {/* Timeline Nodes */}
      <div className="space-y-2">
        {items.map((item, index) => (
          <ExperienceNode key={item.id} item={item} index={index} />
        ))}
      </div>
    </div>
  );
}
