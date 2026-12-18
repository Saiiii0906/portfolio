'use client';

import React, { useState } from 'react';
import { GitHubContributionDay } from '@/data/activity';

interface ContributionGridProps {
  contributions: GitHubContributionDay[];
  totalCount: number;
}

export function ContributionGrid({ contributions, totalCount }: ContributionGridProps) {
  const [hoveredDay, setHoveredDay] = useState<GitHubContributionDay | null>(null);

  // Group contributions into 7-day columns (weeks)
  // If no calendar days fetched yet, display a slice of the last 20 weeks
  const displayContributions = contributions.length > 0 ? contributions : [];
  
  // Take the last ~140 days (20 weeks) to fit comfortably on desktop and tablet
  const recentDays = displayContributions.length > 140 
    ? displayContributions.slice(displayContributions.length - 140) 
    : displayContributions;

  // Split into weeks of 7
  const weeks: GitHubContributionDay[][] = [];
  for (let i = 0; i < recentDays.length; i += 7) {
    weeks.push(recentDays.slice(i, i + 7));
  }

  const getCellColor = (day: GitHubContributionDay) => {
    if (day.count <= 0) {
      return 'bg-white/[0.03] border-white/[0.06] hover:border-white/25';
    }
    if (day.count <= 2 || day.level === 1) {
      return 'bg-[#1e3510] border-[#365314] hover:border-lime-500';
    }
    if (day.count <= 5 || day.level === 2) {
      return 'bg-[#3f6212] border-[#65a30d] hover:border-lime-400';
    }
    if (day.count <= 9 || day.level === 3) {
      return 'bg-lime-500 border-lime-400 hover:border-lime-200';
    }
    return 'bg-[#fde047] border-[#fef08a] shadow-[0_0_8px_rgba(253,224,71,0.55)] hover:border-white';
  };

  return (
    <div className="contribution-grid-container space-y-3 p-4 sm:p-5 rounded-sm border border-white/[0.06] bg-[#0b0c0e]">
      {/* Header and Hover Tooltip */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
        <span className="text-[#98a096] uppercase tracking-wider">
          CONTRIBUTION MATRIX &bull; LAST 20 WEEKS
        </span>
        <div className="h-4 flex items-center">
          {hoveredDay ? (
            <span className="text-accent animate-fade-in">
              {hoveredDay.count} {hoveredDay.count === 1 ? 'contribution' : 'contributions'} on {hoveredDay.date}
            </span>
          ) : (
            <span className="text-[#5a6158]">Hover square for details</span>
          )}
        </div>
      </div>

      {/* Matrix Cells */}
      <div className="overflow-x-auto pb-2 -mx-1 px-1">
        <div className="flex gap-1.5 min-w-[340px]">
          {weeks.map((week, wIdx) => (
            <div key={wIdx} className="flex flex-col gap-1.5 shrink-0">
              {week.map((day, dIdx) => (
                <div
                  key={`${day.date}-${dIdx}`}
                  onMouseEnter={() => setHoveredDay(day)}
                  onMouseLeave={() => setHoveredDay(null)}
                  className={`w-3 h-3 rounded-[2px] border transition-all duration-150 cursor-pointer ${getCellColor(
                    day
                  )}`}
                  aria-label={`${day.count} contributions on ${day.date}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Grid Footer: Scale Legend */}
      <div className="flex items-center justify-between pt-2 border-t border-white/[0.04] text-[9px] font-mono text-[#5a6158]">
        <span>YEARLY TOTAL // {totalCount} RECORDED COMMITS &amp; PUSHES</span>
        <div className="flex items-center gap-1.5">
          <span>Less</span>
          <span className="w-2.5 h-2.5 rounded-[1px] bg-white/[0.03] border border-white/[0.06]" title="0 contributions" />
          <span className="w-2.5 h-2.5 rounded-[1px] bg-[#1e3510] border border-[#365314]" title="1-2 contributions" />
          <span className="w-2.5 h-2.5 rounded-[1px] bg-[#3f6212] border border-[#65a30d]" title="3-5 contributions" />
          <span className="w-2.5 h-2.5 rounded-[1px] bg-lime-500 border border-lime-400" title="6-9 contributions" />
          <span className="w-2.5 h-2.5 rounded-[1px] bg-[#fde047] border border-[#fef08a] shadow-[0_0_6px_rgba(253,224,71,0.5)]" title="10+ contributions" />
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
