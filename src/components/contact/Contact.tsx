'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/animations/gsap';
import { SectionMotionAccent } from '@/components/common/SectionMotionAccent';
import { contactConfig } from '@/data/contact';
import { ContactLink } from './ContactLink';
import { Mail, ArrowUpRight, Copy, Check, Terminal } from 'lucide-react';

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback: ignore if clipboard is blocked
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const animatedElements = [
        '.contact-label-group',
        '.contact-heading',
        '.contact-subheading',
        '.contact-categories-box',
        '.contact-primary-cta',
        '.contact-row',
      ];

      if (prefersReducedMotion) {
        gsap.set(animatedElements, { opacity: 1, y: 0 });
        return;
      }

      // Initial state
      gsap.set(animatedElements, { opacity: 0, y: 20 });

      // ScrollTrigger timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      tl.fromTo(
        '.contact-label-group',
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
      )
        .fromTo(
          '.contact-heading',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65 },
          '-=0.2'
        )
        .fromTo(
          '.contact-subheading',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.35'
        )
        .fromTo(
          '.contact-categories-box',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.25'
        )
        .fromTo(
          '.contact-primary-cta',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.25'
        )
        .fromTo(
          '.contact-row',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.08 },
          '-=0.2'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-label="Direct Contact and Engineering Collaboration"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-white/[0.06] relative overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto w-full space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="space-y-6 max-w-3xl">
          {/* Section Tag */}
          <div className="contact-label-group flex items-center gap-3">
            <span className="font-mono text-xs text-accent tracking-technical uppercase">
              {contactConfig.sectionTag}
            </span>
            <span className="h-[1px] w-12 bg-white/[0.1]" />
            <SectionMotionAccent variant="orbit" className="hidden sm:block" />
          </div>

          {/* Heading */}
          <div className="contact-heading space-y-2">
            <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-sans font-semibold tracking-tight text-[#f6f7f2] leading-[1.12]">
              {contactConfig.heading}
            </h2>
          </div>

          {/* Subheading */}
          <p className="contact-subheading text-base sm:text-lg text-[#98a096] font-light leading-relaxed">
            {contactConfig.subheading}
          </p>

          {contactConfig.availability.isAvailable && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-lemon/10 border border-lemon/25 text-[11px] font-mono text-lemon uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-lemon animate-pulse" />
              <span>{contactConfig.availability.status}</span>
            </div>
          )}
        </div>

        {/* Console Layout: Opportunities + Primary CTA + Contact Rows */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Focus Domains & Direct Action */}
          <div className="lg:col-span-5 space-y-5">
            {/* Opportunity Scope Box */}
            <div className="contact-categories-box p-6 rounded-sm bg-[#0b0c0e] border border-white/[0.08] space-y-4 shadow-xl">
              <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider text-accent uppercase">
                <Terminal className="w-3.5 h-3.5 text-accent" />
                <span>OPEN OPPORTUNITIES</span>
              </div>

              <p className="text-xs sm:text-sm text-[#98a096] leading-relaxed font-light">
                {contactConfig.availability.note}
              </p>

              <div className="space-y-2 pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {contactConfig.opportunityCategories.map((category) => (
                    <span
                      key={category}
                      className="px-2 py-1 text-[10px] font-mono rounded-sm bg-white/[0.025] border border-white/[0.06] text-[#98a096]"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Primary Action Buttons (Mailto + Copy Email) */}
            {contactConfig.email && (
              <div className="contact-primary-cta flex flex-col sm:flex-row gap-3">
                <a
                  href={`mailto:${contactConfig.email}`}
                  aria-label="Send direct email to SriSaiKiran"
                  className="group relative flex-1 inline-flex items-center justify-between px-5 py-3.5 rounded-sm bg-accent text-[#050506] font-mono text-xs uppercase tracking-wider font-semibold hover:bg-accent-hover transition-all shadow-[0_0_20px_rgba(163,230,53,0.25)] hover:shadow-[0_0_28px_rgba(253,224,71,0.4)] focus-visible:ring-2 focus-visible:ring-white outline-none"
                >
                  <span className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#050506]" />
                    <span>SEND AN EMAIL</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#050506]" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address to clipboard"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-sm bg-[#0b0c0e] border border-white/[0.1] hover:border-lemon/50 text-[#f6f7f2] hover:text-lemon font-mono text-xs uppercase tracking-wider transition-all focus-visible:ring-2 focus-visible:ring-lemon outline-none shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-accent" />
                      <span className="text-accent">COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY EMAIL</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Technical Connection Channel List */}
          <div className="lg:col-span-7 space-y-3">
            {contactConfig.links.map((link) => (
              <ContactLink key={link.id} link={link} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Backwards-compatible export
export default Contact;
