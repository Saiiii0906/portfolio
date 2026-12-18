'use client';

import React from 'react';
import { ProfileField } from '@/data/about';

interface ProfileReadoutProps {
  fields: ProfileField[];
  systemMeta: {
    kernelId: string;
    focusType: string;
    status: string;
  };
}

export function ProfileReadout({ fields, systemMeta }: ProfileReadoutProps) {
  return (
    <div className="about-readout-panel relative rounded-sm border border-white/[0.08] bg-[#0b0c0e] p-6 sm:p-8 shadow-xl">
      {/* Panel Technical Header */}
      <div className="flex items-center justify-between pb-5 mb-5 border-b border-white/[0.06] text-[10px] font-mono tracking-wider text-[#98a096]">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="text-[#f6f7f2]">{systemMeta.kernelId}</span>
        </div>
        <span className="text-[#5a6158] uppercase">{systemMeta.status}</span>
      </div>

      {/* Structured Readout Rows */}
      <div className="space-y-4">
        {fields.map((field) => (
          <div
            key={field.id}
            className="about-readout-row group p-3.5 sm:p-4 rounded-sm border border-white/[0.05] bg-white/[0.015] hover:border-accent/30 hover:bg-white/[0.025] transition-colors duration-300"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-4">
              {/* Field Label */}
              <span className="text-[10px] font-mono tracking-technical uppercase text-accent/90 shrink-0 sm:pt-0.5 sm:w-28">
                {field.label}
              </span>

              {/* Field Content */}
              <div className="flex-1 space-y-1">
                {Array.isArray(field.value) ? (
                  <div className="flex flex-wrap gap-1.5">
                    {field.value.map((item) => (
                      <span
                        key={item}
                        className="inline-block px-2 py-0.5 rounded-sm bg-white/[0.03] border border-white/[0.06] text-xs font-sans text-[#f6f7f2]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs sm:text-sm font-sans font-medium text-[#f6f7f2] leading-snug">
                    {field.value}
                  </p>
                )}

                {/* Subtext description if available */}
                {field.subtext && (
                  <p className="text-[11px] font-mono text-[#98a096]">
                    {field.subtext}
                  </p>
                )}

                {/* Badge if present */}
                {field.badge && (
                  <div className="pt-1">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm bg-accent/10 border border-accent/25 text-[10px] font-mono text-accent uppercase tracking-wider">
                      <span className="w-1 h-1 rounded-full bg-accent" />
                      <span>{field.badge}</span>
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
