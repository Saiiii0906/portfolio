'use client';

import React from 'react';
import { EventItem } from '@/data/events';
import { EventMedia } from './EventMedia';
import { ArrowUpRight, Calendar, Users, Building2 } from 'lucide-react';

interface EventCardProps {
  event: EventItem;
  onSelect: (event: EventItem) => void;
  className?: string;
}

export function EventCard({ event, onSelect, className = '' }: EventCardProps) {
  return (
    <article
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-label={`View details for ${event.name}`}
      onClick={() => onSelect(event)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(event);
        }
      }}
      className={`event-card group relative rounded-sm border border-white/[0.08] bg-[#0b0c0e] p-5 sm:p-6 transition-all duration-300 hover:border-accent/45 hover:-translate-y-0.5 flex flex-col justify-between cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-accent shadow-xl ${className}`}
    >
      <div className="space-y-5">
        {/* TOP: Fixed Media Viewport */}
        <EventMedia
          images={event.images}
          title={event.name}
          category={event.category}
          aspectRatio="aspect-[16/10]"
          showPhotoCount={true}
        />

        {/* BOTTOM: Metadata & Content */}
        <div className="space-y-4">
          {/* Metadata Bar: Year & Category */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
            <span className="text-accent font-medium tracking-wider">
              {event.year} {'//'} {event.category}
            </span>
            <div className="flex items-center gap-1.5 text-[#71717a]">
              <Calendar className="w-3 h-3 text-[#5a6158]" />
              <span>{event.year}</span>
            </div>
          </div>

          {/* Event Title */}
          <h3 className="text-xl sm:text-2xl font-sans font-medium text-[#f6f7f2] group-hover:text-white transition-colors leading-snug">
            {event.name}
          </h3>

          {/* Role & Affiliation Badge Strip */}
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center gap-2 text-xs font-mono text-white/90">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="font-semibold text-accent/90">{event.role}</span>
            </div>

            {event.organization && (
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#98a096]">
                <Building2 className="w-3 h-3 text-[#5a6158]" />
                <span>Context: {event.organization}</span>
              </div>
            )}

            {event.represented && (
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#98a096]">
                <Users className="w-3 h-3 text-[#5a6158]" />
                <span>Represented: <strong className="text-white/80 font-normal">{event.represented}</strong></span>
              </div>
            )}
          </div>

          {/* Short Description */}
          <p className="text-xs sm:text-sm font-sans text-[#98a096] line-clamp-2 leading-relaxed font-light">
            {event.shortDescription}
          </p>

          {/* Topics Strip (if applicable) */}
          {event.topics && event.topics.length > 0 && (
            <div className="pt-1">
              <span className="text-[10px] font-mono text-[#5a6158] uppercase block mb-1.5">
                Key Topics Covered:
              </span>
              <div className="flex flex-wrap gap-1">
                {event.topics.map((topic) => (
                  <span
                    key={topic}
                    className="px-1.5 py-0.5 text-[10px] font-mono rounded-sm bg-white/[0.03] border border-white/[0.06] text-[#98a096]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer Tag Strip & View Trigger */}
      <div className="pt-5 mt-5 border-t border-white/[0.06] flex items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {event.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-[10px] font-mono rounded-sm bg-white/[0.02] border border-white/[0.05] text-[#71717a] group-hover:border-accent/20 group-hover:text-[#a1a1aa] transition-colors"
            >
              [ {tag} ]
            </span>
          ))}
        </div>

        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-accent/80 group-hover:text-accent font-medium transition-colors shrink-0">
          <span>DETAILS</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </article>
  );
}
