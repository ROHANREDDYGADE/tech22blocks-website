'use client';

import React, { useState } from 'react';
import {
  Cpu,
  Eye,
  Wrench,
  Target,
  GitBranch,
  Zap,
  ShieldCheck,
  FileCode2,
  ChevronDown,
} from 'lucide-react';
import { StarWatermark } from '@/components/StarEmblem';

interface WhyPillar {
  num: string;
  category: string;
  title: string;
  description: string;
  proofBadge: string;
  proofIcon: React.ElementType;
  metricValue: string;
  metricLabel: string;
  secondaryProof: string;
  icon: React.ElementType;
}

const WHY_POINTS: WhyPillar[] = [
  {
    num: '01',
    category: 'Engineering Craft',
    title: 'Product-Grade Engineering',
    description:
      'We bring the same architectural discipline, automated test coverage, and sub-second performance standards built for our in-house AI platforms (like VoiSage AI) directly into every client platform.',
    proofBadge: 'Sub-100ms Target',
    proofIcon: Zap,
    metricValue: '< 100ms',
    metricLabel: 'Edge Response Budget',
    secondaryProof: 'VoiSage AI Production Standards',
    icon: Cpu,
  },
  {
    num: '02',
    category: 'Visibility & Trust',
    title: 'Transparent Development',
    description:
      'Work inside shared Git repositories from day one — with live sprint commits, staging previews, clear architectural docs, and zero black-box status reports.',
    proofBadge: 'Git Ownership',
    proofIcon: GitBranch,
    metricValue: 'Day 01',
    metricLabel: 'Shared Repo Visibility',
    secondaryProof: 'Direct Sprint & PR Access',
    icon: Eye,
  },
  {
    num: '03',
    category: 'Pragmatism',
    title: 'Practical Problem Solving',
    description:
      'Founder-led senior architects write clean, maintainable systems engineered to solve real operational bottlenecks — never passed off to anonymous third-party subcontractors.',
    proofBadge: 'Zero Outsourcing',
    proofIcon: ShieldCheck,
    metricValue: '100%',
    metricLabel: 'In-House Core Engineering',
    secondaryProof: 'Direct Founder & Architect Collaboration',
    icon: Wrench,
  },
  {
    num: '04',
    category: 'Enduring Stewardship',
    title: 'Long-Term Partnerships',
    description:
      'Every engagement concludes with complete source ownership, infrastructure credentials, CI/CD pipelines, and statutory handover backed by RRK Software Technologies Private Limited.',
    proofBadge: 'Full IP Handover',
    proofIcon: FileCode2,
    metricValue: '100% IP',
    metricLabel: 'Statutory Asset Transfer',
    secondaryProof: 'Multi-Year SLA & Roadmap Support',
    icon: Target,
  },
];

export default function WhyTech22Blocks() {
  const [mobileOpen, setMobileOpen] = useState<number | null>(0);

  return (
    <section
      className="relative py-10 sm:py-14 lg:py-16 bg-[var(--canvas)] text-[var(--text-primary)] border-t border-[var(--border)] overflow-hidden transition-colors duration-200"
      aria-labelledby="why-heading"
    >
      {/* Ambient Volumetric Flare */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute top-1/2 -right-40 w-[600px] h-[600px] bg-[var(--accent)]/[0.04] rounded-full blur-[140px] pointer-events-none transform-gpu"
      />

      <StarWatermark size={680} position="top-right" variant="white" opacity={0.02} rotate={25} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-6 sm:mb-10">
          <div className="mb-2 sm:mb-3">
            <span className="heading-focus-underline text-xs sm:text-base font-bold uppercase tracking-wider font-mono text-[var(--accent)]">
              Why Tech22Blocks
            </span>
          </div>

          <h2
            id="why-heading"
            className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-[-0.03em] leading-tight"
          >
            Engineering built on <span className="text-[var(--accent)]">ownership</span> and accountability.
          </h2>
          <p className="mt-2.5 sm:mt-4 text-sm sm:text-base lg:text-lg text-[var(--text-muted)] leading-relaxed font-normal">
            Four verifiable engineering guarantees behind every system we architect and hand over.
          </p>
        </div>

        {/* DESKTOP & MOBILE DESKTOP-MODE: 2x2 Cards on md, 4 Uniform Cards in 1 Row on lg+ */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {WHY_POINTS.map((point) => {
            const Icon = point.icon;
            const ProofIcon = point.proofIcon;

            return (
              <div
                key={point.num}
                className="relative rounded-[22px] bg-[var(--surface)] border border-[var(--border)] p-6 xl:p-7 flex flex-col justify-between shadow-[var(--shadow-card)] overflow-hidden"
              >
                {/* Slight Colored Top Edge Bar & Subtle Top Corner Tint */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[var(--accent)] via-sky-400 to-transparent opacity-80"
                />
                <div
                  aria-hidden="true"
                  className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-gradient-to-bl from-[var(--accent)]/12 via-sky-500/5 to-transparent blur-2xl pointer-events-none"
                />

                <div className="relative z-10 space-y-4">
                  {/* Top Bar: Static Icon + Pillar Number */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-11 h-11 rounded-xl bg-[var(--accent)]/10 border border-[var(--border)] flex items-center justify-center text-[var(--accent)]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-[var(--text-muted)]">
                      {point.num}
                    </span>
                  </div>

                  {/* Clean Metadata Tag + Category + Title */}
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[var(--accent)] mb-1.5">
                      <ProofIcon className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{point.proofBadge}</span>
                    </div>
                    <h3 className="text-lg xl:text-[19px] font-extrabold text-[var(--text-primary)] font-display leading-snug">
                      {point.title}
                    </h3>
                  </div>

                  {/* Narrative Body */}
                  <p className="text-[13px] xl:text-sm text-[var(--text-muted)] leading-relaxed font-normal">
                    {point.description}
                  </p>
                </div>

                {/* Clean Metric Footer */}
                <div className="relative z-10 pt-4 mt-5 border-t border-[var(--border)] flex items-baseline justify-between gap-2">
                  <span className="text-base font-extrabold font-display text-[var(--text-primary)] tracking-tight">
                    {point.metricValue}
                  </span>
                  <span className="text-[11px] font-mono text-[var(--text-muted)] text-right">
                    {point.metricLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* MOBILE: Clean Tap Accordion (< md) */}
        <div className="md:hidden space-y-3">
          {WHY_POINTS.map((point, idx) => {
            const Icon = point.icon;
            const ProofIcon = point.proofIcon;
            const isExpanded = mobileOpen === idx;

            return (
              <div
                key={point.num}
                className="relative rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-[var(--shadow-card)] overflow-hidden"
              >
                {/* Matching Top Colored Accent Edge & Subtle Tint */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[var(--accent)] via-sky-400 to-transparent opacity-80"
                />
                <div
                  aria-hidden="true"
                  className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-gradient-to-bl from-[var(--accent)]/12 via-sky-500/5 to-transparent blur-xl pointer-events-none"
                />

                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setMobileOpen(isExpanded ? null : idx)}
                  className="relative z-10 w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[var(--accent)]/10 border border-[var(--border)] flex items-center justify-center text-[var(--accent)] flex-shrink-0">
                      <Icon className="w-[18px] h-[18px]" />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-mono font-bold text-[var(--text-muted)]">
                          {point.num}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[var(--accent)]">
                          <ProofIcon className="w-3 h-3 flex-shrink-0" />
                          <span>{point.proofBadge}</span>
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-extrabold text-[var(--text-primary)] font-display leading-snug mt-0.5">
                        {point.title}
                      </h3>
                    </div>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border transition-transform duration-300 ${
                      isExpanded
                        ? 'rotate-180 bg-[var(--accent)]/10 border-[var(--accent)]/35 text-[var(--accent)]'
                        : 'border-[var(--border)] text-[var(--text-muted)]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Hardware-Accelerated Grid Row Accordion */}
                <div
                  className={`relative z-10 grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 border-t border-[var(--border)]/70 space-y-3">
                      <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed pt-2">
                        {point.description}
                      </p>

                      <div className="pt-2.5 border-t border-[var(--border)]/70 flex items-baseline justify-between gap-2">
                        <span className="text-sm font-extrabold font-display text-[var(--text-primary)] tracking-tight">
                          {point.metricValue}
                        </span>
                        <span className="text-[11px] font-mono text-[var(--text-muted)] text-right">
                          {point.metricLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
