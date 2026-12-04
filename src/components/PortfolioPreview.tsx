'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  MapPin,
  Smartphone,
} from 'lucide-react';
import {
  PORTFOLIO_CASE_STUDIES,
  PortfolioCaseStudy,
} from '@/data/portfolioCases';
import { getAssetUrl } from '@/utils/assets';
import { StaggeredText } from '@/components/design-system/KineticTypography';
import { ClientLogoBadge } from '@/components/portfolio/PortfolioShared';

type FilterTab = 'all' | 'web' | 'mobile' | 'marketing';

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: `All Projects (${PORTFOLIO_CASE_STUDIES.length})` },
  { id: 'web', label: 'Web Platforms' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'marketing', label: 'SEO & GEO' },
];

function matchesFilter(study: PortfolioCaseStudy, tab: FilterTab): boolean {
  if (tab === 'all') return true;
  if (tab === 'web') return study.serviceHref.includes('website-development');
  if (tab === 'mobile') return study.serviceHref.includes('mobile-applications');
  return study.serviceHref.includes('digital-marketing');
}

function PortfolioProjectCard({ study }: { study: PortfolioCaseStudy }) {
  const detailHref = `/portfolio/${study.slug}/`;

  return (
    <article className="group relative rounded-3xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)]/60 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
      {/* Subtle Accent Quadrant Glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-bl-full bg-gradient-to-bl ${study.accentGradient} opacity-[0.10] group-hover:opacity-[0.22] transition-opacity duration-500 blur-md z-0`}
      />

      {/* Company Visual Card Header */}
      <Link
        href={detailHref}
        aria-label={`View ${study.client} case study`}
        className="relative aspect-[16/10] w-full bg-slate-950 overflow-hidden block border-b border-[var(--border)]"
      >
        <Image
          src={getAssetUrl(study.coverImage)}
          alt={`${study.client} — ${study.headline}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-slate-950/20"
        />

        {/* Top Row: Case Index + Discipline */}
        <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2 z-10">
          <span className="px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold uppercase tracking-wider text-sky-300">
            Case {study.id}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold uppercase tracking-wider text-white">
            {study.category}
          </span>
        </div>

        {/* Bottom-Right Interactive Open Pill */}
        <div className="absolute bottom-3.5 right-3.5 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/20 text-[11px] font-mono font-bold text-white group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] transition-all z-10">
          <span>Explore Case Study</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </div>
      </Link>

      {/* Structured Card Content Body */}
      <div className="p-4 sm:p-7 flex-1 flex flex-col justify-between gap-4 sm:gap-5 relative z-10">
        <div className="space-y-3 sm:space-y-4">
          {/* Verified Client Logo + Location */}
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
            <ClientLogoBadge study={study} size="sm" />
            <span className="text-[11px] font-mono text-[var(--text-muted)] flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[var(--accent)] flex-shrink-0" />
              <span>{study.location}</span>
            </span>
          </div>

          {/* Headline + Summary */}
          <div>
            <h3 className="text-base sm:text-xl lg:text-[1.35rem] font-extrabold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors font-display tracking-tight leading-snug">
              <Link href={detailHref}>{study.headline}</Link>
            </h3>
            <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed line-clamp-2 sm:line-clamp-3">
              {study.shortDesc}
            </p>
          </div>

          {/* 3 Compact Measured Outcomes */}
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 pt-1">
            {study.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-[var(--canvas)] border border-[var(--border)]"
              >
                <div className="text-[11px] sm:text-xs font-extrabold font-mono text-[var(--accent)] truncate">
                  {metric.value}
                </div>
                <div className="text-[10px] text-[var(--text-muted)] truncate mt-0.5">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer: Tech Tags + Case Study CTA */}
        <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {study.technologies.slice(0, 2).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-md bg-[var(--surface-elevated)] border border-[var(--border)] text-[10px] font-mono text-[var(--text-muted)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {study.playStoreUrl && (
              <a
                href={study.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${study.client} on Google Play`}
                title="Google Play App"
                className="p-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500 text-emerald-500 hover:text-white border border-emerald-500/30 transition-all"
              >
                <Smartphone className="w-3.5 h-3.5" />
              </a>
            )}
            {study.liveUrl && (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${study.client} live site`}
                title="Visit Live Website"
                className="p-2 rounded-xl bg-[var(--surface-elevated)] hover:bg-[var(--accent)] text-[var(--text-primary)] hover:text-white border border-[var(--border)] hover:border-[var(--accent)] transition-all"
              >
                <Globe className="w-3.5 h-3.5" />
              </a>
            )}
            <Link
              href={detailHref}
              className="btn-offset inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[11px] font-mono font-bold uppercase tracking-wider bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white shadow-sm transition-all"
            >
              <span>Case Study</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function PortfolioPreview() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');

  const filteredStudies = PORTFOLIO_CASE_STUDIES.filter((s) =>
    matchesFilter(s, activeFilter)
  );

  return (
    <section
      id="client-case-studies"
      className="py-8 sm:py-12 lg:py-14 bg-[var(--canvas)] text-[var(--text-primary)] border-b border-[var(--border)] transition-colors duration-200"
      aria-labelledby="portfolio-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-6 sm:mb-10 gap-4 sm:gap-6">
          <div className="max-w-2xl">
            <span className="heading-focus-underline text-xs font-mono font-bold uppercase tracking-widest text-[var(--accent)]">
              Verified Client Case Studies
            </span>
            <h2
              id="portfolio-heading"
              className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight mt-2.5 sm:mt-3 font-display"
            >
              <StaggeredText text="Real Clients." />{' '}
              <StaggeredText text="Measured Outcomes." isShimmer />
            </h2>
            <p className="mt-2.5 sm:mt-4 text-xs sm:text-base text-[var(--text-muted)] font-normal">
              Select any client card to open its full case study—complete with interactive proof demos, challenge breakdown, architecture strategy, and measured business outcomes.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            className="flex flex-wrap gap-1.5 sm:gap-2 p-1 sm:p-1.5 rounded-xl sm:rounded-2xl bg-[var(--surface)] border border-[var(--border)] self-start lg:self-end"
            role="tablist"
            aria-label="Filter case studies by discipline"
          >
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-mono font-bold transition-all cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-[var(--accent)] text-white shadow-md'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Balanced Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
          {filteredStudies.map((study) => (
            <PortfolioProjectCard key={study.slug} study={study} />
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-8 sm:mt-16 p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] font-display">
              Ready to Build Your Next Flagship Case Study?
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1 max-w-xl">
              Partner directly with our engineering directors for web platforms, mobile apps, technical SEO, and GEO growth.
            </p>
          </div>
          <Link
            href="/contact/"
            className="btn-offset w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-all whitespace-nowrap shadow-md gap-2"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
