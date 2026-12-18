'use client';

import React from 'react';
import { ContactLinkConfig } from '@/data/contact';
import { ArrowUpRight, Mail, Github, Linkedin, Code } from 'lucide-react';

interface ContactLinkProps {
  link: ContactLinkConfig;
  className?: string;
}

export function ContactLink({ link, className = '' }: ContactLinkProps) {
  const getIcon = () => {
    switch (link.icon) {
      case 'mail':
        return <Mail className="w-4 h-4 text-accent" />;
      case 'github':
        return <Github className="w-4 h-4 text-accent" />;
      case 'linkedin':
        return <Linkedin className="w-4 h-4 text-accent" />;
      case 'leetcode':
        return <Code className="w-4 h-4 text-accent" />;
      default:
        return <ArrowUpRight className="w-4 h-4 text-accent" />;
    }
  };

  return (
    <a
      href={link.url}
      target={link.isExternal ? '_blank' : undefined}
      rel={link.isExternal ? 'noopener noreferrer' : undefined}
      aria-label={link.label}
      className={`contact-row group block rounded-sm border border-white/[0.08] bg-[#0b0c0e] p-5 sm:p-6 transition-all duration-300 hover:border-accent/45 hover:-translate-y-0.5 hover:shadow-[0_0_18px_rgba(163,230,53,0.1)] focus-visible:ring-1 focus-visible:ring-accent outline-none shadow-lg ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Left: Category & Identity */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider text-accent uppercase">
            {getIcon()}
            <span>{link.category}</span>
          </div>
          <div className="text-base sm:text-lg font-sans font-medium text-[#f6f7f2] group-hover:text-white transition-colors">
            {link.name}
          </div>
          <div className="text-xs sm:text-sm font-mono text-[#98a096] group-hover:text-[#a1a1aa] transition-colors break-all">
            {link.handle}
          </div>
        </div>

        {/* Right: Technical Link Trigger */}
        <div className="flex items-center gap-1.5 text-xs font-mono text-accent/80 group-hover:text-accent font-medium transition-colors shrink-0 pt-2 sm:pt-0">
          <span className="hidden sm:inline">CONNECT</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </a>
  );
}
