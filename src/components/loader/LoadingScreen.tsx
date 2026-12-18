'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from '@/animations/gsap';

interface LoadingScreenProps {
  onLoadingComplete?: () => void;
}

export function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          // Smooth fade out transition
          gsap.to(containerRef.current, {
            opacity: 0,
            duration: 0.45,
            ease: 'power2.inOut',
            onComplete: () => {
              setIsDone(true);
              if (onLoadingComplete) onLoadingComplete();
            },
          });
        },
      });

      // Subtle intro
      tl.fromTo(
        contentRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
      );

      // Animate counter and progress line concurrently over ~1.2 seconds
      const progressObj = { value: 0 };
      tl.to(
        progressObj,
        {
          value: 100,
          duration: 1.1,
          ease: 'power1.inOut',
          onUpdate: () => {
            const current = Math.floor(progressObj.value);
            if (counterRef.current) {
              counterRef.current.textContent = `${current.toString().padStart(3, '0')}%`;
            }
            if (progressBarRef.current) {
              progressBarRef.current.style.width = `${progressObj.value}%`;
            }
          },
        },
        '-=0.1'
      );

      // Brief hold before exit
      tl.to({}, { duration: 0.15 });
    }, containerRef);

    return () => ctx.revert();
  }, [onLoadingComplete]);

  if (isDone) return null;

  return (
    <div
      ref={containerRef}
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#050506] p-6 sm:p-10 select-none cursor-wait"
    >
      {/* Top Header Label */}
      <div className="flex items-center justify-between text-xs font-mono text-[#98a096] tracking-widest uppercase">
        <div className="flex items-center gap-2">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-lemon animate-pulse" />
          <span>INITIALIZING SYSTEM</span>
        </div>
        <span className="text-[#5a6158]">SYS_ID // 2026</span>
      </div>

      {/* Center Identity */}
      <div ref={contentRef} className="max-w-2xl mx-auto w-full my-auto space-y-4">
        <p className="font-mono text-[11px] sm:text-xs text-accent tracking-technical uppercase">
          PORTFOLIO KERNEL
        </p>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-sans tracking-tight font-medium text-[#f6f7f2]">
          SRISAIKIRAN K TAMBALKAR
        </h1>
        <p className="font-mono text-xs sm:text-sm text-[#98a096] tracking-wider uppercase">
          AI ENGINEER &bull; SOFTWARE DEVELOPER
        </p>
      </div>

      {/* Bottom Progress Block */}
      <div className="max-w-2xl mx-auto w-full space-y-3">
        <div className="flex items-center justify-between font-mono text-[11px] text-[#98a096] tracking-wider uppercase">
          <span>LOADING PORTFOLIO...</span>
          <span ref={counterRef} className="text-accent font-medium">
            000%
          </span>
        </div>

        {/* Minimal Thin Progress Bar */}
        <div className="relative w-full h-[1px] bg-white/[0.08] overflow-hidden">
          <div
            ref={progressBarRef}
            className="absolute left-0 top-0 bottom-0 w-0 bg-accent transition-[width] duration-75 ease-linear shadow-[0_0_8px_rgba(163,230,53,0.6)]"
          />
        </div>
      </div>
    </div>
  );
}
