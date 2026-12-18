'use client';

import React from 'react';

interface ActivityStatProps {
  label: string;
  value: string | number;
  subtext?: string;
  badge?: string;
  accent?: boolean;
}

export function ActivityStat({
  label,
  value,
  subtext,
  badge,
  accent = false,
}: ActivityStatProps) {
  return (
    <div className="activity-stat group p-3.5 sm:p-4 rounded-sm border border-white/[0.06] bg-white/[0.015] hover:border-accent/40 hover:bg-white/[0.03] transition-all duration-300">
      <div className="flex items-center justify-between gap-1 text-[10px] font-mono tracking-wider text-[#98a096] uppercase pb-1.5 border-b border-white/[0.04]">
        <span>{label}</span>
        {badge && (
          <span className="px-1.5 py-0.2 rounded-sm bg-white/[0.03] text-accent text-[9px]">
            {badge}
          </span>
        )}
      </div>

      <div className="pt-2">
        <span
          className={`text-2xl sm:text-3xl font-mono font-medium tracking-tight ${
            accent ? 'text-accent' : 'text-[#f6f7f2]'
          }`}
        >
          {value}
        </span>
        {subtext && (
          <p className="mt-1 text-[11px] font-mono text-[#98a096] leading-tight">
            {subtext}
          </p>
        )}
      </div>
    </div>
  );
}
