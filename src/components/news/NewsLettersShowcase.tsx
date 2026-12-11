'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  FileText,
  Filter,
  Mail,
  Phone,
  Printer,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { COMPANY, NewsAudience, NewsItem } from '@/data/company';
import { getAssetUrl } from '@/utils/assets';
import { StarWatermark } from '@/components/StarEmblem';
import { StaggeredText } from '@/components/design-system/KineticTypography';
import {
  AUDIENCE_BADGE_STYLES,
  AUDIENCE_OPTIONS,
  CATEGORY_OPTIONS,
} from '@/components/news/newsMetadata';

function AudiencePillList({
  audiences,
  label = 'Intended For:',
}: {
  audiences: NewsAudience[];
  label?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)] mr-1">
        {label}
      </span>
      {audiences.map((aud) => (
        <span
          key={aud}
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold border ${AUDIENCE_BADGE_STYLES[aud].badge}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${AUDIENCE_BADGE_STYLES[aud].dot}`} />
          <span>{aud}</span>
        </span>
      ))}
    </div>
  );
}

function ReleaseActionLink({
  href,
  label,
  className,
  children,
}: {
  href: string;
  label: string;
  className: string;
  children: React.ReactNode;
}) {
  if (href.startsWith('http')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} aria-label={label}>
      {children}
    </Link>
  );
}

/**
 * Interactive News & Corporate Letters Showcase featuring Audience Classification,
 * Executive Annual Letter Spotlight, Milestone Releases Grid, Entity Credentials, and Full Reader Modal.
 */
export default function NewsLettersShowcase() {
  const { newsAndEvents } = COMPANY;
  const [selectedAudience, setSelectedAudience] = useState<'All Audiences' | NewsAudience>(
    'All Audiences'
  );
  const [selectedCategory, setSelectedCategory] = useState<'All Releases' | NewsItem['category']>(
    'All Releases'
  );
  const [activeRelease, setActiveRelease] = useState<NewsItem | null>(null);

  // Support URL hash deep-links (/news-events/#annual-letter-fy25)
  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        const match = newsAndEvents.find((n) => n.id === hash);
        if (match) setActiveRelease(match);
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [newsAndEvents]);

  // Escape key & background scroll lock for active release modal
  useEffect(() => {
    if (!activeRelease) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveRelease(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeRelease]);

  const filteredItems = newsAndEvents.filter((item) => {
    const audienceOk =
      selectedAudience === 'All Audiences' || item.audiences.includes(selectedAudience);
    const categoryOk =
      selectedCategory === 'All Releases' || item.category === selectedCategory;
    return audienceOk && categoryOk;
  });

  const featuredLetter = filteredItems.find((item) => item.featured) ?? null;
  const standardReleases = featuredLetter
    ? filteredItems.filter((item) => item.id !== featuredLetter.id)
    : filteredItems;

  const gridColsClass =
    standardReleases.length === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  const annualLetterItem = newsAndEvents.find((item) => item.featured) ?? newsAndEvents[0];

  const activeIdx = activeRelease
    ? newsAndEvents.findIndex((item) => item.id === activeRelease.id)
    : -1;
  const prevRelease = activeIdx > 0 ? newsAndEvents[activeIdx - 1] : null;
  const nextRelease =
    activeIdx >= 0 && activeIdx < newsAndEvents.length - 1
      ? newsAndEvents[activeIdx + 1]
      : null;

  const resetFilters = () => {
    setSelectedAudience('All Audiences');
    setSelectedCategory('All Releases');
  };

  return (
    <>
      {/* 1. Classic Official Corporate Letterhead Hero (Pure Typographic Architecture — Zero Images) */}
      <section className="relative bg-[var(--surface)] text-[var(--text-primary)] pt-24 pb-8 sm:pt-32 sm:pb-16 border-b border-[var(--border)] overflow-hidden transition-colors duration-200">
        {/* Crisp top architectural divider line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[72px] h-px bg-gradient-to-r from-transparent via-[#007FA2]/40 dark:via-[#38BDF8]/40 to-transparent"
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4 sm:space-y-6">
          {/* Formal Entity Kicker Bar */}
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#007FA2] dark:text-[#38BDF8] font-bold">
            <span>{COMPANY.legalName}</span>
            <span aria-hidden="true" className="text-[var(--border)]">&bull;</span>
            <span className="text-[var(--text-muted)]">Official Communications</span>
          </div>

          <div className="w-14 sm:w-16 h-0.5 bg-[#007FA2] dark:bg-[#38BDF8] mx-auto rounded-full" />

          {/* Main Formal Headline */}
          <h1 className="text-[2rem] leading-[1.1] sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[var(--text-primary)] font-display">
            <StaggeredText text="News &" />{' '}
            <StaggeredText text="Corporate Letters" isShimmer />
          </h1>

          {/* Concise Executive Lead */}
          <p className="text-sm sm:text-lg lg:text-xl text-[var(--text-muted)] font-normal leading-relaxed max-w-3xl mx-auto">
            Formal annual letters from corporate leadership, product R&amp;D disclosures, and statutory announcements — organized clearly for clients, teammates, and stakeholders.
          </p>

          {/* Formal Entity Ledger Row */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-1.5 sm:gap-y-2 text-[11px] sm:text-xs font-mono text-[var(--text-muted)] border-y border-[var(--border)] py-2.5 sm:py-3.5 max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#007FA2] dark:text-[#38BDF8]" />
              <span>Est. January 2025</span>
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-[var(--border)]">|</span>
            <span>DPIIT #StartupIndia Certified</span>
            <span aria-hidden="true" className="hidden sm:inline text-[var(--border)]">|</span>
            <span>Ministry of MSME Registered</span>
          </div>

          {/* Official Actions */}
          <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-2.5 sm:gap-3.5">
            <button
              type="button"
              onClick={() => setActiveRelease(annualLetterItem)}
              className="btn-offset inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-white bg-[#007FA2] hover:bg-[#0A6E8F] dark:bg-[#0A85B1] dark:hover:bg-[#0EA5E9] shadow-md transition-all cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Read 2026 Annual Letter</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <a
              href="#official-dispatches"
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl text-xs font-mono font-semibold uppercase tracking-wider text-[var(--text-primary)] bg-[var(--canvas)] hover:bg-[var(--surface-elevated)] border border-[var(--border)] hover:border-[#007FA2] dark:hover:border-[#38BDF8] transition-all"
            >
              <span>Filter By Audience</span>
              <ArrowDownRight className="w-4 h-4 text-[#007FA2] dark:text-[#38BDF8]" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Dual Filter Bar (Intended Audience + Release Category) & Dispatches */}
      <section
        id="official-dispatches"
        className="py-8 sm:py-12 lg:py-14 bg-[var(--canvas)] text-[var(--text-primary)] border-b border-[var(--border)] transition-colors duration-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
            <div>
              <span className="heading-focus-underline text-xs font-mono font-bold uppercase tracking-widest text-[var(--accent)]">
                Corporate Newsroom
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight leading-[1.15] mt-2 sm:mt-2.5 font-display">
                <StaggeredText text="Official Letters &" />{' '}
                <StaggeredText text="Announcements" isShimmer />
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md">
              Every communication carries clear audience classification so clients, employees, and stakeholders immediately see what applies to them.
            </p>
          </div>

          {/* Unified Filter Panel (Audience + Category) */}
          <div className="p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-sm space-y-3 sm:space-y-4">
            {/* Filter 1: Intended Audience */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
              <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-primary)] sm:w-44 flex-shrink-0">
                <Users className="w-4 h-4 text-[#007FA2] dark:text-[#38BDF8]" />
                <span>Intended For:</span>
              </div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2" role="tablist" aria-label="Filter news by intended audience">
                {AUDIENCE_OPTIONS.map((aud) => (
                  <button
                    key={aud}
                    type="button"
                    role="tab"
                    aria-selected={selectedAudience === aud}
                    onClick={() => setSelectedAudience(aud)}
                    className={`px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-mono font-bold transition-all cursor-pointer border ${
                      selectedAudience === aud
                        ? 'bg-[#007FA2] dark:bg-[#0A85B1] text-white border-transparent shadow-sm'
                        : 'bg-[var(--canvas)] text-[var(--text-muted)] hover:text-[var(--text-primary)] border-[var(--border)] hover:border-[var(--accent)]/60'
                    }`}
                  >
                    {aud}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-px bg-[var(--border)]" />

            {/* Filter 2: Release Category */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
              <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-primary)] sm:w-44 flex-shrink-0">
                <Filter className="w-4 h-4 text-[#007FA2] dark:text-[#38BDF8]" />
                <span>Release Type:</span>
              </div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2" role="tablist" aria-label="Filter news by release type">
                {CATEGORY_OPTIONS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selectedCategory === cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-mono font-bold transition-all cursor-pointer border ${
                      selectedCategory === cat
                        ? 'bg-[#007FA2] dark:bg-[#0A85B1] text-white border-transparent shadow-sm'
                        : 'bg-[var(--canvas)] text-[var(--text-muted)] hover:text-[var(--text-primary)] border-[var(--border)] hover:border-[var(--accent)]/60'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Empty Filter Fallback */}
          {filteredItems.length === 0 && (
            <div className="p-10 rounded-3xl bg-[var(--surface)] border border-[var(--border)] text-center space-y-4">
              <p className="text-sm sm:text-base font-medium text-[var(--text-primary)]">
                No releases match both &ldquo;{selectedAudience}&rdquo; and &ldquo;{selectedCategory}&rdquo;.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#007FA2] hover:bg-[#0A6E8F] text-white text-xs font-mono font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Show All Releases</span>
              </button>
            </div>
          )}

          {/* Featured Spotlight: Directors' Annual Company Letter */}
          {featuredLetter && (
            <article
              id={featuredLetter.id}
              className="scroll-mt-24 relative rounded-2xl sm:rounded-3xl bg-[var(--surface)] border-2 border-[#007FA2]/45 dark:border-[#38BDF8]/40 shadow-2xl overflow-hidden transition-all"
            >
              <StarWatermark size={420} position="bottom-right" variant="blue" opacity={0.03} rotate={-10} />

              {/* Executive Letterhead Top Banner */}
              <div className="px-4 sm:px-8 lg:px-10 py-3 sm:py-4 bg-gradient-to-r from-[#007FA2]/12 via-[#0A85B1]/8 to-transparent border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-2 sm:gap-3 relative z-10">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#007FA2] dark:bg-[#0A85B1] text-white text-[11px] font-mono font-bold uppercase tracking-wider shadow-sm">
                    <Sparkles className="w-3 h-3" />
                    <span>Featured Executive Letter</span>
                  </span>
                  <span className="text-xs font-mono text-[var(--text-muted)]">
                    Ref: <strong className="text-[var(--text-primary)]">{featuredLetter.referenceNo}</strong>
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--text-primary)]">
                  <Calendar className="w-3.5 h-3.5 text-[#007FA2] dark:text-[#38BDF8]" />
                  <span>{featuredLetter.date}</span>
                </span>
              </div>

              <div className="p-4 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 relative z-10">
                {/* Main Narrative Column */}
                <div className="lg:col-span-7 space-y-3.5 sm:space-y-5">
                  <AudiencePillList audiences={featuredLetter.audiences} />

                  <h3 className="text-xl sm:text-3xl font-extrabold text-[var(--text-primary)] font-display tracking-tight leading-snug">
                    <button
                      type="button"
                      onClick={() => setActiveRelease(featuredLetter)}
                      className="text-left hover:text-[var(--accent)] transition-colors cursor-pointer"
                    >
                      {featuredLetter.title}
                    </button>
                  </h3>

                  <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                    {featuredLetter.summary}
                  </p>

                  {featuredLetter.pullQuote && (
                    <blockquote className="p-4 sm:p-5 rounded-2xl bg-[var(--canvas)] border-l-4 border-[#007FA2] dark:border-[#38BDF8] text-sm sm:text-base font-medium italic text-[var(--text-primary)] leading-relaxed">
                      &ldquo;{featuredLetter.pullQuote}&rdquo;
                    </blockquote>
                  )}

                  {featuredLetter.keyTakeaways && (
                    <div className="flex flex-wrap gap-2">
                      {featuredLetter.keyTakeaways.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border)] text-[11px] font-mono text-[var(--text-primary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveRelease(featuredLetter)}
                      className="btn-offset inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-white bg-[#007FA2] hover:bg-[#0A6E8F] dark:bg-[#0A85B1] dark:hover:bg-[#0EA5E9] shadow-md cursor-pointer"
                    >
                      <span>Read Full Annual Letter</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    {featuredLetter.actionLink && (
                      <Link
                        href={featuredLetter.actionLink.href}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold text-[var(--text-primary)] bg-[var(--surface-elevated)] hover:border-[var(--accent)] border border-[var(--border)] transition-all"
                      >
                        <span>{featuredLetter.actionLink.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent)]" />
                      </Link>
                    )}
                  </div>
                </div>

                {/* Right Governance & Signatories Box */}
                <div className="lg:col-span-5 flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-[var(--canvas)] border border-[var(--border)] space-y-5">
                  <div className="space-y-3">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#007FA2] dark:text-[#38BDF8]">
                      Opening Letter Excerpt
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                      {featuredLetter.content[1]}
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                      {featuredLetter.content[2]}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--border)] space-y-2.5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                      Signed &amp; Issued By Corporate Leadership
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                      {COMPANY.leadership.map((leader) => (
                        <div
                          key={leader.name}
                          className="px-3.5 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)]"
                        >
                          <div className="text-xs font-bold text-[var(--text-primary)]">
                            {leader.name}
                          </div>
                          <div className="text-[11px] font-mono text-[#007FA2] dark:text-[#38BDF8]">
                            {leader.role}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Balanced Releases Cards Grid */}
          {standardReleases.length > 0 && (
            <div className={`grid ${gridColsClass} gap-4 sm:gap-7`}>
              {standardReleases.map((item) => (
                <article
                  key={item.id}
                  id={item.id}
                  className="scroll-mt-24 rounded-2xl sm:rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-lg p-4 sm:p-7 flex flex-col justify-between gap-4 sm:gap-5"
                >
                  <div className="space-y-4">
                    {/* Header Row: Category & Reference Number */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
                      <span className="px-2.5 py-1 rounded-full bg-[#007FA2]/10 dark:bg-[#38BDF8]/10 border border-[#007FA2]/25 dark:border-[#38BDF8]/25 text-[10px] font-mono font-bold uppercase tracking-wider text-[#007FA2] dark:text-[#38BDF8]">
                        {item.category}
                      </span>
                      <span className="text-[11px] font-mono text-[var(--text-muted)]">
                        {item.referenceNo}
                      </span>
                    </div>

                    {/* Audience Classification Labels */}
                    <AudiencePillList audiences={item.audiences} />

                    {/* Date */}
                    <div className="flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)]">
                      <Calendar className="w-3.5 h-3.5 text-[var(--accent)]" />
                      <span>{item.date}</span>
                    </div>

                    {/* Headline */}
                    <h3 className="text-lg sm:text-xl font-extrabold text-[var(--text-primary)] font-display tracking-tight leading-snug">
                      <button
                        type="button"
                        onClick={() => setActiveRelease(item)}
                        className="text-left hover:text-[var(--accent)] transition-colors cursor-pointer"
                      >
                        {item.title}
                      </button>
                    </h3>

                    {/* Complete Summary */}
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                      {item.summary}
                    </p>

                    {/* Key Highlights */}
                    {item.keyTakeaways && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.keyTakeaways.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-lg bg-[var(--canvas)] border border-[var(--border)] text-[10px] font-mono text-[var(--text-primary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Card Actions Footer */}
                  <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveRelease(item)}
                      className="group/read inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--accent)] hover:underline cursor-pointer"
                    >
                      <span>Read Release</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/read:translate-x-0.5" />
                    </button>

                    <div className="flex flex-wrap items-center gap-3">
                      {item.externalLink && (
                        <a
                          href={item.externalLink.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-[#007FA2] dark:text-[#38BDF8] hover:underline"
                        >
                          <span>{item.externalLink.label}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                      {item.actionLink && (
                        <ReleaseActionLink
                          href={item.actionLink.href}
                          label={item.actionLink.label}
                          className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
                        >
                          <span>{item.actionLink.label}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </ReleaseActionLink>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* 3. Official Credentials & Press / Stakeholder Contacts Band */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 pt-2">
            {/* Statutory Recognition Panel */}
            <div className="lg:col-span-7 p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-[var(--surface)] border border-[var(--border)] flex flex-col xl:flex-row xl:items-center justify-between gap-4 sm:gap-6">
              <div className="space-y-2 max-w-md">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#007FA2] dark:text-[#38BDF8]">
                  <Building2 className="w-4 h-4" />
                  <span>Registered Corporate Identity</span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[var(--text-primary)] font-display">
                  {COMPANY.legalName}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  Registered HQ: {COMPANY.registeredAddress}
                </p>
                <Link
                  href="/about/#verified-standards"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--accent)] hover:underline pt-1"
                >
                  <span>Inspect Official Recognition</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="flex flex-wrap items-center justify-start sm:justify-start xl:justify-end gap-3 sm:gap-5">
                <div className="dark:bg-white/95 dark:px-2.5 sm:dark:px-3 dark:py-1.5 dark:rounded-xl">
                  <div className="relative h-11 w-32 sm:h-14 sm:w-44">
                    <Image
                      src={getAssetUrl('/images/dpiit-official-transparent.png')}
                      alt="DPIIT #StartupIndia Recognized"
                      fill
                      sizes="176px"
                      className="object-contain object-center"
                    />
                  </div>
                </div>
                <div className="h-9 sm:h-10 w-px bg-[var(--border)]" />
                <div className="dark:bg-white/95 dark:px-2.5 sm:dark:px-3 dark:py-1.5 dark:rounded-xl">
                  <div className="relative h-11 w-28 sm:h-14 sm:w-36">
                    <Image
                      src={getAssetUrl('/images/msme-black-transparent.png')}
                      alt="Ministry of MSME Registered"
                      fill
                      sizes="144px"
                      className="object-contain object-center"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Press, Stakeholder & Team Relations Desk */}
            <div className="lg:col-span-5 p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-[var(--surface)] border border-[var(--border)] flex flex-col justify-between gap-3 sm:gap-4">
              <div className="space-y-2">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#007FA2] dark:text-[#38BDF8]">
                  Media, Partner &amp; Stakeholder Desk
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  For official statements, vendor verification, or leadership briefings, contact our Directors&apos; office directly.
                </p>
              </div>

              <div className="space-y-2 text-xs font-mono">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#007FA2] dark:text-[#38BDF8]" />
                  <span>{COMPANY.email}</span>
                </a>
                <a
                  href={`tel:${COMPANY.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#007FA2] dark:text-[#38BDF8]" />
                  <span>{COMPANY.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Clean Release & Annual Letter Reader Modal */}
      {activeRelease && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="release-modal-title"
          onClick={() => setActiveRelease(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-[var(--surface)] text-[var(--text-primary)] border border-[var(--border)] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Letterhead Top Bar */}
            <div className="px-4 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#007FA2]/15 via-[#0A85B1]/10 to-transparent border-b border-[var(--border)] flex items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
                <span className="px-2.5 py-1 rounded-full bg-[#007FA2] text-white font-bold">
                  {activeRelease.category}
                </span>
                <span className="text-[var(--text-muted)]">
                  Ref: <strong className="text-[var(--text-primary)]">{activeRelease.referenceNo}</strong>
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveRelease(null)}
                aria-label="Close release reader"
                className="p-2 rounded-xl bg-[var(--canvas)] hover:bg-[#007FA2] text-[var(--text-primary)] hover:text-white border border-[var(--border)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-9 space-y-4 sm:space-y-6">
              <div className="space-y-3 border-b border-[var(--border)] pb-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <AudiencePillList audiences={activeRelease.audiences} />
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)]">
                    <Calendar className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>{activeRelease.date}</span>
                  </span>
                </div>

                <h2
                  id="release-modal-title"
                  className="text-xl sm:text-3xl font-extrabold font-display tracking-tight leading-snug text-[var(--text-primary)]"
                >
                  {activeRelease.title}
                </h2>

                <div className="text-xs font-mono text-[var(--text-muted)]">
                  Issued by:{' '}
                  <strong className="text-[var(--text-primary)]">{activeRelease.issuedBy}</strong>
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-[var(--canvas)] border border-[var(--border)] text-sm sm:text-base font-medium text-[var(--text-primary)] leading-relaxed">
                {activeRelease.summary}
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                {activeRelease.content.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-5 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {prevRelease && (
                    <button
                      type="button"
                      onClick={() => setActiveRelease(prevRelease)}
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[var(--surface-elevated)] hover:border-[var(--accent)] border border-[var(--border)] text-xs font-mono font-bold cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>Previous</span>
                    </button>
                  )}
                  {nextRelease && (
                    <button
                      type="button"
                      onClick={() => setActiveRelease(nextRelease)}
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[var(--surface-elevated)] hover:border-[var(--accent)] border border-[var(--border)] text-xs font-mono font-bold cursor-pointer"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--surface-elevated)] hover:border-[var(--accent)] border border-[var(--border)] text-xs font-mono font-bold text-[var(--text-primary)] cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>Print Letter</span>
                  </button>

                  {activeRelease.externalLink && (
                    <a
                      href={activeRelease.externalLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--surface-elevated)] hover:border-[var(--accent)] border border-[var(--border)] text-xs font-mono font-bold text-[#007FA2] dark:text-[#38BDF8]"
                    >
                      <span>{activeRelease.externalLink.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {activeRelease.actionLink && (
                    <ReleaseActionLink
                      href={activeRelease.actionLink.href}
                      label={activeRelease.actionLink.label}
                      className="btn-offset inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-[#007FA2] hover:bg-[#0A6E8F] dark:bg-[#0A85B1] dark:hover:bg-[#0EA5E9] text-white"
                    >
                      <span>{activeRelease.actionLink.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </ReleaseActionLink>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
