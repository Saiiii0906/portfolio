'use client';

import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { EventItem } from '@/data/events';
import { X, Calendar, Building2, Users, CheckCircle2, ChevronLeft, ChevronRight, Terminal } from 'lucide-react';

interface EventModalProps {
  event: EventItem | null;
  onClose: () => void;
}

export function EventModal({ event, onClose }: EventModalProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Reset active photo index when event changes
  useEffect(() => {
    setActivePhotoIndex(0);
  }, [event]);

  // Handle keyboard events (Escape to close, Left/Right for gallery)
  useEffect(() => {
    if (!event) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && event.images.length > 1) {
        setActivePhotoIndex((prev) => (prev + 1) % event.images.length);
      } else if (e.key === 'ArrowLeft' && event.images.length > 1) {
        setActivePhotoIndex((prev) => (prev - 1 + event.images.length) % event.images.length);
      }
    };

    // Lock body scroll
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [event, onClose]);

  if (!event) return null;

  const hasPhotos = event.images && event.images.length > 0;
  const currentPhoto = hasPhotos ? event.images[activePhotoIndex] : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#050506]/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div
        ref={modalRef}
        className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm border border-white/[0.1] bg-[#0c0f17] shadow-2xl flex flex-col focus:outline-none"
      >
        {/* Modal Top Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-[#0c0f17]/95 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider text-accent uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span>EVENT ARCHIVE // {event.category}</span>
          </div>

          <button
            ref={closeButtonRef}
            onClick={onClose}
            aria-label="Close modal dialog"
            className="p-1.5 rounded-sm text-[#98a096] hover:text-white hover:bg-white/[0.05] transition-colors focus-visible:ring-1 focus-visible:ring-accent"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Media Region */}
          {hasPhotos && currentPhoto ? (
            <div className="space-y-3">
              <div className="relative w-full aspect-[16/9] sm:aspect-[16/9] rounded-sm overflow-hidden border border-white/[0.08] bg-[#080b11]">
                <Image
                  src={currentPhoto}
                  alt={`${event.name} photo documentation`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 850px"
                  className="object-cover object-center"
                />

                {/* Left/Right Controls for Multi-Photo Events */}
                {event.images.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setActivePhotoIndex(
                          (prev) => (prev - 1 + event.images.length) % event.images.length
                        )
                      }
                      aria-label="Previous photograph"
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-sm bg-[#050506]/80 backdrop-blur-md border border-white/[0.1] text-white hover:text-accent transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() =>
                        setActivePhotoIndex((prev) => (prev + 1) % event.images.length)
                      }
                      aria-label="Next photograph"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-sm bg-[#050506]/80 backdrop-blur-md border border-white/[0.1] text-white hover:text-accent transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                {/* Photo Index Indicator */}
                <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-sm bg-[#050506]/80 backdrop-blur-md border border-white/[0.1] text-[10px] font-mono text-[#98a096]">
                  FRAME {activePhotoIndex + 1} / {event.images.length}
                </div>
              </div>

              {/* Photo Thumbnails */}
              {event.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {event.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActivePhotoIndex(idx)}
                      className={`relative w-16 h-12 rounded-sm overflow-hidden border transition-all shrink-0 ${
                        idx === activePhotoIndex
                          ? 'border-accent ring-1 ring-accent'
                          : 'border-white/[0.08] opacity-60 hover:opacity-100'
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`Thumbnail ${idx + 1}`}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* Technical Fallback when no photo is available */
            <div className="relative w-full aspect-[16/7] rounded-sm overflow-hidden bg-[#080b11] border border-white/[0.08] p-6 flex flex-col justify-between">
              <div
                className="absolute inset-0 opacity-[0.08] pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #a3e635 1px, transparent 1px), linear-gradient(to bottom, #a3e635 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />
              <div className="flex items-center justify-between text-[11px] font-mono text-[#98a096]">
                <span className="flex items-center gap-1.5 text-accent">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>COMPETITION LOG // SPRINT SPEC</span>
                </span>
                <span className="text-accent font-mono text-[10px]">[ FINALIST_VERIFIED ]</span>
              </div>
              <div className="text-center space-y-1">
                <span className="text-xs font-mono text-accent uppercase tracking-wider">
                  {event.name}
                </span>
                <p className="text-xs font-mono text-[#71717a]">
                  Technical sprint record archived without photo documentation.
                </p>
              </div>
              <div className="text-[10px] font-mono text-[#5a6158]">
                VERIFICATION // EVALUATION JURY FINAL ROUND
              </div>
            </div>
          )}

          {/* Primary Header Info */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#98a096]">
              <span className="text-accent font-semibold">{event.year}</span>
              <span>{'//'}</span>
              <span className="text-[#a1a1aa]">{event.category}</span>
              <span className="hidden sm:inline">{'//'}</span>
              <span className="hidden sm:inline flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#5a6158]" />
                <span>VERIFIED RECORD</span>
              </span>
            </div>

            <h2 id="event-modal-title" className="text-2xl sm:text-3xl font-sans font-medium text-[#f6f7f2]">
              {event.name}
            </h2>

            {/* Role & Affiliations */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-sm bg-white/[0.02] border border-white/[0.06] space-y-1">
                <span className="text-[10px] font-mono text-[#71717a] uppercase block">
                  Assigned Role:
                </span>
                <span className="text-sm font-sans font-medium text-accent">
                  {event.role}
                </span>
              </div>

              {event.organization && (
                <div className="p-3 rounded-sm bg-white/[0.02] border border-white/[0.06] space-y-1">
                  <span className="text-[10px] font-mono text-[#71717a] uppercase block flex items-center gap-1">
                    <Building2 className="w-3 h-3 text-[#5a6158]" />
                    <span>Organization Context:</span>
                  </span>
                  <span className="text-sm font-sans text-white/90">
                    {event.organization}
                  </span>
                </div>
              )}

              {event.represented && (
                <div className="p-3 rounded-sm bg-white/[0.02] border border-white/[0.06] space-y-1">
                  <span className="text-[10px] font-mono text-[#71717a] uppercase block flex items-center gap-1">
                    <Users className="w-3 h-3 text-[#5a6158]" />
                    <span>Represented Entity:</span>
                  </span>
                  <span className="text-sm font-sans text-white/90">
                    {event.represented}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Involvement Breakdown */}
          <div className="space-y-3 pt-2">
            <span className="text-xs font-mono uppercase tracking-wider text-accent block">
              01 // MY INVOLVEMENT &amp; RESPONSIBILITIES
            </span>
            <ul className="space-y-2.5">
              {event.involvement.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#98a096] leading-relaxed">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent/80 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Topics Covered (if applicable) */}
          {event.topics && event.topics.length > 0 && (
            <div className="space-y-2 pt-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#98a096] block">
                02 // TECHNICAL DOMAINS &amp; TOPICS
              </span>
              <div className="flex flex-wrap gap-1.5">
                {event.topics.map((topic) => (
                  <span
                    key={topic}
                    className="px-2.5 py-1 text-xs font-mono rounded-sm bg-accent/[0.06] border border-accent/20 text-accent"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          <div className="pt-4 border-t border-white/[0.06] flex flex-wrap gap-2">
            {event.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-[11px] font-mono rounded-sm bg-white/[0.02] border border-white/[0.06] text-[#71717a]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
