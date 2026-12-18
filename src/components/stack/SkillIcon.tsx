'use client';

import React from 'react';
import {
  BarChart3,
  Box,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Filter,
  Flame,
  GitBranch,
  Github,
  Globe,
  HardDrive,
  Layers,
  ScanText,
  Sparkles,
  Terminal,
  TestTube2,
  Workflow,
  Zap,
} from 'lucide-react';

interface SkillIconProps {
  iconKey: string;
  className?: string;
}

export function SkillIcon({ iconKey, className = 'w-7 h-7' }: SkillIconProps) {
  switch (iconKey) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2C9.5 2 8 3.1 8 4.8V7h4v1H6.5C4.6 8 3 9.4 3 12s1.6 4 3.5 4H8v-2.2C8 12.1 9.5 11 11.5 11h4c1.4 0 2.5-1.1 2.5-2.5V4.8C18 3.1 16 2 12 2Zm-1.5 1.8a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z"
            fill="#fde047"
          />
          <path
            d="M12 22c2.5 0 4-1.1 4-2.8V17h-4v-1h5.5c1.9 0 3.5-1.4 3.5-4s-1.6-4-3.5-4H16v2.2c0 1.7-1.5 2.8-3.5 2.8h-4C7.1 13 6 14.1 6 15.5v3.7C6 20.9 8 22 12 22Zm1.5-1.8a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z"
            fill="#a3e635"
          />
        </svg>
      );
    case 'javascript':
      return (
        <div className="w-8 h-8 rounded-[4px] bg-lemon/15 border border-lemon/40 flex items-center justify-center font-mono text-xs font-bold text-lemon">
          JS
        </div>
      );
    case 'java':
      return (
        <div className="w-8 h-8 rounded-[4px] bg-accent/15 border border-accent/40 flex items-center justify-center font-mono text-[11px] font-bold text-accent">
          JV
        </div>
      );
    case 'cpp':
      return (
        <div className="w-8 h-8 rounded-[4px] bg-accent/15 border border-accent/40 flex items-center justify-center font-mono text-xs font-bold text-accent">
          C++
        </div>
      );
    case 'html':
      return (
        <div className="w-8 h-8 rounded-[4px] bg-lemon/15 border border-lemon/40 flex items-center justify-center font-mono text-[10px] font-bold text-lemon">
          HTML
        </div>
      );
    case 'css':
      return (
        <div className="w-8 h-8 rounded-[4px] bg-accent/15 border border-accent/40 flex items-center justify-center font-mono text-[11px] font-bold text-accent">
          CSS
        </div>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#a3e635" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#a3e635" strokeWidth="1.3" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            stroke="#fde047"
            strokeWidth="1.3"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            stroke="#a3e635"
            strokeWidth="1.3"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case 'brain':
      return <BrainCircuit className={`${className} text-accent`} />;
    case 'tensorflow':
      return <Cpu className={`${className} text-lemon`} />;
    case 'sparkles':
      return <Sparkles className={`${className} text-accent`} />;
    case 'keras':
      return <Layers className={`${className} text-lemon`} />;
    case 'sklearn':
      return <Zap className={`${className} text-accent`} />;
    case 'pandas':
      return <Layers className={`${className} text-lemon`} />;
    case 'numpy':
      return <Box className={`${className} text-accent`} />;
    case 'chart':
      return <BarChart3 className={`${className} text-lemon`} />;
    case 'filter':
      return <Filter className={`${className} text-accent`} />;
    case 'analytics':
      return <BarChart3 className={`${className} text-accent`} />;
    case 'spark':
      return <Flame className={`${className} text-lemon`} />;
    case 'fastapi':
      return <Zap className={`${className} text-accent`} />;
    case 'api':
      return <Globe className={`${className} text-lemon`} />;
    case 'aws':
      return <Cloud className={`${className} text-lemon`} />;
    case 's3':
      return <HardDrive className={`${className} text-accent`} />;
    case 'database':
      return <Database className={`${className} text-lemon`} />;
    case 'scan':
      return <ScanText className={`${className} text-accent`} />;
    case 'git':
      return <GitBranch className={`${className} text-lemon`} />;
    case 'github':
      return <Github className={`${className} text-[#f6f7f2]`} />;
    case 'code':
      return <Code2 className={`${className} text-accent`} />;
    case 'workflow':
      return <Workflow className={`${className} text-lemon`} />;
    case 'docker':
      return <Box className={`${className} text-accent`} />;
    case 'test':
      return <TestTube2 className={`${className} text-lemon`} />;
    default:
      return <Terminal className={`${className} text-accent`} />;
  }
}
