import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarClock,
  CheckCircle2,
  Layers,
  MapPin,
  Quote,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { PORTFOLIO_CASE_STUDIES } from '@/data/portfolioCases';
import { getAssetUrl } from '@/utils/assets';
import { StarWatermark } from '@/components/StarEmblem';
import { StaggeredText } from '@/components/design-system/KineticTypography';
import {
  CaseStudyExternalLinks,
  ClientLogoBadge,
  InteractiveCaseVisual,
} from '@/components/portfolio/PortfolioShared';
import FinalCTA from '@/components/FinalCTA';

interface PageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return PORTFOLIO_CASE_STUDIES.map((study) => ({
    slug: study.slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const study = PORTFOLIO_CASE_STUDIES.find((c) => c.slug === params.slug);

  if (!study) {
    return {
      title: 'Case Study Not Found — Tech22Blocks',
    };
  }

  return {
    title: `${study.client}: ${study.headline} — Case Study | Tech22Blocks`,
    description: study.shortDesc,
  };
}

export default function PortfolioCaseDetailPage({ params }: PageProps) {
  const study = PORTFOLIO_CASE_STUDIES.find((c) => c.slug === params.slug);

  if (!study) {
    notFound();
  }

  const relatedStudies = PORTFOLIO_CASE_STUDIES.filter(
    (item) => item.slug !== study.slug
  );

  const metadataItems = [
    { label: 'Client', value: study.client, icon: Building2 },
    { label: 'Location', value: study.location, icon: MapPin },
    { label: 'Timeline', value: study.timeline, icon: CalendarClock },
    { label: 'Discipline', value: study.serviceType, icon: Layers, href: study.serviceHref },
  ];

  return (
    <div className="bg-[var(--canvas)] text-[var(--text-primary)] transition-colors duration-200">
      {/* 1. Case Study Hero Section */}
      <section className="relative pt-24 pb-8 sm:pt-28 sm:pb-16 lg:py-24 bg-[var(--surface)] border-b border-[var(--border)] overflow-hidden">
        <StarWatermark size={620} position="top-right" variant="blue" opacity={0.03} rotate={15} />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute top-1/4 left-1/4 w-[480px] h-[360px] bg-[var(--accent)]/[0.07] rounded-full blur-[140px] pointer-events-none transform-gpu"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-5 sm:space-y-8">
          {/* Breadcrumb & Back Link */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/portfolio/"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--canvas)] hover:bg-[var(--surface-elevated)] border border-[var(--border)] hover:border-[var(--accent)] text-xs font-mono font-bold text-[var(--text-primary)] transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>All Portfolio Case Studies</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
              <span className="px-2.5 py-1 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/25 text-[var(--accent)] font-bold uppercase tracking-wider">
                Case {study.id}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[var(--canvas)] border border-[var(--border)] text-[var(--text-muted)] uppercase tracking-wider">
                {study.category}
              </span>
            </div>
          </div>

          {/* 12-Col Hero Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <ClientLogoBadge study={study} size="lg" />
                {study.founderOrEntity && (
                  <span className="text-xs font-mono text-[var(--text-muted)] px-3 py-1.5 rounded-xl bg-[var(--canvas)] border border-[var(--border)]">
                    {study.founderOrEntity}
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] text-[var(--text-primary)] font-display">
                <StaggeredText text={study.headline} />
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-[var(--text-muted)] leading-relaxed max-w-2xl">
                {study.shortDesc}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <CaseStudyExternalLinks study={study} />
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-primary)] bg-[var(--surface-elevated)] hover:bg-[var(--canvas)] border border-[var(--border)] hover:border-[var(--accent)] transition-all"
                >
                  <span>Build Similar System</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--accent)]" />
                </Link>
              </div>
            </div>

            {/* Right Column: Company Showcase Image */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-[var(--canvas)] border border-[var(--border)] p-2.5 shadow-2xl overflow-hidden">
                <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden bg-slate-950">
                  <Image
                    src={getAssetUrl(study.coverImage)}
                    alt={`${study.client} production showcase`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent"
                  />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 text-white">
                    <span className="text-[11px] font-mono font-semibold leading-snug px-2.5 py-1 rounded-lg bg-slate-950/75 backdrop-blur-md border border-white/15">
                      {study.industry}
                    </span>
                    {study.secondaryImage && (
                      <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-white border border-white/25 shadow-md flex-shrink-0">
                        <Image
                          src={getAssetUrl(study.secondaryImage)}
                          alt={`${study.client} highlight`}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Project Metadata Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 pt-4 border-t border-[var(--border)]">
            {metadataItems.map((meta) => {
              const Icon = meta.icon;
              return (
                <div
                  key={meta.label}
                  className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-[var(--canvas)] border border-[var(--border)] flex items-start gap-2.5 sm:gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-[var(--accent)]/10 text-[var(--accent)] flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                      {meta.label}
                    </div>
                    {meta.href ? (
                      <Link
                        href={meta.href}
                        className="text-xs sm:text-sm font-bold text-[var(--accent)] hover:underline block leading-snug break-words mt-0.5"
                      >
                        {meta.value}
                      </Link>
                    ) : (
                      <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] leading-snug break-words mt-0.5">
                        {meta.value}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Measured Impact KPIs */}
      <section className="py-8 sm:py-12 bg-[var(--canvas)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-6">
            {study.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-4 sm:p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)] space-y-1 sm:space-y-1.5 shadow-sm"
              >
                <div className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  {metric.label}
                </div>
                <div className="text-xl sm:text-3xl font-extrabold font-mono text-[var(--accent)]">
                  {metric.value}
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {metric.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Live Proof + Challenge & Tech Stack */}
      <section className="py-8 sm:py-12 lg:py-14 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
          {/* Interactive Proof Stage & Testimonial */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[var(--accent)]">
                Interactive Showcase
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[var(--text-primary)] mt-1">
                Live Architecture &amp; Result Inspection
              </h2>
            </div>

            <InteractiveCaseVisual study={study} />

            {study.testimonial && (
              <div className="p-5 sm:p-6 rounded-2xl bg-[var(--accent)]/[0.06] border border-[var(--accent)]/25 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--accent)] uppercase tracking-wider">
                  <Quote className="w-4 h-4" />
                  <span>Verified Founder Testimonial</span>
                </div>
                <p className="text-sm sm:text-base italic text-[var(--text-primary)] leading-relaxed">
                  &ldquo;{study.testimonial.quote}&rdquo;
                </p>
                <div className="text-xs font-bold text-[var(--text-muted)] font-mono">
                  &mdash; {study.testimonial.author}, {study.testimonial.role}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Challenge + Technologies + Service Mapping */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6">
            <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-[var(--canvas)] border border-[var(--border)] space-y-2.5 sm:space-y-3 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-500">
                <ShieldCheck className="w-4 h-4" />
                <span>The Challenge</span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold font-display text-[var(--text-primary)]">
                Business &amp; Engineering Problem Solved
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                {study.challenge}
              </p>
            </div>

            <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-[var(--canvas)] border border-[var(--border)] space-y-3.5 sm:space-y-4 shadow-sm">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--accent)]">
                Stack &amp; Capabilities Deployed
              </div>
              <div className="flex flex-wrap gap-2">
                {study.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)] text-xs font-mono text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="pt-3 border-t border-[var(--border)]">
                <Link
                  href={study.serviceHref}
                  className="inline-flex items-center justify-between w-full px-4 py-3 rounded-2xl bg-[var(--surface)] hover:bg-[var(--accent)]/10 border border-[var(--border)] hover:border-[var(--accent)] transition-all group"
                >
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                      Core Service Practice
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                      {study.serviceType}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--accent)]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Execution Phases, Before/After Transformation & Company Visual Gallery */}
      <section className="py-8 sm:py-12 lg:py-14 bg-[var(--canvas)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
          {/* Solution Execution Phases */}
          <div className="space-y-4 sm:space-y-6">
            <div className="max-w-2xl">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[var(--accent)]">
                Strategy &amp; Execution
              </span>
              <h2 className="text-xl sm:text-3xl font-extrabold font-display text-[var(--text-primary)] mt-1">
                How We Engineered &amp; Shipped It
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {study.solutionPhases.map((phase, idx) => (
                <div
                  key={phase.title}
                  className="p-4 sm:p-7 rounded-2xl sm:rounded-3xl bg-[var(--surface)] border border-[var(--border)] space-y-3 sm:space-y-4 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[var(--accent)]">
                      <TrendingUp className="w-4 h-4" />
                      <span>{phase.title}</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-[var(--text-muted)]">
                      0{idx + 1}
                    </span>
                  </div>
                  <ul className="space-y-3">
                    {phase.points.map((pt, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-muted)] leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Before / After Comparison Table when present */}
          {study.beforeAfter && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-3xl bg-amber-500/[0.06] border border-amber-500/25 space-y-3">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-amber-500">
                  {study.beforeAfter.beforeLabel}
                </div>
                <ul className="space-y-2 text-sm text-[var(--text-muted)]">
                  {study.beforeAfter.beforeItems.map((b) => (
                    <li key={b}>&bull; {b}</li>
                  ))}
                </ul>
              </div>
              <div className="p-6 rounded-3xl bg-emerald-500/[0.08] border border-emerald-500/30 space-y-3">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-500">
                  {study.beforeAfter.afterLabel}
                </div>
                <ul className="space-y-2 text-sm text-[var(--text-primary)] font-medium">
                  {study.beforeAfter.afterItems.map((a) => (
                    <li key={a} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Company Visuals & Verified Proof Screenshots Gallery */}
          {study.proofGallery && study.proofGallery.length > 0 && (
            <div className="space-y-6">
              <div className="max-w-2xl">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[var(--accent)]">
                  Visual Documentation
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[var(--text-primary)] mt-1">
                  Company Visuals &amp; Verified Proof
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {study.proofGallery.map((item) => (
                  <figure
                    key={item.label}
                    className="rounded-3xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden shadow-md flex flex-col"
                  >
                    <div
                      className={`relative aspect-[16/10] w-full border-b border-[var(--border)] ${
                        item.fit === 'contain' ? 'bg-white' : 'bg-slate-950'
                      }`}
                    >
                      <Image
                        src={getAssetUrl(item.src)}
                        alt={`${study.client} — ${item.label}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className={
                          item.fit === 'contain'
                            ? 'object-contain object-center p-2'
                            : 'object-cover object-top'
                        }
                      />
                    </div>
                    <figcaption className="p-5 space-y-1">
                      <div className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--accent)]">
                        {item.label}
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                        {item.caption}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. Similar / Other Case Studies Navigation Strip */}
      <section className="py-8 sm:py-16 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[var(--accent)]">
                More Verified Work
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[var(--text-primary)] mt-1">
                Explore Other Client Case Studies
              </h2>
            </div>
            <Link
              href="/portfolio/"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[var(--accent)] hover:underline"
            >
              <span>All Case Studies</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedStudies.map((other) => (
              <Link
                key={other.slug}
                href={`/portfolio/${other.slug}/`}
                className="group rounded-2xl bg-[var(--canvas)] border border-[var(--border)] hover:border-[var(--accent)] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-xl"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full bg-slate-950 overflow-hidden border-b border-[var(--border)]">
                    <Image
                      src={getAssetUrl(other.coverImage)}
                      alt={other.client}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--accent)]">
                        {other.category}
                      </span>
                      <span className="text-[10px] font-mono text-[var(--text-muted)]">
                        Case {other.id}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors font-display leading-snug">
                      {other.client}: {other.headline}
                    </h3>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between text-xs font-mono font-bold text-[var(--accent)]">
                  <span>{other.metrics[0]?.value}</span>
                  <span className="inline-flex items-center gap-1">
                    <span>Open</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
