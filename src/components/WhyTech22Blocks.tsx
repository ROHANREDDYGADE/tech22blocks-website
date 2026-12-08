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
import { SectionBackground } from '@/components/design-system/SectionDecorations';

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
      'Every engagement concludes with complete source ownership, infrastructure credentials, CI/CD pipelines, and statutory handover backed by RRK Software Technologies Pvt. Ltd.',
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
      {/* Angle Image Corner Accent */}
      <SectionBackground type="angle-corner" position="bottom-right" opacity="opacity-70 dark:opacity-25" />

      {/* Ambient Volumetric Flare */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute top-1/2 -right-40 w-[600px] h-[600px] bg-[var(--accent)]/[0.04] rounded-full blur-[140px] pointer-events-none transform-gpu"
      />

      <StarWatermark size={680} position="top-right" variant="white" opacity={0.02} rotate={25} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header + Sharp Proof Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 sm:mb-10">
          <div className="max-w-2xl">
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

          {/* Mobile Proof Selector Strip (< lg switches accordion step) & Desktop Guarantee Pills */}
          <div className="flex flex-wrap gap-2 lg:hidden" role="tablist" aria-label="Engineering Guarantees">
            {WHY_POINTS.map((point, idx) => {
              const ProofIcon = point.proofIcon;
              const isSelected = mobileOpen === idx;
              return (
                <button
                  key={point.num}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setMobileOpen(idx)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono font-semibold border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-sm'
                      : 'bg-[var(--surface)] text-[var(--text-muted)] border-[var(--border)] hover:border-[var(--accent)]/50 hover:text-[var(--text-primary)]'
                  }`}
                >
                  <ProofIcon className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{point.proofBadge}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* DESKTOP: 4 Uniform Horizontal Cards in 1 Row (lg+) */}
        <div className="hidden lg:grid lg:grid-cols-4 gap-5 items-stretch">
          {WHY_POINTS.map((point) => {
            const Icon = point.icon;
            const ProofIcon = point.proofIcon;

            return (
              <div
                key={point.num}
                className="group relative rounded-[24px] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)]/60 p-6 xl:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-[var(--shadow-card)] hover:shadow-[0_20px_44px_-16px_rgba(10,133,177,0.2)] overflow-hidden"
              >
                {/* Top Accent Line Reveal */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[var(--accent)] via-sky-400 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                />

                {/* Subtle Corner Glow */}
                <div
                  aria-hidden="true"
                  className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-gradient-to-bl from-[var(--accent)]/12 via-sky-500/5 to-transparent blur-2xl pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div className="relative z-10 space-y-4">
                  {/* Top Bar: Icon + Pillar Number */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-11 h-11 rounded-xl bg-[var(--accent)]/10 border border-[var(--accent)]/25 flex items-center justify-center text-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white group-hover:border-[var(--accent)] transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-[var(--surface-elevated)] border border-[var(--border)] text-xs font-mono font-bold text-[var(--text-muted)] group-hover:text-[var(--accent)] group-hover:border-[var(--accent)]/40 transition-colors">
                      {point.num}
                    </span>
                  </div>

                  {/* Sharp Proof Badge */}
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/25 text-[11px] font-mono font-bold text-[var(--accent)]">
                      <ProofIcon className="w-3 h-3 flex-shrink-0" />
                      <span>{point.proofBadge}</span>
                    </span>
                  </div>

                  {/* Category + Title */}
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] font-semibold block mb-1">
                      {point.category}
                    </span>
                    <h3 className="text-lg xl:text-[19px] font-extrabold text-[var(--text-primary)] font-display leading-snug group-hover:text-[var(--accent)] transition-colors">
                      {point.title}
                    </h3>
                  </div>

                  {/* Narrative Body */}
                  <p className="text-[13px] xl:text-sm text-[var(--text-muted)] leading-relaxed font-normal">
                    {point.description}
                  </p>
                </div>

                {/* Bottom Engineering SLA & Proof Footer */}
                <div className="relative z-10 pt-4 mt-5 border-t border-[var(--border)] space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-base font-extrabold font-display text-[var(--text-primary)] tracking-tight">
                      {point.metricValue}
                    </span>
                    <span className="text-[11px] font-mono text-[var(--text-muted)] text-right">
                      {point.metricLabel}
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-1.5 w-full px-2.5 py-1.5 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border)] text-[11px] font-mono font-medium text-[var(--text-primary)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                    <span className="truncate">{point.secondaryProof}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* MOBILE & TABLET: Smooth Accordion Tap Expansion (< lg) */}
        <div className="lg:hidden space-y-3">
          {WHY_POINTS.map((point, idx) => {
            const Icon = point.icon;
            const ProofIcon = point.proofIcon;
            const isExpanded = mobileOpen === idx;

            return (
              <div
                key={point.num}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isExpanded
                    ? 'bg-[var(--surface)] border-[var(--accent)]/60 shadow-lg'
                    : 'bg-[var(--surface-elevated)]/70 border-[var(--border)]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setMobileOpen(isExpanded ? null : idx)}
                  className="w-full p-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border transition-colors ${
                        isExpanded
                          ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                          : 'bg-[var(--accent)]/10 text-[var(--accent)] border-[var(--accent)]/25'
                      }`}
                    >
                      <Icon className="w-[18px] h-[18px]" />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-mono font-bold text-[var(--accent)]">
                          {point.num}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/25 text-[10px] font-mono font-semibold text-[var(--accent)]">
                          <ProofIcon className="w-2.5 h-2.5" />
                          {point.proofBadge}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-extrabold text-[var(--text-primary)] font-display leading-snug mt-0.5 truncate">
                        {point.title}
                      </h3>
                    </div>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border transition-transform duration-300 ${
                      isExpanded
                        ? 'rotate-180 bg-[var(--accent)]/12 border-[var(--accent)]/35 text-[var(--accent)]'
                        : 'border-[var(--border)] text-[var(--text-muted)]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Hardware-Accelerated Grid Row Accordion */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 pb-4 pt-1 border-t border-[var(--border)]/70 space-y-3">
                      <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed pt-2">
                        {point.description}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)]/60">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border)] text-[11px] font-mono font-medium text-[var(--text-primary)]">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          {point.secondaryProof}
                        </span>

                        <div className="flex items-baseline gap-1.5">
                          <span className="text-sm font-extrabold font-display text-[var(--accent)]">
                            {point.metricValue}
                          </span>
                          <span className="text-[10px] font-mono text-[var(--text-muted)]">
                            {point.metricLabel}
                          </span>
                        </div>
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
