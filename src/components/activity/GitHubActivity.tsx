'use client';

import React from 'react';
import { GitHubActivityData } from '@/data/activity';
import { ActivityStat } from './ActivityStat';
import { ContributionGrid } from './ContributionGrid';
import { Github, ArrowUpRight, GitFork, Star, Code2 } from 'lucide-react';

interface GitHubActivityProps {
  data: GitHubActivityData;
}

export function GitHubActivity({ data }: GitHubActivityProps) {
  const isLive = data.status === 'LIVE';

  return (
    <div className="github-activity-panel group relative rounded-sm border border-white/[0.08] bg-[#0c0f17] p-6 sm:p-8 space-y-6 shadow-xl transition-all duration-300 hover:border-accent/40">
      {/* Panel Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.06]">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider text-accent uppercase">
            <Github className="w-3.5 h-3.5" />
            <span>GITHUB // CODE ACTIVITY</span>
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

        {/* Status Badge & Timestamp */}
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

          {data.lastUpdated && (
            <span className="text-[#5a6158] hidden md:inline">
              SYNC // {new Date(data.lastUpdated).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>

      {/* Primary Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <ActivityStat
          label="Total Contributions"
          value={data.totalContributionsLastYear}
          subtext="Past 365 days of activity"
          accent={true}
        />
        <ActivityStat
          label="Active Practice Days"
          value={data.activeDaysCount}
          subtext="Days with recorded pushes"
        />
        <ActivityStat
          label="Public Repositories"
          value={data.publicRepos}
          subtext="Open engineering sources"
        />
      </div>

      {/* Contribution Calendar Matrix */}
      <ContributionGrid
        contributions={data.contributions}
        totalCount={data.totalContributionsLastYear}
      />

      {/* Recent Active Repositories */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#98a096] uppercase tracking-wider pb-1">
          <span>RECENT WORKED REPOSITORIES</span>
          <span>SOURCE INTEGRATION</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {data.recentRepos.slice(0, 4).map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/repo p-3.5 rounded-sm border border-white/[0.05] bg-white/[0.015] hover:border-accent/40 hover:bg-white/[0.03] transition-all duration-200 flex flex-col justify-between space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-mono text-[#f6f7f2] group-hover/repo:text-accent transition-colors font-medium truncate">
                  {repo.name}
                </span>
                <ArrowUpRight className="w-3 h-3 text-[#5a6158] group-hover/repo:text-accent shrink-0 transition-transform group-hover/repo:translate-x-0.5" />
              </div>

              {repo.description && (
                <p className="text-[11px] font-sans text-[#98a096] line-clamp-2 leading-relaxed">
                  {repo.description}
                </p>
              )}

              <div className="flex items-center gap-3 text-[9px] font-mono text-[#5a6158] pt-1">
                {repo.language && (
                  <span className="flex items-center gap-1 text-[#98a096]">
                    <Code2 className="w-2.5 h-2.5 text-accent" />
                    <span>{repo.language}</span>
                  </span>
                )}
                <span>UPDATED // {new Date(repo.updatedAt).toLocaleDateString()}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
