'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Globe2, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { getAssetUrl } from '@/utils/assets';
import { StaggeredText } from '@/components/design-system/KineticTypography';
import { SectionBackground } from '@/components/design-system/SectionDecorations';
import AnimatedStatsStrip from '@/components/design-system/AnimatedCounters';

export default function CompanyIntro() {
  return (
    <section 
      id="about-mission"
      className="relative py-8 sm:py-12 lg:py-14 bg-[var(--canvas)] text-[var(--text-primary)] border-t border-[var(--border)] transition-colors duration-200 overflow-hidden" 
      aria-labelledby="about-heading"
    >
      {/* 1. Ambient Section Background (Architectural prism anchor - Vivid in light mode) */}
      <SectionBackground type="prism" opacity="opacity-80 dark:opacity-25" />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading, Focus Underline, and Mission Statement */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6">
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

            {/* Core Capability Checklist with Surface Capsules */}
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-2 sm:gap-3.5 pt-1 sm:pt-2">
              <div className="flex items-center gap-2 sm:gap-3 px-2.5 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] text-xs sm:text-sm text-[var(--text-primary)] shadow-sm transition-all cursor-default">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--accent)] flex-shrink-0" />
                <span className="font-medium truncate">Proprietary Tech IP</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 px-2.5 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] text-xs sm:text-sm text-[var(--text-primary)] shadow-sm transition-all cursor-default">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--accent)] flex-shrink-0" />
                <span className="font-medium truncate">Zero Architectural Shortcuts</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 px-2.5 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] text-xs sm:text-sm text-[var(--text-primary)] shadow-sm transition-all cursor-default">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--accent)] flex-shrink-0" />
                <span className="font-medium truncate">Direct Git Repo Access</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 px-2.5 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] text-xs sm:text-sm text-[var(--text-primary)] shadow-sm transition-all cursor-default">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--accent)] flex-shrink-0" />
                <span className="font-medium truncate">Statutory Compliance Handover</span>
              </div>
            </div>
          </div>

          {/* Right Column: Bespoke Architectural Diorama Staging + Glassmorphic Funfact Card */}
          <div className="lg:col-span-6 relative flex flex-col items-center lg:items-end">
            
            {/* Bespoke 4:3 Tech22Blocks Architectural Hardware/Software Visual */}
            <div className="relative w-full max-w-[520px] aspect-[4/3] rounded-2xl sm:rounded-[var(--radius-shell)] overflow-hidden shadow-2xl border border-[var(--border)] group bg-slate-900">
              <Image 
                src={getAssetUrl('/images/about-tech22blocks-diorama.jpg')} 
                alt="Tech22Blocks modular software architecture and telemetry systems diorama" 
                width={1200} 
                height={900} 
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[var(--canvas)]/70 via-transparent to-transparent" />
            </div>

            {/* Overlapping Surface Funfact Card (Clean Unclipped Spacing on Mobile, Tabletop Overlap on Desktop) */}
            <div 
              className="relative mt-3 sm:-mt-10 lg:-mt-14 w-full max-w-[490px] bg-[var(--surface)] text-[var(--text-primary)] p-4 sm:p-7 rounded-2xl sm:rounded-[26px] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.3)] border border-[var(--border)] hover:border-[var(--accent)]/50 z-20 transition-all duration-300 group/card overflow-hidden"
            >
              {/* Corner Ambient Glow Accent */}
              <div 
                aria-hidden="true" 
                className="absolute -top-6 -right-6 w-32 h-32 rounded-bl-full bg-gradient-to-bl from-sky-500/20 via-[var(--accent)]/15 to-transparent pointer-events-none group-hover/card:scale-125 transition-transform duration-500 blur-xs"
              />

              {/* Top Row: Customer Count (Avatars + Happy Customers) and Learn More Action */}
              <div className="flex items-center justify-between pb-3.5 sm:pb-5 border-b border-[var(--border)] relative z-10">
                <div>
                  {/* Overlapping Avatar Stack with prominent (+) badge */}
                  <div className="flex items-center -space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-700 to-blue-500 text-white flex items-center justify-center font-bold text-xs ring-2 ring-[var(--surface)] shadow-sm">
                      TK
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-sky-600 to-sky-400 text-white flex items-center justify-center font-bold text-xs ring-2 ring-[var(--surface)] shadow-sm">
                      MK
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-700 to-indigo-500 text-white flex items-center justify-center font-bold text-xs ring-2 ring-[var(--surface)] shadow-sm">
                      SA
                    </div>
                    {/* Glowing (+) Badge beside TK, MK, SA */}
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[var(--accent)] to-sky-400 text-white flex items-center justify-center font-extrabold text-sm ring-2 ring-[var(--surface)] shadow-[0_0_15px_rgba(10,133,177,0.55)] z-10 transition-transform duration-300 hover:scale-110">
                      +
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)] font-display mt-2 mb-0">
                    Happy Customers
                  </p>
                </div>

                {/* Learn More Action Button */}
                <Link 
                  href="/about/"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 group/btn flex-shrink-0"
                >
                  <span>Learn More</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </Link>
              </div>

              {/* Bottom Area: Exact Techco Layout with Glowing Globe on Left and Counters on Right */}
              <div className="pt-4 sm:pt-6 flex items-center justify-between gap-3 sm:gap-4 relative z-10">
                {/* Techco-Style Exact Glowing Icon Globe with Staggered Expanding Ripples */}
                <div className="techco-icon-globe flex-shrink-0" aria-label="Global Software Engineering">
                  <svg 
                    fill="none" 
                    height="24" 
                    viewBox="0 0 32 32" 
                    width="24" 
                    xmlns="http://www.w3.org/2000/svg"
                    className="techco-globe-spin"
                  >
                    <path d="M16 31C24.2843 31 31 24.2843 31 16C31 7.71573 24.2843 1 16 1C7.71573 1 1 7.71573 1 16C1 24.2843 7.71573 31 16 31Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                    <path d="M9.9999 2.5H11.4999C8.5749 11.26 8.5749 20.74 11.4999 29.5H9.9999" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                    <path d="M20.5 2.5C23.425 11.26 23.425 20.74 20.5 29.5" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                    <path d="M2.5 22V20.5C11.26 23.425 20.74 23.425 29.5 20.5V22" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                    <path d="M2.5 11.4999C11.26 8.5749 20.74 8.5749 29.5 11.4999" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                  </svg>
                </div>

                {/* Techco Funfact Metric Counters */}
                <div className="flex items-center gap-4 sm:gap-8 justify-end flex-1">
                  <div className="text-right">
                    <div className="text-xl sm:text-3xl font-extrabold text-[var(--text-primary)] font-display tracking-tight leading-none">
                      10<span className="text-[var(--accent)] font-bold">+</span>
                    </div>
                    <h3 className="text-[11px] sm:text-xs text-[var(--text-muted)] mt-1 font-normal font-sans">
                      Projects Done
                    </h3>
                  </div>

                  <div className="text-right">
                    <div className="text-xl sm:text-3xl font-extrabold text-[var(--text-primary)] font-display tracking-tight leading-none">
                      100<span className="text-[var(--accent)] font-bold">%</span>
                    </div>
                    <h3 className="text-[11px] sm:text-xs text-[var(--text-muted)] mt-1 font-normal font-sans">
                      Results Guaranteed
                    </h3>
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
