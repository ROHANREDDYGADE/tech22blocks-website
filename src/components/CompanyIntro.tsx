'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, CheckCircle2, Building2 } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { getAssetUrl } from '@/utils/assets';
import { StaggeredText } from '@/components/design-system/KineticTypography';
import AnimatedStatsStrip from '@/components/design-system/AnimatedCounters';

export default function CompanyIntro() {
  return (
    <section 
      id="about-mission"
      className="relative py-8 sm:py-12 lg:py-14 bg-[var(--canvas)] text-[var(--text-primary)] border-t border-[var(--border)] transition-colors duration-200 overflow-hidden" 
      aria-labelledby="about-heading"
    >
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-10 lg:gap-16 items-center">
          
          {/* Left Column: Heading, Focus Underline, and Mission Statement */}
          <div className="md:col-span-6 space-y-4 sm:space-y-6">
            <div>
              <span className="heading-focus-underline text-xs sm:text-base font-bold uppercase tracking-wider font-mono text-[var(--accent)]">
                About Us
              </span>
            </div>

            <div>
              <h2 id="about-heading" className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-tight text-[var(--text-primary)] cursor-default">
                <StaggeredText text="Tech22Blocks" />{' '}
                <StaggeredText text="Mission & Goal" isShimmer />
              </h2>
            </div>

            <p className="text-sm sm:text-lg text-[var(--text-muted)] leading-relaxed font-normal">
              At Tech22Blocks, our mission is to empower businesses and visionary founders through innovative software solutions that streamline operations, foster growth, and drive success. With a commitment to engineering excellence and customer satisfaction, we deliver production software that ships reliably.
            </p>

            <p className="text-xs sm:text-base text-[var(--text-muted)] leading-relaxed font-normal">
              Operating under RRK Software Technologies Private Limited, our technical leadership combines battle-tested architectural principles with modern cloud technologies to engineer scalable digital systems, real-time mobile platforms, and proprietary intelligence products.
            </p>

            {/* Core Capability Checklist (Clean Unboxed Items) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-6 pt-2">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--text-primary)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent)] flex-shrink-0" />
                <span className="font-medium">Proprietary Tech IP</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--text-primary)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent)] flex-shrink-0" />
                <span className="font-medium">Zero Architectural Shortcuts</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--text-primary)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent)] flex-shrink-0" />
                <span className="font-medium">Direct Git Repo Access</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--text-primary)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent)] flex-shrink-0" />
                <span className="font-medium">Statutory Compliance Handover</span>
              </div>
            </div>
          </div>

          {/* Right Column: Bespoke Architectural Diorama Staging + Clean Company Fact Card */}
          <div className="md:col-span-6 relative flex flex-col items-center md:items-end">
            
            {/* Bespoke 4:3 Tech22Blocks Architectural Hardware/Software Visual */}
            <div className="relative w-full max-w-[520px] aspect-[4/3] rounded-2xl sm:rounded-[var(--radius-shell)] overflow-hidden shadow-2xl border border-[var(--border)] bg-slate-900">
              <Image 
                src={getAssetUrl('/images/about-tech22blocks-diorama.jpg')} 
                alt="Tech22Blocks modular software architecture and telemetry systems diorama" 
                width={1200} 
                height={900} 
                className="w-full h-full object-cover object-center"
              />
              <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[var(--canvas)]/70 via-transparent to-transparent" />
            </div>

            {/* Clean Company Identity & Key Metrics Card */}
            <div 
              className="relative mt-3 sm:-mt-10 lg:-mt-14 w-full max-w-[540px] bg-[var(--surface)] text-[var(--text-primary)] p-4 sm:p-6 rounded-2xl sm:rounded-[24px] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.28)] border border-[var(--border)] z-20"
            >
              {/* Top Row: Verified Legal Entity & Learn More */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3.5 sm:pb-4 border-b border-[var(--border)]">
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent)]/10 border border-[var(--border)] flex items-center justify-center text-[var(--accent)] flex-shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)] font-display leading-snug">
                      {COMPANY.legalName}
                    </p>
                    <p className="text-[11px] font-mono text-[var(--text-muted)] leading-snug mt-0.5">
                      DPIIT (#StartupIndia) &amp; Ministry of MSME Recognized
                    </p>
                  </div>
                </div>

                <Link 
                  href="/about/"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors shadow-sm group/btn flex-shrink-0 self-start lg:self-center"
                >
                  <span>About Us</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </Link>
              </div>

              {/* Bottom Area: Clean Delivery Metrics */}
              <div className="pt-3.5 sm:pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  Est. 2025 &bull; Engineering-First
                </span>

                <div className="flex items-center gap-6">
                  <div className="sm:text-right">
                    <div className="text-lg sm:text-2xl font-extrabold text-[var(--text-primary)] font-display tracking-tight leading-none">
                      10<span className="text-[var(--accent)] font-bold">+</span>
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)] mt-1">
                      Projects Done
                    </div>
                  </div>

                  <div className="sm:text-right">
                    <div className="text-lg sm:text-2xl font-extrabold text-[var(--text-primary)] font-display tracking-tight leading-none">
                      100<span className="text-[var(--accent)] font-bold">%</span>
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)] mt-1">
                      Results Guaranteed
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Animated Number Counters (Inspired by SVSS) */}
        <AnimatedStatsStrip />

      </div>
    </section>
  );
}
