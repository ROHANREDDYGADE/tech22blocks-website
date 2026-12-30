'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import {
  HOME_FEATURED_CASE_STUDIES,
  PORTFOLIO_CASE_STUDIES,
} from '@/data/portfolioCases';
import { getAssetUrl } from '@/utils/assets';
import { StaggeredText } from '@/components/design-system/KineticTypography';
import { ClientLogoImage } from '@/components/portfolio/PortfolioShared';
import { useNearViewportPreload } from '@/hooks/useNearViewportPreload';

const AUTO_ADVANCE_MS = 4000;

export default function CaseStudiesSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isInView, setIsInView] = useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement>(null);
  const remainingMsRef = useRef<number>(AUTO_ADVANCE_MS);
  const startedAtRef = useRef<number | null>(null);

  const featuredStudies = HOME_FEATURED_CASE_STUDIES;
  const caseImageUrls = React.useMemo(
    () =>
      featuredStudies.flatMap((study) =>
        [study.coverImage, study.logoLight, study.logoDark]
          .filter((src): src is string => Boolean(src))
          .map((src) => getAssetUrl(src))
      ),
    [featuredStudies]
  );
  const isImagesPreloaded = useNearViewportPreload(sectionRef, caseImageUrls);
  const totalStudies = featuredStudies.length;
  const safeIndex = activeIndex % totalStudies;
  const activeStudy = featuredStudies[safeIndex] || featuredStudies[0];
  const activeCaseNumber = String(safeIndex + 1).padStart(2, '0');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(motionQuery.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    motionQuery.addEventListener('change', onMotionChange);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setIsInView(entries[0].isIntersecting);
        }
      },
      { threshold: 0.12 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  const isAutoAdvanceActive = isInView && !isHovered && !prefersReducedMotion;

  useEffect(() => {
    if (!isInView) {
      remainingMsRef.current = AUTO_ADVANCE_MS;
      startedAtRef.current = null;
    }
    if (!isAutoAdvanceActive) return;

    const waitMs = Math.max(remainingMsRef.current, 120);
    startedAtRef.current = Date.now();

    const timer = window.setTimeout(() => {
      remainingMsRef.current = AUTO_ADVANCE_MS;
      startedAtRef.current = null;
      setActiveIndex((prev) => (prev + 1) % totalStudies);
    }, waitMs);

    return () => {
      window.clearTimeout(timer);
      if (startedAtRef.current !== null) {
        const elapsed = Date.now() - startedAtRef.current;
        remainingMsRef.current = Math.max(0, remainingMsRef.current - elapsed);
        startedAtRef.current = null;
      }
    };
  }, [isAutoAdvanceActive, activeIndex, totalStudies]);

  const handleSelect = (idx: number) => {
    if (idx === safeIndex) return;
    remainingMsRef.current = AUTO_ADVANCE_MS;
    startedAtRef.current = null;
    setActiveIndex(idx);
  };

  const handleStep = (delta: number) => {
    remainingMsRef.current = AUTO_ADVANCE_MS;
    startedAtRef.current = null;
    setActiveIndex((prev) => (prev + delta + totalStudies) % totalStudies);
  };

  return (
    <section
      ref={sectionRef}
      id="case-studies"
      className="relative py-7 sm:py-14 lg:py-16 bg-[var(--surface-elevated)] text-[var(--text-primary)] border-t border-[var(--border)] overflow-x-clip transition-colors duration-200"
      aria-labelledby="case-studies-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-3.5 sm:mb-9">
          <div className="mb-1 sm:mb-3">
            <span className="heading-focus-underline text-[11px] sm:text-base font-bold uppercase tracking-wider font-mono text-[var(--accent)]">
              Case Studies
            </span>
          </div>

          <div>
            <h2
              id="case-studies-heading"
              className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-[-0.03em] leading-[1.15] cursor-default"
            >
              <StaggeredText text="Our latest" />{' '}
              <StaggeredText text="Case Studies" isShimmer />
            </h2>
          </div>
          <p className="hidden sm:block mt-2.5 sm:mt-4 text-sm sm:text-base lg:text-lg text-[var(--text-muted)] leading-relaxed font-normal">
            Select any client project below to inspect shipped product results, measurable outcomes, and architecture highlights.
          </p>
        </div>

        {/* Interactive Showcase Container (Pauses auto-advance only on desktop mouse hover) */}
        <div
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') setIsHovered(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') setIsHovered(false);
          }}
        >
          {/* 4-Category Featured Selector Strip */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-1.5 sm:gap-3 mb-3 sm:mb-6"
            role="tablist"
            aria-label="Select a client case study"
          >
            {featuredStudies.map((study, idx) => {
              const isActive = idx === safeIndex;
              const slotNumber = String(idx + 1).padStart(2, '0');
              return (
                <button
                  key={study.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelect(idx)}
                  className={`relative overflow-hidden text-left px-2.5 py-2 sm:px-4 sm:py-3 rounded-xl sm:rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-1 ${
                    isActive
                      ? 'bg-[var(--surface)] border-[var(--accent)] shadow-md ring-1 ring-[var(--accent)]/25'
                      : 'bg-[var(--canvas)]/70 border-[var(--border)] hover:border-[var(--accent)]/50 hover:bg-[var(--surface)]'
                  }`}
                >
                  <div className="hidden sm:flex items-center justify-between gap-2 w-full">
                    <span
                      className={`text-[10px] font-mono font-bold uppercase tracking-wider ${
                        isActive ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      Case {slotNumber}
                    </span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                        isActive ? 'bg-[var(--accent)]' : 'bg-[var(--border)]'
                      }`}
                    />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`sm:hidden w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                        isActive ? 'bg-[var(--accent)]' : 'bg-[var(--text-muted)]/40'
                      }`}
                    />
                    <span className="text-[11px] sm:text-sm font-extrabold font-display text-[var(--text-primary)] leading-tight sm:leading-snug">
                      {study.client}
                    </span>
                  </div>
                  {isActive && isInView && !prefersReducedMotion && (
                    <span
                      key={`progress-${activeStudy.slug}`}
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--accent)] origin-left pointer-events-none"
                      style={{
                        animation: `cs-pill-progress ${AUTO_ADVANCE_MS}ms linear forwards`,
                        animationPlayState: isHovered ? 'paused' : 'running',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Horizontal Case Study Card (Left Content + Seamless Right Visual) */}
          <article
            role="tabpanel"
            aria-label={`${activeStudy.client} case study preview`}
            className="bg-[var(--surface)] rounded-2xl sm:rounded-[var(--radius-shell)] overflow-hidden border border-[var(--border)] shadow-[0_-10px_28px_rgba(0,0,0,0.22),0_18px_36px_rgba(0,0,0,0.18)] transition-all duration-300"
          >
            <div
              key={activeStudy.slug}
              className="grid grid-cols-1 md:grid-cols-12 items-stretch animate-[cs-card-fade_0.3s_ease-out]"
            >
            {/* Right Visual Panel on Tablet/Desktop (Top on Mobile, Exact Live Left-Side Slate Fade) */}
            <Link
              href={`/portfolio/${activeStudy.slug}/`}
              className="group/img md:col-span-5 md:order-2 relative h-28 sm:h-52 md:h-auto md:min-h-[360px] lg:min-h-[390px] bg-slate-950 overflow-hidden block"
              aria-label={`Inspect ${activeStudy.client} case study`}
            >
              <Image
                src={getAssetUrl(activeStudy.coverImage)}
                alt={`${activeStudy.client} Showcase`}
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                loading={isImagesPreloaded ? 'eager' : 'lazy'}
                decoding="async"
                className="object-cover object-center transition-transform duration-500 group-hover/img:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent md:bg-gradient-to-r md:from-slate-950/85 md:via-slate-950/15 md:to-transparent pointer-events-none"
              />

              <div className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 z-10">
                <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/15 text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider text-sky-300">
                  Case {activeCaseNumber} / 0{totalStudies}
                </span>
              </div>
            </Link>

            {/* Left Editorial Content Column */}
            <div className="md:col-span-7 md:order-1 p-3.5 sm:p-7 lg:p-10 flex flex-col justify-between gap-2.5 sm:gap-5">
              <div className="space-y-2 sm:space-y-4">
                {/* Logo Pill + Category */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    className={`inline-flex items-center h-8 sm:h-12 px-2.5 sm:px-3.5 rounded-lg sm:rounded-xl border ${
                      activeStudy.logoNeedsLightPill
                        ? 'bg-white/95 border-slate-200 shadow-sm'
                        : 'bg-[var(--surface-elevated)] border-[var(--border)]'
                    }`}
                  >
                    <div className="relative h-5 sm:h-8 w-24 sm:w-40">
                      <ClientLogoImage study={activeStudy} sizes="180px" />
                    </div>
                  </div>

                  <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-[var(--accent)]/10 border border-[var(--accent)]/20 text-[9px] sm:text-xs font-mono font-semibold uppercase tracking-wider text-[var(--accent)]">
                    {activeStudy.category}
                  </span>
                </div>

                {/* Headline */}
                <h3 className="text-[15px] sm:text-2xl lg:text-[1.6rem] font-extrabold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors leading-snug font-display">
                  <Link href={`/portfolio/${activeStudy.slug}/`}>
                    <span className="sm:hidden">{activeStudy.headline}</span>
                    <span className="hidden sm:inline">
                      {activeStudy.client}: {activeStudy.headline}
                    </span>
                  </Link>
                </h3>

                {/* Readable Project Summary (Concise 2-line homeSummary on Mobile, Full shortDesc on Desktop) */}
                <p className="sm:hidden text-xs text-[var(--text-muted)] leading-relaxed font-normal">
                  {activeStudy.homeSummary}
                </p>
                <p className="hidden sm:block text-sm lg:text-[15px] text-[var(--text-muted)] leading-relaxed font-normal">
                  {activeStudy.shortDesc}
                </p>

                {/* 3 Clear Measured Metrics */}
                <div className="grid grid-cols-3 gap-1.5 sm:gap-3 pt-0.5 sm:pt-1">
                  {activeStudy.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-[var(--canvas)] border border-[var(--border)]"
                    >
                      <div className="text-[10.5px] sm:text-sm font-extrabold font-mono text-[var(--accent)] leading-tight break-words">
                        {metric.value}
                      </div>
                      <div className="text-[9.5px] sm:text-[11px] text-[var(--text-muted)] leading-snug break-words mt-0.5">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Bottom Controls + Location + Direct Case Study CTA */}
              <div className="pt-2.5 sm:pt-4 border-t border-[var(--border)] flex flex-row items-center justify-between gap-2 sm:gap-3">
                <div className="flex items-center gap-1.5 sm:gap-3">
                  {/* Prev / Next Stepper */}
                  <div className="inline-flex items-center gap-1 sm:gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleStep(-1)}
                      aria-label="Previous case study"
                      className="w-8 h-8 rounded-lg bg-[var(--canvas)] hover:bg-[var(--surface-elevated)] border border-[var(--border)] hover:border-[var(--accent)] flex items-center justify-center text-[var(--text-primary)] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <span className="sm:hidden text-[10px] font-mono font-bold text-[var(--text-muted)] px-1 tabular-nums">
                      {activeCaseNumber}/0{totalStudies}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleStep(1)}
                      aria-label="Next case study"
                      className="w-8 h-8 rounded-lg bg-[var(--canvas)] hover:bg-[var(--surface-elevated)] border border-[var(--border)] hover:border-[var(--accent)] flex items-center justify-center text-[var(--text-primary)] transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)]">
                    <MapPin className="w-3.5 h-3.5 text-[var(--accent)] flex-shrink-0" />
                    <span>{activeStudy.location}</span>
                  </span>
                </div>

                <Link
                  href={`/portfolio/${activeStudy.slug}/`}
                  className="group/btn inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-semibold uppercase tracking-wider font-mono text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] shadow-sm btn-offset flex-shrink-0"
                >
                  <span className="sm:hidden">View Case Study</span>
                  <span className="hidden sm:inline">View Full Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>
          </article>
        </div>

        {/* Explore Full Portfolio CTA */}
        <div className="mt-4 sm:mt-8 flex justify-center">
          <Link
            href="/portfolio/"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[var(--accent)] hover:underline"
          >
            <span>Explore Full Portfolio ({PORTFOLIO_CASE_STUDIES.length} Case Studies)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
