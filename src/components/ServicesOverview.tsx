'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, CheckCircle2, ChevronDown } from 'lucide-react';
import { getAssetUrl } from '@/utils/assets';
import { StaggeredText } from '@/components/design-system/KineticTypography';

interface ServiceItem {
  id: string;
  code: string;
  category: string;
  title: string;
  ctaLabel?: string;
  shortDesc: string;
  href: string;
  iconSvg: React.ReactNode;
  features: string[]; // Exactly 3 points as requested
  isComingSoon?: boolean;
  accentGradient: string;
  glowColor: string;
  cornerGradient: string;
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'website-development',
    code: '01',
    category: 'Digital Experience',
    title: 'Web Application Design & Development',
    shortDesc: 'High-performance Next.js web platforms engineered for speed, search visibility, SEO authority, and conversions.',
    href: '/services/website-development/',
    accentGradient: 'from-sky-500 to-cyan-400',
    glowColor: 'rgba(6, 182, 212, 0.35)',
    cornerGradient: 'from-cyan-500/25 via-sky-500/15 to-transparent',
    iconSvg: (
      <svg className="w-10 h-10" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Monitor Stand */}
        <path d="M25 46L22 55H42L39 46" fill="#FDE68A" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Monitor Frame */}
        <rect x="6" y="10" width="52" height="36" rx="6" fill="#E0F2FE" stroke="#0F172A" strokeWidth="2.6" />
        {/* Browser Header Strip */}
        <path d="M6 16C6 12.6863 8.68629 10 12 10H52C55.3137 10 58 12.6863 58 16V20H6V16Z" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.4" />
        <circle cx="12" cy="15" r="1.6" fill="#FB7185" />
        <circle cx="17.5" cy="15" r="1.6" fill="#FBBF24" />
        <circle cx="23" cy="15" r="1.6" fill="#34D399" />
        {/* Content Blocks */}
        <rect x="13" y="25" width="22" height="14" rx="3" fill="#FDE68A" stroke="#0F172A" strokeWidth="2" />
        <rect x="39" y="25" width="12" height="6" rx="2" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.8" />
        <rect x="39" y="34" width="12" height="5" rx="2" fill="#34D399" stroke="#0F172A" strokeWidth="1.8" />
      </svg>
    ),
    features: [
      'Next.js web applications',
      'Enterprise client portals',
      'Fast-loading Google speed standards',
    ],
  },
  {
    id: 'mobile-applications',
    code: '02',
    category: 'Digital Experience',
    title: 'Mobile App Design & Development',
    shortDesc: 'Native and cross-platform iOS & Android applications built for smooth UX, offline sync, and security.',
    href: '/services/mobile-applications/',
    accentGradient: 'from-teal-500 to-emerald-400',
    glowColor: 'rgba(20, 184, 166, 0.35)',
    cornerGradient: 'from-teal-500/25 via-emerald-600/15 to-transparent',
    iconSvg: (
      <svg className="w-10 h-10" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Phone Body */}
        <rect x="16" y="6" width="32" height="52" rx="7" fill="#CCFBF1" stroke="#0F172A" strokeWidth="2.6" />
        {/* Notch */}
        <rect x="26" y="10" width="12" height="3" rx="1.5" fill="#0F172A" />
        {/* App Card */}
        <rect x="21" y="18" width="22" height="14" rx="4" fill="#34D399" stroke="#0F172A" strokeWidth="2" />
        {/* Code Brackets Inside */}
        <path d="M27.5 40L23.5 43.5L27.5 47M36.5 40L40.5 43.5L36.5 47M33.5 39L30.5 48" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        {/* Floating Accent Circle */}
        <circle cx="48" cy="14" r="6" fill="#FDE68A" stroke="#0F172A" strokeWidth="2.2" />
      </svg>
    ),
    features: [
      'iOS & Android mobile apps',
      'Smooth, responsive native UI',
      'Offline sync & biometrics',
    ],
  },
  {
    id: 'uiux-design',
    code: '03',
    category: 'Digital Experience',
    title: 'UI/UX Design Services',
    shortDesc: 'Purposeful digital interfaces shaped through user research, interactive wireframing, and scalable design systems.',
    href: '/services/uiux-design/',
    accentGradient: 'from-violet-600 to-purple-500',
    glowColor: 'rgba(168, 85, 247, 0.35)',
    cornerGradient: 'from-violet-500/25 via-purple-600/15 to-transparent',
    iconSvg: (
      <svg className="w-10 h-10" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Back Artboard */}
        <rect x="8" y="8" width="48" height="48" rx="8" fill="#EDE9FE" stroke="#0F172A" strokeWidth="2.6" />
        {/* Top Ruler/Swatch Strip */}
        <path d="M8 15C8 11.134 11.134 8 15 8H49C52.866 8 56 11.134 56 15V19H8V15Z" fill="#A78BFA" stroke="#0F172A" strokeWidth="2.4" />
        {/* Color Swatches */}
        <circle cx="20" cy="31" r="7" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.2" />
        <rect x="33" y="25" width="16" height="12" rx="3" fill="#FDE68A" stroke="#0F172A" strokeWidth="2.2" />
        {/* Bottom Pen / Layout Strip */}
        <rect x="14" y="42" width="36" height="7" rx="3.5" fill="#F472B6" stroke="#0F172A" strokeWidth="2.2" />
      </svg>
    ),
    features: [
      'Figma UI design systems',
      'User flow & UX wireframes',
      'Interactive prototypes',
    ],
  },
  {
    id: 'custom-software',
    code: '04',
    category: 'Enterprise Systems',
    title: 'Custom Software Development',
    shortDesc: 'Bespoke core systems, enterprise application architectures, and internal tools tailored to your operating model.',
    href: '/services/custom-software/',
    accentGradient: 'from-blue-600 to-sky-500',
    glowColor: 'rgba(14, 165, 233, 0.35)',
    cornerGradient: 'from-sky-500/25 via-blue-600/15 to-transparent',
    iconSvg: (
      <svg className="w-10 h-10" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Pins in warm amber */}
        <path d="M22 6V13M32 6V13M42 6V13M22 51V58M32 51V58M42 51V58M6 22H13M6 32H13M6 42H13M51 22H58M51 32H58M51 42H58" stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round" />
        {/* Outer Chip Body */}
        <rect x="13" y="13" width="38" height="38" rx="8" fill="#FEF3C7" stroke="#0F172A" strokeWidth="2.6" />
        {/* Inner Silicon Core */}
        <rect x="20" y="20" width="24" height="24" rx="5" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.4" />
        {/* Code Brackets Inside */}
        <path d="M27.5 28L23.5 32L27.5 36M36.5 28L40.5 32L36.5 36M33.5 27L30.5 37" stroke="#0F172A" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    features: [
      'Microservices architecture',
      'APIs & system integration',
      'Legacy app modernization',
    ],
  },
  {
    id: 'it-consulting',
    code: '05',
    category: 'Intelligence & Advisory',
    title: 'Audit & IT Consulting Services',
    shortDesc: 'Pragmatic technical advisory helping business leaders make informed architectural, vendor, and scaling decisions.',
    href: '/services/it-consulting/',
    accentGradient: 'from-indigo-600 to-blue-500',
    glowColor: 'rgba(99, 102, 241, 0.35)',
    cornerGradient: 'from-indigo-500/25 via-blue-600/15 to-transparent',
    iconSvg: (
      <svg className="w-10 h-10" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Connecting Lines */}
        <path d="M32 22V42M16 48V38H48V48" className="stroke-slate-900 dark:stroke-sky-300" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        {/* Top Strategy Bar */}
        <rect x="8" y="8" width="48" height="14" rx="5" fill="#FEF3C7" stroke="#0F172A" strokeWidth="2.5" />
        <circle cx="16" cy="15" r="2.2" fill="#F59E0B" />
        <path d="M24 15H46" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
        {/* Center Audit Node */}
        <circle cx="32" cy="36" r="7" fill="#38BDF8" className="stroke-slate-900 dark:stroke-slate-950" strokeWidth="2.5" />
        {/* Bottom Endpoint Nodes */}
        <rect x="10" y="46" width="12" height="10" rx="3" fill="#818CF8" className="stroke-slate-900 dark:stroke-sky-200" strokeWidth="2.4" />
        <rect x="26" y="46" width="12" height="10" rx="3" fill="#34D399" className="stroke-slate-900 dark:stroke-sky-200" strokeWidth="2.4" />
        <rect x="42" y="46" width="12" height="10" rx="3" fill="#38BDF8" className="stroke-slate-900 dark:stroke-sky-200" strokeWidth="2.4" />
      </svg>
    ),
    features: [
      'TechGuard architecture audit',
      'CyberSafe cloud consulting',
      'Governance & tech strategy',
    ],
  },
  {
    id: 'web3-engineering',
    code: '06',
    category: 'Enterprise Systems',
    title: 'Web 3.0',
    ctaLabel: 'Explore Web 3.0',
    shortDesc: 'Decentralized architecture research, smart contract security verification, and distributed node systems.',
    href: '/services/web3/',
    isComingSoon: true,
    accentGradient: 'from-amber-500 to-orange-500',
    glowColor: 'rgba(245, 158, 11, 0.35)',
    cornerGradient: 'from-amber-500/25 via-orange-600/15 to-transparent',
    iconSvg: (
      <svg className="w-10 h-10" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Decentralized Connections */}
        <path d="M32 20V11M32 44V53M21 26L13 20M43 26L51 20M21 38L13 44M43 38L51 44" className="stroke-slate-900 dark:stroke-sky-300" strokeWidth="2.5" strokeLinecap="round" />
        {/* Center Hexagon Shield */}
        <path d="M32 18L44 25V39L32 46L20 39V25L32 18Z" fill="#FDE68A" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="32" cy="32" r="5" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
        {/* Perimeter Nodes */}
        <circle cx="32" cy="9" r="4" fill="#38BDF8" className="stroke-slate-900 dark:stroke-sky-200" strokeWidth="2.2" />
        <circle cx="32" cy="55" r="4" fill="#38BDF8" className="stroke-slate-900 dark:stroke-sky-200" strokeWidth="2.2" />
        <circle cx="11" cy="19" r="4" fill="#34D399" className="stroke-slate-900 dark:stroke-sky-200" strokeWidth="2.2" />
        <circle cx="53" cy="19" r="4" fill="#34D399" className="stroke-slate-900 dark:stroke-sky-200" strokeWidth="2.2" />
        <circle cx="11" cy="45" r="4" fill="#A78BFA" className="stroke-slate-900 dark:stroke-sky-200" strokeWidth="2.2" />
        <circle cx="53" cy="45" r="4" fill="#A78BFA" className="stroke-slate-900 dark:stroke-sky-200" strokeWidth="2.2" />
      </svg>
    ),
    features: [
      'Smart contracts & audits',
      'Decentralized web systems',
      'High-uptime node operations',
    ],
  },
  {
    id: 'digital-marketing',
    code: '07',
    category: 'Digital Experience',
    title: 'Digital Marketing & SEO / GEO',
    shortDesc: 'Technical SEO, Google sitelink authority, website trust signals, and AI search optimization.',
    href: '/services/digital-marketing/',
    accentGradient: 'from-rose-500 to-amber-500',
    glowColor: 'rgba(244, 63, 94, 0.35)',
    cornerGradient: 'from-rose-500/25 via-amber-500/15 to-transparent',
    iconSvg: (
      <svg className="w-10 h-10" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="10" width="48" height="44" rx="8" fill="#FFE4E6" stroke="#0F172A" strokeWidth="2.5" />
        <rect x="16" y="34" width="7" height="12" rx="2" fill="#38BDF8" stroke="#0F172A" strokeWidth="2" />
        <rect x="28" y="26" width="7" height="20" rx="2" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
        <rect x="40" y="18" width="7" height="28" rx="2" fill="#34D399" stroke="#0F172A" strokeWidth="2" />
        <path d="M15 24L27 16L37 21L48 13" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    features: [
      'Technical SEO & sitelinks',
      'AI Search (GEO) visibility',
      'Trust signals & CRO growth',
    ],
  },
];

function DeliverableList({ features, className = '' }: { features: string[]; className?: string }) {
  return (
    <ul className={`space-y-2 ${className}`.trim()}>
      {features.map((feat, featIdx) => (
        <li
          key={featIdx}
          className="flex items-start gap-2 text-xs sm:text-[13px] text-[var(--text-muted)] font-normal leading-snug"
        >
          <CheckCircle2 className="w-4 h-4 text-[var(--accent)] flex-shrink-0 mt-0.5" />
          <span>{feat}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ServicesOverview() {
  const [showAllMobile, setShowAllMobile] = useState(false);

  return (
    <section 
      id="services-overview"
      className="relative py-8 sm:py-12 lg:py-14 bg-[var(--surface-elevated)] text-[var(--text-primary)] border-t border-[var(--border)] transition-colors duration-200 overflow-hidden"
      aria-labelledby="services-heading"
    >
      {/* Ambient Radial Vignette */}
      <div className="hidden sm:block absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-[var(--accent)]/[0.05] rounded-full blur-[140px] pointer-events-none" />

      {/* Main Content */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header (SVSS Style Eyebrow + Crisp Typography) */}
        <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-8">
          <div className="mb-2 sm:mb-3">
            <span className="heading-focus-underline text-xs sm:text-sm font-bold uppercase tracking-wider font-mono text-[var(--accent)]">
              Our Services
            </span>
          </div>

          <div>
            <h2 id="services-heading" className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-[-0.03em] leading-tight cursor-default">
              <StaggeredText text="How We Can" />{' '}
              <StaggeredText text="Help You" isShimmer />
            </h2>
          </div>
          <p className="mt-2.5 sm:mt-4 text-sm sm:text-lg text-[var(--text-muted)] leading-relaxed font-normal">
            End-to-end software engineering and organic growth capabilities tailored for ambitious product founders, modern businesses, and enterprise systems.
          </p>
        </div>

        {/* Balanced Responsive 7-Service Flex Grid:
            - Mobile (< sm): 1 card per column (first 3 visible + expandable toggle)
            - Small Tablet / Tablet (sm/md): 2 columns (2+2+2) + 1 centered uniform card
            - Medium Desktop (lg): 3 columns (3+3) + 1 centered uniform card
            - Large Desktop (xl+): 4 cards in Row 1 + 3 centered uniform cards in Row 2 */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-7">
          {SERVICES_DATA.map((service, idx) => {
            const hideOnCompactMobile = !showAllMobile && idx >= 3;
            return (
            <div
              key={service.id}
              className={`card-surface p-5 xl:p-6 ${hideOnCompactMobile ? 'hidden sm:flex' : 'flex'} flex-col justify-between relative rounded-2xl sm:rounded-[22px] w-full sm:w-[calc(50%-14px)] lg:w-[calc(33.333%-19px)] xl:w-[calc(25%-21px)]`}
            >
              <div className="flex-1 flex flex-col">
                {/* Top Row: Clean Static Icon Container + Monospace Code */}
                <div className="flex items-center justify-between mb-4 sm:mb-5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 p-2 sm:p-2.5 rounded-xl bg-[var(--accent)]/[0.08] dark:bg-slate-800/80 border border-[var(--border)] flex items-center justify-center">
                    <div className="scale-90 sm:scale-100">
                      {service.iconSvg}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {service.isComingSoon ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-[10px] font-mono tracking-wider text-amber-800 dark:text-amber-300 uppercase font-semibold">
                        <Sparkles className="w-3 h-3 text-amber-700 dark:text-amber-400" />
                        <span>Coming Soon</span>
                      </span>
                    ) : null}

                    <span className="text-xs font-mono font-bold text-[var(--text-muted)]">
                      {service.code}
                    </span>
                  </div>
                </div>

                {/* Service Category */}
                <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] font-bold block mb-1">
                  {service.category}
                </span>

                {/* Service Title */}
                <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] mb-2 leading-snug font-display">
                  <Link href={service.href} className="hover:text-[var(--accent)] transition-colors">
                    {service.title}
                  </Link>
                </h3>

                {/* Complete Short Description (no truncation) */}
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-4 sm:mb-5">
                  {service.shortDesc}
                </p>

                {/* Key Deliverables (fully visible across all viewports without truncation) */}
                <DeliverableList features={service.features} className="mb-5 sm:mb-6" />
              </div>

              {/* Refined Glowing Brand Action Button */}
              <div className="pt-3 sm:pt-4 border-t border-[var(--border)] mt-auto">
                <Link 
                  href={service.href}
                  className="w-full min-h-[46px] sm:min-h-[50px] inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#096E94] via-[#0A85B1] to-[#0284C7] shadow-[0_6px_18px_-4px_rgba(14,165,233,0.48)] hover:shadow-[0_10px_24px_-4px_rgba(14,165,233,0.7)] hover:-translate-y-0.5 text-left leading-snug transition-all duration-200 group/btn"
                >
                  <span className="font-display">
                    {service.ctaLabel || `Explore ${service.title}`}
                  </span>
                  <ArrowRight className="w-4 h-4 flex-shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1" />
                </Link>
              </div>

            </div>
            );
          })}
        </div>

        {/* Mobile Expand Toggle so users can explore all 7 without an oversized vertical scroll */}
        <div className="mt-5 flex sm:hidden justify-center">
          <button
            type="button"
            onClick={() => setShowAllMobile(!showAllMobile)}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider font-mono text-[var(--text-primary)] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] shadow-sm transition-all cursor-pointer"
          >
            <span>{showAllMobile ? 'Show Fewer Services' : 'View All 07 Official Services (4 More)'}</span>
            <ChevronDown className={`w-4 h-4 text-[var(--accent)] transition-transform duration-200 ${showAllMobile ? 'rotate-180' : ''}`} />
          </button>
        </div>

      </div>
    </section>
  );
}
