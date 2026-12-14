import React from 'react';
import type { Metadata } from 'next';
import PortfolioPreview from '@/components/PortfolioPreview';
import PortfolioHeroVisual from '@/components/portfolio/PortfolioHeroVisual';
import { ClientLogoImage } from '@/components/portfolio/PortfolioShared';
import FinalCTA from '@/components/FinalCTA';
import { ArrowDownRight, ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { StarWatermark } from '@/components/StarEmblem';
import { StaggeredText } from '@/components/design-system/KineticTypography';
import { PORTFOLIO_CASE_STUDIES } from '@/data/portfolioCases';

export const metadata: Metadata = {
  title: 'Portfolio & Client Case Studies — Tech22Blocks',
  description:
    'Explore shipped client websites, e-commerce storefronts, mobile applications, technical SEO transformations, website trust improvements, and AI search case studies by Tech22Blocks (Aparna Nursing Home, Saveiy App, DogIndeed, Bare Boho Living, Taazafal).',
};

export default function PortfolioPage() {
  return (
    <div className="bg-[var(--canvas)] text-[var(--text-primary)] transition-colors duration-200">
      {/* Hero Banner matching Tech22Blocks Design Language */}
      <section className="relative pt-24 pb-8 sm:pt-28 sm:pb-20 lg:py-28 bg-[var(--surface)] text-[var(--text-primary)] overflow-hidden border-b border-[var(--border)] transition-colors duration-200">
        <StarWatermark size={650} position="top-right" variant="blue" opacity={0.03} rotate={15} />
        <div className="hidden sm:block absolute top-1/4 left-1/4 w-[500px] h-[400px] bg-[var(--accent)]/[0.07] rounded-full blur-[140px] pointer-events-none transform-gpu" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="mb-3 sm:mb-4">
                <span className="ms-lh-kicker">
                  <i aria-hidden="true" />
                  Shipped Production Platforms · Mobile Apps · SEO &amp; GEO
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-[var(--text-primary)] font-display">
                <StaggeredText text="Our Work Speaks" />{' '}
                <StaggeredText text="for Itself." isShimmer />
              </h1>

              <p className="mt-3 sm:mt-6 text-sm sm:text-lg lg:text-xl text-[var(--text-muted)] font-normal leading-relaxed max-w-2xl">
                From regional specialty hospitals and Play Store fintech apps to 90-day Google branded search turnarounds and #1 AI GEO recommendations — inspect every client build and measured outcome.
              </p>

              <div className="pt-4 sm:pt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-4">
                <a
                  href="#client-case-studies"
                  className="btn-offset inline-flex items-center justify-center px-6 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-all shadow-lg shadow-[var(--accent)]/20 gap-2"
                >
                  <span>Explore Client Case Studies</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <Link
                  href="/contact/"
                  className="inline-flex items-center justify-center px-6 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm font-mono font-semibold uppercase tracking-wider text-[var(--text-primary)] bg-[var(--surface-elevated)] hover:bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] transition-all gap-2"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="w-4 h-4 text-[var(--accent)]" />
                </Link>
              </div>
            </div>

            {/* Right Column: Auto-Cycling Interactive Client Card + Floating Frosted Badges */}
            <div className="lg:col-span-5">
              <PortfolioHeroVisual />
            </div>
          </div>

          {/* Client Trust Logo Strip (Clickable Quick Jump) */}
          <div className="mt-7 sm:mt-14 pt-6 sm:pt-8 border-t border-[var(--border)]">
            <div className="flex items-center justify-between gap-4 mb-3 sm:mb-4">
              <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-widest text-[var(--accent)] flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                <span>Featured Client Deployments — Tap Partner To Inspect</span>
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-6 lg:grid-cols-5 gap-2.5 sm:gap-4">
              {PORTFOLIO_CASE_STUDIES.map((cs, idx) => {
                const isLastOddMobile =
                  PORTFOLIO_CASE_STUDIES.length % 2 === 1 && idx === PORTFOLIO_CASE_STUDIES.length - 1;
                const tabletSpan =
                  PORTFOLIO_CASE_STUDIES.length === 5
                    ? idx >= 3
                      ? 'sm:col-span-3 lg:col-span-1'
                      : 'sm:col-span-2 lg:col-span-1'
                    : 'lg:col-span-1';

                return (
                <Link
                  key={cs.slug}
                  href={`/portfolio/${cs.slug}/`}
                  className={`group p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-[var(--canvas)] border border-[var(--border)] hover:border-[var(--accent)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-2 sm:gap-3 ${
                    isLastOddMobile ? 'col-span-2' : ''
                  } ${tabletSpan}`}
                >
                  <div
                    className={`h-12 sm:h-[72px] flex items-center justify-start px-2.5 sm:px-3.5 rounded-lg sm:rounded-xl ${
                      cs.logoNeedsLightPill
                        ? 'bg-white/95 border border-slate-200/80 shadow-sm'
                        : 'bg-[var(--surface)]/70'
                    }`}
                  >
                    <div className="relative h-8 sm:h-12 w-full">
                      <ClientLogoImage study={cs} sizes="220px" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                    <span className="text-[11px] sm:text-xs font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors leading-snug">
                      {cs.client}
                    </span>
                    <span className="hidden sm:inline text-[10px] font-mono text-[var(--text-muted)] uppercase flex-shrink-0">
                      {cs.category.split(' ')[0]}
                    </span>
                  </div>
                </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Redesigned Client Portfolio Showcase */}
      <PortfolioPreview />

      {/* Final Call to Action */}
      <FinalCTA />
    </div>
  );
}
