'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { gsap, ScrollTrigger } from '@/animations/gsap';
import {
  SkillCategoryId,
  SkillItem,
  skillFilterTabs,
  skillsList,
  stackHeader,
} from '@/data/skills';
import { SkillIcon } from './SkillIcon';

export function Stack() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('all');
  const [currentPage, setCurrentPage] = useState(0);
  const [perPage, setPerPage] = useState(10);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // Responsive items per slide: 4 (mobile), 6 (tablet), 10 (desktop)
  useEffect(() => {
    const updatePerPage = () => {
      if (window.innerWidth < 640) setPerPage(4);
      else if (window.innerWidth < 1024) setPerPage(6);
      else setPerPage(10);
    };
    updatePerPage();
    window.addEventListener('resize', updatePerPage);
    return () => window.removeEventListener('resize', updatePerPage);
  }, []);

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') return skillsList;
    return skillsList.filter((skill) => skill.category === activeCategory);
  }, [activeCategory]);

  const pages = useMemo(() => {
    const chunks: SkillItem[][] = [];
    for (let i = 0; i < filteredSkills.length; i += perPage) {
      chunks.push(filteredSkills.slice(i, i + perPage));
    }
    return chunks;
  }, [filteredSkills, perPage]);

  const totalPages = Math.max(1, pages.length);
  const safePage = Math.min(currentPage, totalPages - 1);

  useEffect(() => {
    if (currentPage !== safePage) {
      setCurrentPage(safePage);
    }
  }, [currentPage, safePage]);

  // Initial scroll reveal for section header
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.stack-reveal',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Auto-scroll right-to-left every 3 seconds when multiple pages exist and not hovered
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || totalPages <= 1 || isPaused) return;

    const timer = setInterval(() => {
      setCurrentPage((prev) => (prev < totalPages - 1 ? prev + 1 : 0));
    }, 3000);

    return () => clearInterval(timer);
  }, [totalPages, isPaused, activeCategory]);

  // Subtle card stagger on filter tab change
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-carousel-card',
        { opacity: 0, y: 10, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.35,
          stagger: 0.025,
          ease: 'power2.out',
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory]);

  const handleCategoryChange = (id: SkillCategoryId) => {
    setActiveCategory(id);
    setCurrentPage(0);
  };

  const handlePrev = () => {
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : totalPages - 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev < totalPages - 1 ? prev + 1 : 0));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45 && totalPages > 1) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="stack"
      ref={sectionRef}
      aria-label="Skills and Toolset Section"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-white/[0.06] relative overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto w-full space-y-10 sm:space-y-12">
        {/* Centered Header (Reference Layout) */}
        <div className="stack-reveal flex flex-col items-center text-center space-y-3">
          <span className="font-mono text-xs text-accent tracking-technical uppercase">
            {stackHeader.sectionTag}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-sans font-bold tracking-tight uppercase bg-gradient-to-r from-accent via-lemon to-accent bg-clip-text text-transparent">
            {stackHeader.heading}
          </h2>
          <div className="h-[3px] w-14 rounded-full bg-gradient-to-r from-accent to-lemon shadow-[0_0_12px_rgba(163,230,53,0.5)]" />
          <p className="text-sm sm:text-base text-[#98a096] max-w-xl pt-1">
            {stackHeader.subheading}
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          className="stack-reveal flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
          role="tablist"
          aria-label="Filter skills by category"
        >
          {skillFilterTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-sans transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${isActive
                  ? 'bg-gradient-to-r from-accent to-lemon text-black font-semibold shadow-[0_0_20px_rgba(163,230,53,0.35)]'
                  : 'bg-[#0b0c0e] border border-white/[0.1] text-[#98a096] hover:text-[#f6f7f2] hover:border-accent/40'
                  }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Swipeable Auto-Scrolling Carousel Container */}
        <div
          className="stack-reveal relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div
            ref={gridRef}
            onTouchStart={(e) => {
              setIsPaused(true);
              handleTouchStart(e);
            }}
            onTouchEnd={(e) => {
              handleTouchEnd(e);
              setIsPaused(false);
            }}
            className="overflow-hidden"
          >
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${safePage * 100}%)` }}
            >
              {pages.map((pageSkills, pageIdx) => (
                <div
                  key={`${activeCategory}-page-${pageIdx}`}
                  className="w-full shrink-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 p-1"
                >
                  {pageSkills.map((skill) => (
                    <div
                      key={skill.id}
                      className="skill-carousel-card group relative flex flex-col items-center justify-center gap-3.5 min-h-[120px] sm:min-h-[136px] p-4 rounded-md bg-[#0b0c0e] border border-white/[0.08] transition-all duration-300 hover:-translate-y-1 hover:border-accent/70 hover:bg-[#11150d] hover:shadow-[0_0_24px_rgba(163,230,53,0.2)]"
                    >
                      <div className="transition-transform duration-300 group-hover:scale-110">
                        <SkillIcon iconKey={skill.iconKey} className="w-7 h-7 sm:w-8 sm:h-8" />
                      </div>
                      <span className="text-xs sm:text-[13px] font-sans font-medium text-[#f6f7f2] text-center leading-snug">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Controls: Arrows + Dots */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 pt-6">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous skills slide"
                className="flex items-center justify-center w-9 h-9 rounded-full border border-white/[0.1] bg-[#0b0c0e] text-[#98a096] hover:text-black hover:bg-accent hover:border-accent transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Carousel pages">
                {pages.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    aria-selected={safePage === idx}
                    onClick={() => setCurrentPage(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${safePage === idx
                      ? 'w-7 bg-gradient-to-r from-accent to-lemon'
                      : 'w-2 bg-white/[0.18] hover:bg-white/[0.35]'
                      }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next skills slide"
                className="flex items-center justify-center w-9 h-9 rounded-full border border-white/[0.1] bg-[#0b0c0e] text-[#98a096] hover:text-black hover:bg-lemon hover:border-lemon transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lemon"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
