'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/animations/gsap';
import { SectionMotionAccent } from '@/components/common/SectionMotionAccent';
import { eventsData, eventsSectionConfig, EventItem } from '@/data/events';
import { EventCard } from './EventCard';
import { EventModal } from './EventModal';

export function Events() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const animatedElements = [
        '.events-label-group',
        '.events-heading',
        '.events-subheading',
        '.event-card',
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
        '.events-label-group',
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
      )
        .fromTo(
          '.events-heading',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65 },
          '-=0.2'
        )
        .fromTo(
          '.events-subheading',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.35'
        )
        .fromTo(
          '.event-card',
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.1 },
          '-=0.25'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="events"
      ref={sectionRef}
      aria-label="Events, Hackathons and Community Initiatives"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-white/[0.06] relative overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto w-full space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="space-y-6 max-w-3xl">
          {/* Section Tag */}
          <div className="events-label-group flex items-center gap-3">
            <span className="font-mono text-xs text-accent tracking-technical uppercase">
              {eventsSectionConfig.sectionTag}
            </span>
            <span className="h-[1px] w-12 bg-white/[0.1]" />
            <SectionMotionAccent variant="waveform" className="hidden sm:block" />
          </div>

          {/* Heading */}
          <div className="events-heading space-y-2">
            <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-sans font-semibold tracking-tight text-[#f6f7f2] leading-[1.12]">
              {eventsSectionConfig.heading}
            </h2>
          </div>

          {/* Subheading */}
          <p className="events-subheading text-base sm:text-lg text-[#98a096] font-light leading-relaxed">
            {eventsSectionConfig.subheading}
          </p>
        </div>

        {/* Editorial Event Archive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Item 0: Toycathon (7-col) */}
          <div className="md:col-span-12 lg:col-span-7 flex">
            <EventCard
              event={eventsData[0]}
              onSelect={setSelectedEvent}
              className="w-full"
            />
          </div>

          {/* Item 1: Vadodara Startup Festival 6.0 (5-col) */}
          <div className="md:col-span-12 lg:col-span-5 flex">
            <EventCard
              event={eventsData[1]}
              onSelect={setSelectedEvent}
              className="w-full"
            />
          </div>

          {/* Item 2: AWS Bootcamp Foundations (5-col) */}
          <div className="md:col-span-12 lg:col-span-5 flex">
            <EventCard
              event={eventsData[2]}
              onSelect={setSelectedEvent}
              className="w-full"
            />
          </div>

          {/* Item 3: Healthcare Startup Expo (7-col) */}
          <div className="md:col-span-12 lg:col-span-7 flex">
            <EventCard
              event={eventsData[3]}
              onSelect={setSelectedEvent}
              className="w-full"
            />
          </div>

          {/* Item 4: AWS Cloud Verse 2.0 (6-col) */}
          <div className="md:col-span-12 lg:col-span-6 flex">
            <EventCard
              event={eventsData[4]}
              onSelect={setSelectedEvent}
              className="w-full"
            />
          </div>

          {/* Item 5: Intellify 3.0 (6-col) */}
          <div className="md:col-span-12 lg:col-span-6 flex">
            <EventCard
              event={eventsData[5]}
              onSelect={setSelectedEvent}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Detail Modal Dialog */}
      <EventModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </section>
  );
}

// Backwards-compatible export
export default Events;
