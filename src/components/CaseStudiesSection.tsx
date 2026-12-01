'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { PORTFOLIO_CASE_STUDIES } from '@/data/portfolioCases';
import { getAssetUrl } from '@/utils/assets';
import { StaggeredText } from '@/components/design-system/KineticTypography';
import { SectionTransitionShape } from '@/components/design-system/SectionDecorations';

export default function CaseStudiesSection() {
  return (
    <section
      id="case-studies"
      className="relative pt-12 sm:pt-16 pb-10 sm:pb-14 bg-[var(--surface-elevated)] text-[var(--text-primary)] overflow-x-clip transition-colors duration-200"
      aria-labelledby="case-studies-heading"
    >
      {/* Dynamic Section Transition Shape */}
      <SectionTransitionShape
        position="top"
        variant="stepped-left"
        fillColor="var(--canvas)"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-12">
          <div className="mb-3">
            <span className="heading-focus-underline text-sm sm:text-base font-bold uppercase tracking-wider font-mono text-[var(--accent)]">
              Case Studies
            </span>
          </div>

          <div>
            <h2
              id="case-studies-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-[-0.03em] leading-tight cursor-default"
            >
              <StaggeredText text="Our latest" />{' '}
              <StaggeredText text="Case Studies" isShimmer />
            </h2>
          </div>
          <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[var(--text-muted)] leading-relaxed font-normal">
            Explore real production launches and measurable SEO &amp; GEO transformations shipped for startups, healthcare leaders, and D2C brands.
          </p>
        </div>

        {/* Responsive Sticky Stacking Cards Deck (Tuned for both Mobile & Desktop Viewports) */}
        <div className="relative pb-12 sm:pb-16 space-y-5 sm:space-y-8">
          {PORTFOLIO_CASE_STUDIES.map((study, idx) => (
            <article
              key={study.slug}
              className="cs-stack-card group sticky bg-[var(--surface)] rounded-2xl sm:rounded-[var(--radius-shell)] overflow-hidden border border-[var(--border)] shadow-[0_-10px_28px_rgba(0,0,0,0.22),0_18px_36px_rgba(0,0,0,0.18)] hover:border-[var(--accent)]/60 transition-all duration-300"
              style={
                {
                  zIndex: 10 + idx * 5,
                  '--cs-idx': idx,
                } as React.CSSProperties
              }
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Visual Preview Panel: Compact Top Banner on Mobile, Full Side Stage on Desktop */}
                <Link
                  href={`/portfolio/#${study.slug}`}
                  className="lg:col-span-5 lg:order-2 relative h-44 sm:h-56 lg:h-auto lg:min-h-[390px] bg-slate-950 overflow-hidden block"
                  aria-label={`Inspect ${study.client} case study`}
                >
                  <Image
                    src={getAssetUrl(study.coverImage)}
                    alt={`${study.client} Showcase`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent lg:bg-gradient-to-r lg:from-[var(--surface)]/80 lg:via-slate-950/15 lg:to-transparent" />

                  {/* Mobile Category Tag Overlay on Image */}
                  <div className="absolute top-3 left-3 lg:top-4 lg:right-4 lg:left-auto flex items-center gap-2 z-10">
                    <span className="px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold uppercase tracking-wider text-sky-300">
                      Case {study.id}
                    </span>
                  </div>

                  {/* Quick Hover Action Badge on Desktop Image */}
                  <div className="hidden lg:flex absolute bottom-4 right-4 items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/20 text-[11px] font-mono font-bold text-white opacity-90 group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] transition-all">
                    <span>Open Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </Link>

                {/* Content Column */}
                <div className="lg:col-span-7 lg:order-1 p-5 sm:p-7 lg:p-10 flex flex-col justify-between gap-4 sm:gap-5">
                  <div className="space-y-3 sm:space-y-4">
                    {/* Top Row: Real Client Logo + Category Pill */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div
                        className={`inline-flex items-center h-9 sm:h-10 px-3 rounded-xl border ${
                          study.logoNeedsLightPill
                            ? 'bg-white/95 border-slate-200 shadow-2xs'
                            : 'bg-[var(--surface-elevated)] border-[var(--border)]'
                        }`}
                      >
                        <div className="relative h-6 w-28 sm:w-36">
                          {study.logoDark && study.logoDark !== study.logoLight ? (
                            <>
                              <Image
                                src={getAssetUrl(study.logoLight)}
                                alt={`${study.client} logo`}
                                fill
                                sizes="160px"
                                className="light-theme-only object-contain object-left"
                              />
                              <Image
                                src={getAssetUrl(study.logoDark)}
                                alt={`${study.client} logo`}
                                fill
                                sizes="160px"
                                className="dark-theme-only object-contain object-left"
                              />
                            </>
                          ) : (
                            <Image
                              src={getAssetUrl(study.logoLight)}
                              alt={`${study.client} logo`}
                              fill
                              sizes="160px"
                              className="object-contain object-left"
                            />
                          )}
                        </div>
                      </div>

                      <span className="px-2.5 sm:px-3 py-1 rounded-md bg-[var(--accent)]/10 border border-[var(--accent)]/20 text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-wider text-[var(--accent)]">
                        {study.category}
                      </span>
                    </div>

                    {/* Title linking directly to Portfolio anchor */}
                    <h3 className="text-lg sm:text-2xl lg:text-[1.65rem] font-extrabold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors leading-snug font-display">
                      <Link href={`/portfolio/#${study.slug}`}>
                        {study.client}: {study.headline}
                      </Link>
                    </h3>

                    {/* Description (2 concise lines on mobile, full clarity on desktop) */}
                    <p className="text-xs sm:text-sm lg:text-base text-[var(--text-muted)] leading-relaxed line-clamp-2 sm:line-clamp-3 font-normal">
                      {study.shortDesc}
                    </p>

                    {/* Key Outcomes Highlights */}
                    <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-1">
                      {study.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="p-2.5 sm:p-3 rounded-xl bg-[var(--canvas)] border border-[var(--border)]"
                        >
                          <div className="text-[11px] sm:text-sm font-extrabold font-mono text-[var(--accent)] truncate">
                            {metric.value}
                          </div>
                          <div className="text-[10px] sm:text-[11px] text-[var(--text-muted)] truncate mt-0.5">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Bar: Location / Stack & Direct Redirect CTA */}
                  <div className="pt-3.5 sm:pt-4 border-t border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs font-mono text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-1 text-[var(--text-primary)] font-semibold">
                        <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />
                        <span>{study.location}</span>
                      </span>
                      <span className="hidden sm:inline text-[var(--border)]">&bull;</span>
                      <div className="hidden md:flex flex-wrap gap-1.5">
                        {study.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md bg-[var(--surface-elevated)] border border-[var(--border)] text-[10px] font-mono"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      href={`/portfolio/#${study.slug}`}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider font-mono text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] shadow-sm btn-offset flex-shrink-0"
                    >
                      <span>View Full Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
