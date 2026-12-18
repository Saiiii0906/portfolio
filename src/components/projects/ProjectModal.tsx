'use client';

import React, { useEffect } from 'react';
import { Project } from '@/data/projects';
import { X, ExternalLink, Github, Terminal, CheckCircle2 } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-sm border border-white/[0.12] bg-[#0c0f17] p-6 sm:p-8 text-[#f6f7f2] shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/[0.08]">
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-mono text-[10px] text-accent tracking-wider uppercase">
              <span>PROJECT // 0{project.number}</span>
              <span className="text-[#5a6158]">&bull;</span>
              <span>{project.category}</span>
            </div>
            <h3
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-sans font-medium tracking-tight text-[#f6f7f2]"
            >
              {project.name}
            </h3>
            <p className="text-xs font-mono text-[#98a096]">{project.tagline}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-1.5 rounded-sm border border-white/[0.08] text-[#98a096] hover:text-[#f6f7f2] hover:border-white/[0.2] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Overview */}
        <div className="space-y-2">
          <h4 className="font-mono text-xs text-accent tracking-technical uppercase flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5" />
            <span>SYSTEM OVERVIEW</span>
          </h4>
          <p className="text-sm font-sans text-[#98a096] leading-relaxed">
            {project.detailedDescription.overview}
          </p>
        </div>

        {/* Architecture */}
        <div className="space-y-2">
          <h4 className="font-mono text-xs text-accent tracking-technical uppercase">
            ARCHITECTURAL COMPONENTS
          </h4>
          <ul className="space-y-2 text-xs font-sans text-[#98a096]">
            {project.detailedDescription.architecture.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-accent mt-0.5">&bull;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* SriSaiKiran's Contributions */}
        <div className="space-y-2 p-4 rounded-sm border border-white/[0.06] bg-white/[0.015]">
          <h4 className="font-mono text-[11px] text-accent tracking-technical uppercase flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>ENGINEERING CONTRIBUTIONS</span>
          </h4>
          <ul className="space-y-1.5 text-xs font-sans text-[#f6f7f2]">
            {project.detailedDescription.contributions.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-accent">&rarr;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies */}
        <div className="space-y-2">
          <h4 className="font-mono text-xs text-accent tracking-technical uppercase">
            TECHNOLOGIES EMPLOYED
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-sm bg-white/[0.03] border border-white/[0.08] text-[11px] font-mono text-[#98a096]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Links */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.08]">
          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/[0.2] text-xs font-mono text-[#f6f7f2] transition-colors"
            >
              <Github className="w-4 h-4 text-accent" />
              <span>View Repository ↗</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-accent hover:bg-accent-hover text-xs font-mono font-semibold text-black transition-colors shadow-[0_0_15px_rgba(163,230,53,0.3)]"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Launch Application ↗</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-xs font-mono text-[#98a096] hover:text-[#f6f7f2] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
