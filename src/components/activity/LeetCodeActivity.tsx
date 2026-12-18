'use client';

import React from 'react';
import { LeetCodeActivityData } from '@/data/activity';
import { ArrowUpRight, Award, Flame, Calendar, Code } from 'lucide-react';

interface LeetCodeActivityProps {
  data: LeetCodeActivityData;
}

export function LeetCodeActivity({ data }: LeetCodeActivityProps) {
  const isLive = data.status === 'LIVE';
  const total = data.totalSolved || 1;

  const easyPercent = Math.round((data.breakdown.easy / total) * 100);
  const mediumPercent = Math.round((data.breakdown.medium / total) * 100);
  const hardPercent = Math.round((data.breakdown.hard / total) * 100);

  return (
    <div className="leetcode-activity-panel group relative rounded-sm border border-white/[0.08] bg-[#0c0f17] p-6 sm:p-8 space-y-6 shadow-xl transition-all duration-300 hover:border-accent/40 flex flex-col justify-between">
      {/* Panel Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.06]">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider text-accent uppercase">
            <Code className="w-3.5 h-3.5" />
            <span>LEETCODE // PROBLEM SOLVING</span>
          </div>
          <a
            href={data.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-1.5 text-lg sm:text-xl font-sans font-medium text-[#f6f7f2] hover:text-white transition-colors"
          >
            <span>@{data.username}</span>
            <ArrowUpRight className="w-4 h-4 text-[#98a096] group-hover/link:text-accent group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all" />
          </a>
        </div>

        {/* Status Badge */}
        <div className="flex items-center gap-2 text-[10px] font-mono">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border uppercase ${
              isLive
                ? 'bg-accent/10 border-accent/25 text-accent'
                : 'bg-white/[0.03] border-white/[0.08] text-accent'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isLive ? 'bg-accent animate-pulse' : 'bg-accent'
              }`}
            />
            <span>{isLive ? '[ LIVE ]' : '[ UPDATED ]'}</span>
          </span>
        </div>
      </div>

      {/* Main Solved Counter Display */}
      <div className="p-6 rounded-sm bg-[#090c13] border border-white/[0.06] text-center space-y-2">
        <span className="text-[10px] font-mono tracking-widest text-[#98a096] uppercase block">
          TOTAL PROBLEMS SOLVED
        </span>
        <div className="text-4xl sm:text-5xl font-mono font-medium text-[#f6f7f2] tracking-tight">
          {data.totalSolved}
        </div>
        <p className="text-[11px] font-mono text-accent">
          ALGORITHMS &bull; DATA STRUCTURES
        </p>

        {/* Multi-Segment Proportional Progress Bar */}
        <div className="pt-3">
          <div className="h-1.5 w-full bg-white/[0.06] rounded-full overflow-hidden flex">
            <div
              style={{ width: `${easyPercent}%` }}
              className="h-full bg-accent"
              title={`Easy: ${data.breakdown.easy}`}
            />
            <div
              style={{ width: `${mediumPercent}%` }}
              className="h-full bg-amber-400"
              title={`Medium: ${data.breakdown.medium}`}
            />
            <div
              style={{ width: `${hardPercent}%` }}
              className="h-full bg-rose-500"
              title={`Hard: ${data.breakdown.hard}`}
            />
          </div>
        </div>
      </div>

      {/* Difficulty Breakdown Grid */}
      <div className="grid grid-cols-3 gap-2.5 text-center">
        {/* Easy */}
        <div className="p-3 rounded-sm bg-white/[0.015] border border-white/[0.05] hover:border-accent/40 transition-colors">
          <span className="text-[10px] font-mono text-accent uppercase block pb-1">
            EASY
          </span>
          <span className="text-xl font-mono font-medium text-[#f6f7f2]">
            {data.breakdown.easy}
          </span>
          <span className="text-[9px] font-mono text-[#5a6158] block pt-0.5">
            {easyPercent}% ratio
          </span>
        </div>

        {/* Medium */}
        <div className="p-3 rounded-sm bg-white/[0.015] border border-white/[0.05] hover:border-amber-400/40 transition-colors">
          <span className="text-[10px] font-mono text-amber-400 uppercase block pb-1">
            MEDIUM
          </span>
          <span className="text-xl font-mono font-medium text-[#f6f7f2]">
            {data.breakdown.medium}
          </span>
          <span className="text-[9px] font-mono text-[#5a6158] block pt-0.5">
            {mediumPercent}% ratio
          </span>
        </div>

        {/* Hard */}
        <div className="p-3 rounded-sm bg-white/[0.015] border border-white/[0.05] hover:border-rose-500/40 transition-colors">
          <span className="text-[10px] font-mono text-rose-400 uppercase block pb-1">
            HARD
          </span>
          <span className="text-xl font-mono font-medium text-[#f6f7f2]">
            {data.breakdown.hard}
          </span>
          <span className="text-[9px] font-mono text-[#5a6158] block pt-0.5">
            {hardPercent}% ratio
          </span>
        </div>
      </div>

      {/* Telemetry Strip: Ranking, Active Days, Streak */}
      <div className="space-y-2 pt-2 border-t border-white/[0.06] text-xs font-mono">
        <div className="flex items-center justify-between p-2.5 rounded-sm bg-white/[0.015] border border-white/[0.04]">
          <span className="flex items-center gap-2 text-[#98a096]">
            <Award className="w-3.5 h-3.5 text-accent" />
            <span>GLOBAL RANKING</span>
          </span>
          <span className="text-[#f6f7f2] font-medium">
            {data.ranking ? `#${data.ranking.toLocaleString()}` : 'TOP TIER'}
          </span>
        </div>

        <div className="flex items-center justify-between p-2.5 rounded-sm bg-white/[0.015] border border-white/[0.04]">
          <span className="flex items-center gap-2 text-[#98a096]">
            <Calendar className="w-3.5 h-3.5 text-accent" />
            <span>ACTIVE PRACTICE DAYS</span>
          </span>
          <span className="text-[#f6f7f2] font-medium">
            {data.totalActiveDays ? `${data.totalActiveDays} Days` : 'ACTIVE'}
          </span>
        </div>

        {data.streak !== null && (
          <div className="flex items-center justify-between p-2.5 rounded-sm bg-white/[0.015] border border-white/[0.04]">
            <span className="flex items-center gap-2 text-[#98a096]">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>CURRENT STREAK</span>
            </span>
            <span className="text-amber-400 font-medium">{data.streak} Days</span>
          </div>
        )}
      </div>
    </div>
  );
}
