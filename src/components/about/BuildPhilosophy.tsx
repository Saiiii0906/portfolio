'use client';

import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { PhilosophyStep } from '@/data/about';

interface BuildPhilosophyProps {
  steps: PhilosophyStep[];
}

export function BuildPhilosophy({ steps }: BuildPhilosophyProps) {
  return (
    <div className="about-philosophy-section space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-accent tracking-technical uppercase">
            BUILD PHILOSOPHY
          </span>
          <span className="h-[1px] w-8 bg-white/[0.1]" />
        </div>
        <span className="text-[11px] font-mono text-[#98a096] tracking-wider uppercase">
          ITERATIVE DEVELOPMENT LIFECYCLE
        </span>
      </div>

      {/* Visual Sequence Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {steps.map((step, idx) => {
          const isLast = idx === steps.length - 1;
          return (
            <div
              key={step.step}
              className="about-philosophy-step group relative flex flex-col justify-between p-4 rounded-sm border border-white/[0.06] bg-[#0c0c10] hover:border-accent/40 hover:bg-white/[0.02] transition-all duration-300"
            >
              {/* Top Row: Step Index & Transition Arrow */}
              <div className="flex items-center justify-between mb-3 text-xs font-mono text-[#5a6158]">
                <span className="group-hover:text-accent transition-colors duration-300">
                  {step.step}
                </span>
                {!isLast && (
                  <span className="hidden lg:inline-block text-[#5a6158] group-hover:text-accent group-hover:translate-x-0.5 transition-all duration-300">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>

              {/* Step Title */}
              <div className="space-y-1.5">
                <h3 className="text-sm font-mono font-medium tracking-wider text-[#f6f7f2] group-hover:text-white transition-colors">
                  {step.name}
                </h3>
                <p className="text-[11px] font-sans text-[#98a096] leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Bottom Subtle Indicator Bar */}
              <div className="mt-4 pt-2 border-t border-white/[0.04]">
                <div className="h-[2px] w-full bg-white/[0.06] overflow-hidden rounded-full">
                  <div className="h-full w-0 group-hover:w-full bg-accent transition-all duration-500 ease-out" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
