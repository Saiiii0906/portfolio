'use client';

import React from 'react';
import { contactConfig } from '@/data/contact';
import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail, Code } from 'lucide-react';
import { useSmoothScroll } from '@/components/navigation/SmoothScrollProvider';

export function Footer() {
  const { lenis } = useSmoothScroll();

  const handleBackToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getSocialIcon = (icon: string) => {
    switch (icon) {
      case 'github':
        return <Github className="w-3.5 h-3.5" />;
      case 'linkedin':
        return <Linkedin className="w-3.5 h-3.5" />;
      case 'mail':
        return <Mail className="w-3.5 h-3.5" />;
      default:
        return <Code className="w-3.5 h-3.5" />;
    }
  };

  return (
    <footer className="py-10 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-[#050506]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-mono text-[#98a096]">
        {/* Brand Identity & Copyright */}
        <div className="flex items-center gap-2.5 text-center md:text-left">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="text-[#f6f7f2] font-medium">SriSaiKiran K Tambalkar</span>
          <span className="text-[#5a6158]">&bull;</span>
          <span className="text-[#5a6158]">&copy; {new Date().getFullYear()}</span>
        </div>

        {/* Verified Social & Contact Links */}
        <div className="flex flex-wrap items-center justify-center gap-5 text-[11px]">
          {contactConfig.links.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target={link.isExternal ? '_blank' : undefined}
              rel={link.isExternal ? 'noopener noreferrer' : undefined}
              aria-label={link.label}
              className="group inline-flex items-center gap-1.5 text-[#98a096] hover:text-accent transition-all duration-200 hover:-translate-y-0.5"
            >
              <span className="text-[#5a6158] group-hover:text-accent transition-colors">
                {getSocialIcon(link.icon)}
              </span>
              <span>{link.id === 'email' ? 'Email' : link.name}</span>
              <ArrowUpRight className="w-3 h-3 text-[#5a6158] group-hover:text-lemon transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ))}
        </div>

        {/* Back to Top Action */}
        <button
          type="button"
          onClick={handleBackToTop}
          aria-label="Scroll back to top"
          className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-white/[0.08] hover:border-accent/40 bg-white/[0.02] hover:bg-accent/[0.05] text-[11px] text-[#98a096] hover:text-[#f6f7f2] transition-all duration-200"
        >
          <span>TOP</span>
          <ArrowUp className="w-3.5 h-3.5 text-accent transition-transform duration-200 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}
