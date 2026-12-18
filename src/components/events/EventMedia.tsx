'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Terminal } from 'lucide-react';

interface EventMediaProps {
  images: string[];
  title: string;
  category: string;
  aspectRatio?: string;
  className?: string;
  showPhotoCount?: boolean;
}

export function EventMedia({
  images,
  title,
  category,
  aspectRatio = 'aspect-[16/10]',
  className = '',
  showPhotoCount = true,
}: EventMediaProps) {
  const [failedIndices, setFailedIndices] = useState<Record<number, boolean>>({});
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const validImages = (images || []).filter((_, idx) => !failedIndices[idx]);
  const hasMultiple = validImages.length > 1;
  const safeIndex = validImages.length > 0 ? activeIndex % validImages.length : 0;

  // Auto-scroll right-to-left at a calm, medium pace (3.5s)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !hasMultiple || isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % validImages.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [hasMultiple, isPaused, validImages.length]);

  if (!images || images.length === 0 || validImages.length === 0) {
    return (
      <div
        className={`relative w-full ${aspectRatio} overflow-hidden rounded-sm bg-[#08090b] border border-white/[0.06] flex flex-col justify-between p-6 ${className}`}
      >
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #a3e635 1px, transparent 1px), linear-gradient(to bottom, #a3e635 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#98a096] tracking-wider uppercase">
          <span className="flex items-center gap-1.5 text-accent/80">
            <Terminal className="w-3 h-3 text-accent" />
            <span>EVENT // ARCHIVE</span>
          </span>
        </div>
        <div className="relative z-10 space-y-2 text-center my-auto">
          <div className="inline-block px-3 py-1 rounded-sm bg-accent/[0.06] border border-accent/20 text-accent font-mono text-xs tracking-wider">
            {category}
          </div>
        </div>
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#5a6158]">
          <span>{title}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`relative w-full ${aspectRatio} overflow-hidden rounded-sm bg-[#08090b] border border-white/[0.06] ${className}`}
    >
      {/* Right-to-Left Auto-Scrolling Carousel Track */}
      <div
        className="flex h-full w-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translate3d(-${safeIndex * 100}%, 0, 0)` }}
      >
        {images.map((src, idx) =>
          failedIndices[idx] ? null : (
            <div key={`${src}-${idx}`} className="relative h-full w-full shrink-0">
              <Image
                src={src}
                alt={`${title} — photograph ${idx + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                className="object-cover object-[center_25%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                onError={() =>
                  setFailedIndices((prev) => ({ ...prev, [idx]: true }))
                }
              />
            </div>
          )
        )}
      </div>

      {/* Subtle Bottom Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c0e]/80 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40 pointer-events-none" />

      {/* Minimal Carousel Indicator Dots & Counter */}
      {showPhotoCount && hasMultiple && (
        <div
          className="absolute bottom-3 inset-x-3 z-10 flex items-center justify-between pointer-events-none"
        >
          <div className="flex items-center gap-1.5 pointer-events-auto">
            {validImages.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Show photo ${idx + 1} of ${validImages.length}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  safeIndex === idx
                    ? 'w-5 bg-gradient-to-r from-accent to-lemon'
                    : 'w-1.5 bg-white/35 hover:bg-white/65'
                }`}
              />
            ))}
          </div>

          <span className="px-2 py-0.5 rounded-sm bg-[#050506]/75 backdrop-blur-md border border-white/[0.08] text-[10px] font-mono text-[#f6f7f2]">
            {safeIndex + 1} / {validImages.length}
          </span>
        </div>
      )}
    </div>
  );
}
