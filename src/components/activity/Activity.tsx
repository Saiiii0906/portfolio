'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/animations/gsap';
import { SectionMotionAccent } from '@/components/common/SectionMotionAccent';
import { activityConfig, GitHubActivityData, LeetCodeActivityData } from '@/data/activity';
import { GitHubActivity } from './GitHubActivity';
import { LeetCodeActivity } from './LeetCodeActivity';
import { Activity as ActivityIcon, Radio } from 'lucide-react';

export function Activity() {
  const sectionRef = useRef<HTMLElement>(null);
  const [githubData, setGithubData] = useState<GitHubActivityData>(
    activityConfig.github.fallbackData
  );
  const [leetcodeData, setLeetCodeData] = useState<LeetCodeActivityData>(
    activityConfig.leetcode.fallbackData
  );

  // Client-side fetch for dynamic telemetry updates with fallback
  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    async function loadTelemetry() {
      try {
        const res = await fetch('/api/activity', {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) return;
        const json = await res.json();
        if (isMounted && json) {
          if (json.github) setGithubData(json.github);
          if (json.leetcode) setLeetCodeData(json.leetcode);
        }
      } catch (err) {
        // Fallback remains active seamlessly
      }
    }

    loadTelemetry();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  // GSAP Entrance Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const animatedElements = [
        '.activity-label-group',
        '.activity-heading',
        '.activity-subheading',
        '.activity-meta-strip',
        '.github-activity-panel',
        '.leetcode-activity-panel',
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
        '.activity-label-group',
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
      )
        .fromTo(
          '.activity-heading',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65 },
          '-=0.2'
        )
        .fromTo(
          '.activity-subheading',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.35'
        )
        .fromTo(
          '.activity-meta-strip',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.4 },
          '-=0.25'
        )
        .fromTo(
          '.github-activity-panel',
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.15'
        )
        .fromTo(
          '.leetcode-activity-panel',
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.45'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="activity"
      ref={sectionRef}
      aria-label="Engineering Activity and Public Practice Dashboard"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-white/[0.06] relative overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto w-full space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="space-y-6 max-w-3xl">
          {/* Section Tag */}
          <div className="activity-label-group flex items-center gap-3">
            <span className="font-mono text-xs text-accent tracking-technical uppercase">
              {activityConfig.sectionTag}
            </span>
            <span className="h-[1px] w-12 bg-white/[0.1]" />
            <SectionMotionAccent variant="waveform" className="hidden sm:block" />
          </div>

          {/* Heading */}
          <div className="activity-heading space-y-2">
            <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-sans font-semibold tracking-tight text-[#f6f7f2] leading-[1.12]">
              {activityConfig.heading}
            </h2>
          </div>

          {/* Subheading */}
          <p className="activity-subheading text-base sm:text-lg text-[#98a096] font-light leading-relaxed">
            {activityConfig.subheading}
          </p>

          {/* Technical Telemetry Strip */}
          <div className="activity-meta-strip flex flex-wrap items-center gap-4 pt-2 text-[11px] font-mono text-[#98a096]">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-white/[0.02] border border-white/[0.06]">
              <Radio className="w-3.5 h-3.5 text-accent animate-pulse" />
              <span>{activityConfig.systemMeta.trackerId}</span>
            </div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-white/[0.02] border border-white/[0.06]">
              <ActivityIcon className="w-3.5 h-3.5 text-accent" />
              <span className="text-[#f6f7f2]">
                STATUS: {githubData.status === 'LIVE' ? 'LIVE SYNC' : 'CACHED BASELINE'}
              </span>
            </div>
            <span className="text-[#5a6158] hidden sm:inline">
              PROTOCOL // {activityConfig.systemMeta.protocol}
            </span>
          </div>
        </div>

        {/* Activity Panels Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Primary Column: GitHub Activity & Repos */}
          <div className="lg:col-span-7">
            <GitHubActivity data={githubData} />
          </div>

          {/* Secondary Column: LeetCode Problem Solving */}
          <div className="lg:col-span-5">
            <LeetCodeActivity data={leetcodeData} />
          </div>
        </div>
      </div>
    </section>
  );
}

// Backwards-compatible export
export default Activity;
