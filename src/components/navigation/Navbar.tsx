'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useSmoothScroll } from '@/components/navigation/SmoothScrollProvider';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Work', href: '#work' },
  { label: 'Journey', href: '#experience' },
  { label: 'Activity', href: '#activity' },
  { label: 'Events', href: '#events' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lenis } = useSmoothScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const id = NAV_LINKS[i].href.replace('#', '');
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);

    if (element) {
      if (lenis) {
        lenis.scrollTo(element, { offset: -80, duration: 1.1 });
      } else {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      setActiveSection(targetId);
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#050506]/85 backdrop-blur-md border-b border-white/[0.06] py-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Identity */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex items-center text-xl sm:text-[1.35rem] font-semibold tracking-tight text-[#f6f7f2] hover:text-white transition-colors shrink-0 whitespace-nowrap"
          >
            <span>SriSaiKiran</span>
            <span className="text-accent ml-0.5 inline-block transition-transform duration-300 group-hover:scale-125 group-hover:text-lemon">
              .
            </span>
          </a>

          {/* Desktop Center Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`group text-[13px] xl:text-sm font-sans tracking-wide whitespace-nowrap transition-colors relative py-1 ${
                    isActive
                      ? 'text-[#f6f7f2] font-medium'
                      : 'text-[#98a096] hover:text-[#f6f7f2]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-accent to-lemon origin-left transition-transform duration-300 ${
                      isActive
                        ? 'scale-x-100 shadow-[0_0_8px_rgba(163,230,53,0.65)]'
                        : 'scale-x-0 group-hover:scale-x-100 opacity-70'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop Right CTA: Resume link */}
          <div className="hidden lg:flex items-center shrink-0">
            <a
              href="/SriSaiKiran_Tambalkar_AIML_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-[13px] xl:text-sm font-mono font-medium text-[#f6f7f2] hover:text-accent px-3.5 py-1.5 rounded-sm border border-white/[0.1] hover:border-accent/45 bg-white/[0.02] hover:bg-accent/[0.06] transition-all duration-200 whitespace-nowrap"
              aria-label="Open Resume PDF in a new tab"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile & Tablet Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-[#98a096] hover:text-[#f6f7f2] p-1.5 rounded-sm border border-white/[0.08] bg-white/[0.02] focus:outline-none focus-visible:ring-1 focus-visible:ring-accent transition-colors"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile & Tablet Drawer Overlay */}
      <div
        className={`fixed inset-0 z-30 bg-[#050506]/95 backdrop-blur-xl lg:hidden flex flex-col justify-between p-6 sm:p-8 pt-24 transition-all duration-300 ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-2'
        }`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!mobileMenuOpen}
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1.5 overflow-y-auto">
          {NAV_LINKS.map((link, idx) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`flex items-center justify-between text-lg sm:text-xl font-sans transition-colors py-2.5 px-2 rounded-sm border-b border-white/[0.05] ${
                  isActive
                    ? 'text-accent font-medium bg-accent/[0.04]'
                    : 'text-[#f6f7f2] hover:text-accent'
                }`}
              >
                <span>{link.label}</span>
                <span className="font-mono text-xs text-[#5a6158]">0{idx + 1}</span>
              </a>
            );
          })}
        </nav>

        <div className="pt-5 border-t border-white/[0.08]">
          <a
            href="/SriSaiKiran_Tambalkar_AIML_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between w-full py-3 px-4 rounded-sm border border-accent/35 hover:border-accent text-sm font-mono font-medium text-[#f6f7f2] bg-accent/[0.06] transition-colors"
          >
            <span>RESUME</span>
            <ArrowUpRight className="w-4 h-4 text-accent" />
          </a>
        </div>
      </div>
    </>
  );
}
