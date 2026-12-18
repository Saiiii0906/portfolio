'use client';

import React, { useState } from 'react';
import { Project } from '@/data/projects';
import { ProjectVisual } from './ProjectVisual';
import { Github, ExternalLink, ArrowUpRight, Layers } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

const INITIAL_TECH_COUNT = 3;

export function ProjectCard({ project }: ProjectCardProps) {
  const [skillsExpanded, setSkillsExpanded] = useState(false);

  const hasExtraSkills = project.technologies.length > INITIAL_TECH_COUNT;
  const visibleTechnologies = skillsExpanded
    ? project.technologies
    : project.technologies.slice(0, INITIAL_TECH_COUNT);
  const extraCount = project.technologies.length - INITIAL_TECH_COUNT;

  return (
    <article className="project-card group relative flex flex-col w-[290px] sm:w-[330px] lg:w-[350px] shrink-0 rounded-sm border border-white/[0.08] bg-[#0b0c0e] hover:border-accent/50 transition-all duration-300 overflow-hidden shadow-xl">
      {/* Corner Technical Indicator Accents */}
      <div
        className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-white/[0.15] group-hover:border-accent/60 pointer-events-none transition-colors duration-300 z-10"
        aria-hidden="true"
      />
      <div
        className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-white/[0.15] group-hover:border-lemon/60 pointer-events-none transition-colors duration-300 z-10"
        aria-hidden="true"
      />

      {/* TOP REGION: COMPACT PROJECT IMAGE / VISUAL */}
      <div className="w-full shrink-0">
        <ProjectVisual project={project} />
      </div>

      {/* BOTTOM REGION: COMPACT PROJECT INFORMATION */}
      <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between space-y-3.5">
        <div className="space-y-3">
          {/* Header Strip: Number & Category */}
          <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-[#98a096] tracking-wider uppercase">
            <span className="text-accent font-medium">
              {'// '} {project.number}
            </span>
            <span className="px-2 py-0.5 rounded-sm bg-white/[0.03] border border-white/[0.06] text-[#98a096] truncate max-w-[190px]">
              {project.category}
            </span>
          </div>

          {/* Project Name & Tagline */}
          <div className="space-y-0.5">
            <h3 className="text-base sm:text-lg font-sans font-semibold tracking-tight text-[#f6f7f2] group-hover:text-white transition-colors line-clamp-1">
              {project.name}
            </h3>
            <p className="text-[11px] font-mono text-[#98a096] line-clamp-1">
              {project.tagline}
            </p>
          </div>

          {/* Short Project Description */}
          <p className="text-xs font-sans text-[#98a096] leading-relaxed line-clamp-2">
            {project.shortDescription}
          </p>

          {/* Compact Role Block */}
          <div className="p-2.5 rounded-sm bg-white/[0.02] border border-white/[0.05] space-y-0.5">
            <span className="text-[9px] font-mono uppercase tracking-technical text-accent/90 block">
              MY ROLE
            </span>
            <p className="text-[11px] font-mono text-[#f6f7f2] leading-snug line-clamp-2">
              {project.role.join(' • ')}
            </p>
          </div>

          {/* Concepts / Skills Used with interactive +X more toggle */}
          <div className="flex flex-wrap items-center gap-1.5">
            {visibleTechnologies.map((tech) => (
              <span
                key={tech}
                className="px-1.5 py-0.5 rounded-sm bg-white/[0.025] border border-white/[0.06] text-[10px] font-mono text-[#98a096] uppercase"
              >
                {tech}
              </span>
            ))}
            {hasExtraSkills && (
              <button
                type="button"
                onClick={() => setSkillsExpanded((prev) => !prev)}
                aria-expanded={skillsExpanded}
                className="px-1.5 py-0.5 rounded-sm bg-accent/10 border border-accent/25 text-[10px] font-mono text-accent hover:bg-accent/20 hover:border-accent/50 transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
              >
                {skillsExpanded ? 'Show less' : `+${extraCount} more`}
              </button>
            )}
          </div>
        </div>

        {/* Bottom Actions Row */}
        <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2 text-[11px] font-mono">
          <div className="flex items-center gap-3">
            {/* GitHub Link */}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1 text-[#98a096] hover:text-[#f6f7f2] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
              aria-label={`View ${project.name} source code on GitHub`}
            >
              <Github className="w-3.5 h-3.5 text-accent" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 text-[#5a6158] group-hover/link:text-[#f6f7f2] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all" />
            </a>

            {/* Live Demo Link (if available) */}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1 text-[#98a096] hover:text-[#f6f7f2] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                aria-label={`Open ${project.name} live application`}
              >
                <ExternalLink className="w-3.5 h-3.5 text-lemon" />
                <span>Live</span>
                <ArrowUpRight className="w-3 h-3 text-[#5a6158] group-hover/link:text-[#f6f7f2] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all" />
              </a>
            )}
          </div>

          {/* Conditional Architecture Link (only shown if ARCHITECTURE.md exists in repo) */}
          {project.architectureUrl && (
            <a
              href={project.architectureUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/arch inline-flex items-center gap-1 text-[11px] font-mono text-accent hover:text-lemon transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
              aria-label={`View ${project.name} Architecture documentation on GitHub`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Arch</span>
              <ArrowUpRight className="w-3 h-3 transition-transform group-hover/arch:translate-x-0.5 group-hover/arch:-translate-y-0.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
