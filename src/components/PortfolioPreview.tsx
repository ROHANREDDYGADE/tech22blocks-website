'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Globe,
  Layers,
  MapPin,
  Quote,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  PORTFOLIO_CASE_STUDIES,
  PortfolioCaseStudy,
} from '@/data/portfolioCases';
import { getAssetUrl } from '@/utils/assets';
import { StaggeredText } from '@/components/design-system/KineticTypography';

type FilterTab = 'all' | 'web' | 'mobile' | 'marketing';

function ClientLogoBadge({ study }: { study: PortfolioCaseStudy }) {
  return (
    <div
      className={`inline-flex items-center h-11 px-3.5 rounded-xl border transition-all ${
        study.logoNeedsLightPill
          ? 'bg-white/95 border-slate-200 shadow-xs'
          : 'bg-[var(--surface-elevated)] border-[var(--border)]'
      }`}
    >
      <div className="relative h-7 w-36 sm:w-44">
        {study.logoDark && study.logoDark !== study.logoLight ? (
          <>
            <Image
              src={getAssetUrl(study.logoLight)}
              alt={`${study.client} logo`}
              fill
              sizes="180px"
              className="light-theme-only object-contain object-left"
            />
            <Image
              src={getAssetUrl(study.logoDark)}
              alt={`${study.client} logo`}
              fill
              sizes="180px"
              className="dark-theme-only object-contain object-left"
            />
          </>
        ) : (
          <Image
            src={getAssetUrl(study.logoLight)}
            alt={`${study.client} logo`}
            fill
            sizes="180px"
            className="object-contain object-left"
          />
        )}
      </div>
    </div>
  );
}

function InteractiveCaseVisual({ study }: { study: PortfolioCaseStudy }) {
  const [serpAfter, setSerpAfter] = useState(true);
  const [saveiyTab, setSaveiyTab] = useState<'preview' | 'radar'>('preview');
  const [aparnaView, setAparnaView] = useState<'clinic' | 'specialties'>('clinic');
  const [geoTab, setGeoTab] = useState<'geo' | 'trust'>('geo');

  if (study.interactiveProofType === 'serp-dominance') {
    return (
      <div className="rounded-2xl bg-[var(--canvas)] border border-[var(--border)] overflow-hidden shadow-lg">
        {/* Browser Chrome Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[var(--surface-elevated)] border-b border-[var(--border)]">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            <span className="ml-2 text-[11px] font-mono text-[var(--text-muted)]">
              google.com/search?q=dogindeed
            </span>
          </div>

          <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[var(--surface)] border border-[var(--border)]">
            <button
              type="button"
              onClick={() => setSerpAfter(false)}
              className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold transition-all cursor-pointer ${
                !serpAfter
                  ? 'bg-amber-500 text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              Before (Mar 2026)
            </button>
            <button
              type="button"
              onClick={() => setSerpAfter(true)}
              className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold transition-all cursor-pointer ${
                serpAfter
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              After (Month 3)
            </button>
          </div>
        </div>

        {/* Simulated Live SERP View */}
        <div className="p-4 sm:p-5 space-y-3.5 min-h-[260px]">
          <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-[var(--surface)] border border-[var(--border)] text-xs text-[var(--text-primary)]">
            <Search className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span className="font-mono">dogindeed</span>
          </div>

          {!serpAfter ? (
            <div className="space-y-3 animate-fadeIn">
              <div className="text-[11px] font-mono text-amber-500 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-lg">
                Showing results for <strong>dog indian</strong> · Branded store missing
              </div>
              <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-1.5">
                <div className="text-sm font-bold text-[var(--text-primary)]">
                  Indian pariah dog — Breed Encyclopedia
                </div>
                <p className="text-xs text-[var(--text-muted)]">
                  Unrelated breed articles and YouTube videos dominated search results, burying the official store.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-[11px] text-[var(--text-muted)]">
                <div className="p-2.5 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border)]">
                  Social post unrelated to store
                </div>
                <div className="p-2.5 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border)]">
                  Video: First-time dog breeds
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3 animate-fadeIn">
              <div className="flex items-center justify-between text-[11px] font-mono text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg">
                <span>Pos #1 Brand Entity · Official Sitelinks Live</span>
                <span className="font-bold">100% Organic</span>
              </div>

              <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--accent)]/40 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="relative w-5 h-5 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                      src={getAssetUrl('/images/clients/dogindeed-logo.svg')}
                      alt=""
                      fill
                      className="object-cover object-left"
                    />
                  </div>
                  <span className="text-[11px] font-mono text-[var(--text-muted)]">
                    https://dogindeed.com
                  </span>
                </div>
                <div className="text-sm font-extrabold text-[var(--accent)]">
                  DogIndeed — Official Pet Care &amp; Nutrition Store
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  {['Contact Us', 'Dog Food', 'Royal Canin', 'Dog Treats'].map((link) => (
                    <div
                      key={link}
                      className="px-2.5 py-1.5 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border)] text-[11px] font-semibold text-[var(--text-primary)] flex items-center justify-between"
                    >
                      <span>{link}</span>
                      <ChevronDown className="-rotate-90 w-3 h-3 text-[var(--accent)]" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (study.interactiveProofType === 'geo-trust') {
    return (
      <div className="rounded-2xl bg-[var(--canvas)] border border-[var(--border)] overflow-hidden shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[var(--surface-elevated)] border-b border-[var(--border)]">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span className="text-[11px] font-mono font-bold text-[var(--text-primary)]">
              TrustOps &amp; GEO Verification
            </span>
          </div>
          <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[var(--surface)] border border-[var(--border)]">
            <button
              type="button"
              onClick={() => setGeoTab('geo')}
              className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold transition-all cursor-pointer ${
                geoTab === 'geo'
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              ChatGPT GEO #1
            </button>
            <button
              type="button"
              onClick={() => setGeoTab('trust')}
              className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold transition-all cursor-pointer ${
                geoTab === 'trust'
                  ? 'bg-emerald-500 text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              ScamAdviser Lift
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-5 space-y-3 min-h-[260px]">
          {geoTab === 'geo' ? (
            <div className="space-y-3">
              <div className="p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-[11px] font-mono text-[var(--text-muted)]">
                Prompt: &ldquo;Where can I find sustainable boho home decor and furniture in India with COD?&rdquo;
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-500/[0.08] border border-emerald-500/30 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[var(--text-primary)]">
                    1. Bare Boho Living (Highly Recommended)
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-mono font-bold">
                    #1 AI Pick
                  </span>
                </div>
                <ul className="space-y-1 text-[11px] text-[var(--text-muted)]">
                  <li>&bull; Eco-friendly jute rugs, macrame lights &amp; reclaimed wood</li>
                  <li>&bull; Ethically sourced, upcycled &amp; COD available across India</li>
                </ul>
              </div>

              <div className="relative h-28 rounded-xl overflow-hidden border border-[var(--border)]">
                <Image
                  src={getAssetUrl(study.coverImage)}
                  alt="Bare Boho Living handcrafted artwork"
                  fill
                  sizes="420px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/20 to-transparent flex items-end p-3">
                  <span className="text-[11px] font-mono font-bold text-white">
                    bareboholiving.com · Shopify D2C Catalog
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
                  <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">
                    Baseline Trust Score
                  </div>
                  <div className="text-2xl font-extrabold font-mono text-amber-500 mt-1">
                    66%
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] mt-1">May 2026 Audit</div>
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                  <div className="text-[10px] font-mono uppercase text-emerald-500 font-bold">
                    Post-Optimization (Mo 1)
                  </div>
                  <div className="text-2xl font-extrabold font-mono text-emerald-500 mt-1">
                    70%+
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] mt-1">80% APIVoid Clean</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-[var(--text-primary)] font-bold">ScamAdviser Verification Progress</span>
                  <span className="text-emerald-500 font-bold">70 / 100</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[var(--surface-elevated)] overflow-hidden">
                  <div className="h-full w-[70%] bg-gradient-to-r from-amber-400 to-emerald-500 rounded-full" />
                </div>
                <p className="text-[11px] text-[var(--text-muted)] pt-1">
                  Maintained existing top Google boho furniture rankings throughout every trust hardening release.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (study.interactiveProofType === 'fintech-app') {
    return (
      <div className="rounded-2xl bg-[var(--canvas)] border border-[var(--border)] overflow-hidden shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[var(--surface-elevated)] border-b border-[var(--border)]">
          <div className="flex items-center gap-2">
            <Smartphone className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-[11px] font-mono font-bold text-[var(--text-primary)]">
              Saveiy · Android Play Store
            </span>
          </div>
          <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[var(--surface)] border border-[var(--border)]">
            <button
              type="button"
              onClick={() => setSaveiyTab('preview')}
              className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold transition-all cursor-pointer ${
                saveiyTab === 'preview'
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              App Showcase
            </button>
            <button
              type="button"
              onClick={() => setSaveiyTab('radar')}
              className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold transition-all cursor-pointer ${
                saveiyTab === 'radar'
                  ? 'bg-emerald-500 text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              UPI Leak Radar
            </button>
          </div>
        </div>

        <div className="min-h-[260px]">
          {saveiyTab === 'preview' ? (
            <div className="relative h-[260px] w-full bg-slate-950">
              <Image
                src={getAssetUrl(study.coverImage)}
                alt="Saveiy Subscription Intelligence Mobile App"
                fill
                sizes="480px"
                className="object-cover object-center"
              />
              {study.secondaryImage && (
                <div className="absolute bottom-3 left-3 flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-slate-950/90 border border-white/15 backdrop-blur-md">
                  <div className="relative w-7 h-7 rounded-lg overflow-hidden bg-white">
                    <Image
                      src={getAssetUrl(study.secondaryImage)}
                      alt="Saveiy App Icon"
                      fill
                      sizes="28px"
                      className="object-cover"
                    />
                  </div>
                  <div className="text-[11px] font-mono text-white">
                    <strong>com.saveiy</strong> · Free on Android
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                <div>
                  <div className="text-[10px] font-mono text-emerald-500 font-bold uppercase">
                    Monthly Leak Prevented
                  </div>
                  <div className="text-lg font-extrabold font-mono text-[var(--text-primary)]">
                    ₹4,820 / mo · 14 Leaks Killed
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-mono font-bold">
                  DPDP 2023
                </span>
              </div>

              {[
                { name: 'Netflix Premium', info: 'UPI AutoPay · Cheaper plan alert', price: '₹649' },
                { name: 'Adobe Creative Cloud', info: 'Card mandate · Renews in 4d', price: '₹1,162' },
                { name: 'Forgotten Free Trials (3)', info: 'Trial expiry alert before charge', price: 'Flagged' },
              ].map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)]"
                >
                  <div>
                    <div className="text-xs font-bold text-[var(--text-primary)]">{item.name}</div>
                    <div className="text-[10px] font-mono text-[var(--text-muted)]">{item.info}</div>
                  </div>
                  <span className="text-xs font-mono font-extrabold text-[var(--accent)]">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Default: 'hospital-portal' (Aparna Nursing Home)
  return (
    <div className="rounded-2xl bg-[var(--canvas)] border border-[var(--border)] overflow-hidden shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[var(--surface-elevated)] border-b border-[var(--border)]">
        <div className="flex items-center gap-2">
          <Globe className="w-3.5 h-3.5 text-[var(--accent)]" />
          <span className="text-[11px] font-mono font-bold text-[var(--text-primary)]">
            aparnanursinghome.in
          </span>
        </div>
        <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[var(--surface)] border border-[var(--border)]">
          <button
            type="button"
            onClick={() => setAparnaView('clinic')}
            className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold transition-all cursor-pointer ${
              aparnaView === 'clinic'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            Platform UI
          </button>
          <button
            type="button"
            onClick={() => setAparnaView('specialties')}
            className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold transition-all cursor-pointer ${
              aparnaView === 'specialties'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            4 Departments
          </button>
        </div>
      </div>

      <div className="min-h-[260px]">
        {aparnaView === 'clinic' ? (
          <div className="relative h-[260px] w-full bg-white">
            <Image
              src={getAssetUrl(study.coverImage)}
              alt="Aparna Nursing Home — Expert Women's & Fertility Care"
              fill
              sizes="480px"
              className="object-cover object-center"
            />
            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent text-white flex items-center justify-between text-[11px] font-mono">
              <span>Hanamkonda &bull; Est. 2014</span>
              <span className="px-2 py-0.5 rounded-full bg-rose-500 font-bold">24/7 Emergency</span>
            </div>
          </div>
        ) : (
          <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {[
              { code: '01', name: 'Fertility & IVF Care', desc: 'IUI, IVF, ICSI & evaluation' },
              { code: '02', name: 'Maternity & Delivery', desc: 'Antenatal care & safe deliveries' },
              { code: '03', name: 'Minimally Invasive', desc: 'Laparoscopy & hysteroscopy' },
              { code: '04', name: 'Gynaecology & Scans', desc: 'Diagnostics & consultation' },
            ].map((dept) => (
              <div
                key={dept.code}
                className="p-3 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-1"
              >
                <span className="text-[10px] font-mono font-bold text-[var(--accent)]">
                  Dept {dept.code}
                </span>
                <div className="text-xs font-extrabold text-[var(--text-primary)]">{dept.name}</div>
                <div className="text-[11px] text-[var(--text-muted)]">{dept.desc}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function PortfolioPreview() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [expandedSlug, setExpandedSlug] = useState<string | null>(PORTFOLIO_CASE_STUDIES[0].slug);

  // Sync deep-link hash from Home Case Studies redirects (/portfolio/#saveiy-app, etc.)
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && PORTFOLIO_CASE_STUDIES.some((c) => c.slug === hash)) {
        setActiveFilter('all');
        setExpandedSlug(hash);
        const el = document.getElementById(hash);
        if (el) {
          setTimeout(() => {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 80);
        }
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const filteredStudies = PORTFOLIO_CASE_STUDIES.filter((s) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'web') return s.serviceHref.includes('website-development');
    if (activeFilter === 'mobile') return s.serviceHref.includes('mobile-applications');
    return s.serviceHref.includes('digital-marketing');
  });

  return (
    <section
      id="client-case-studies"
      className="py-14 sm:py-20 lg:py-24 bg-[var(--canvas)] text-[var(--text-primary)] border-b border-[var(--border)] transition-colors duration-200"
      aria-labelledby="portfolio-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 sm:mb-14 gap-6">
          <div className="max-w-2xl">
            <span className="heading-focus-underline text-xs font-mono font-bold uppercase tracking-widest text-[var(--accent)]">
              Verified Client Case Studies
            </span>
            <h2
              id="portfolio-heading"
              className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight mt-3 font-display"
            >
              <StaggeredText text="Real Clients." />{' '}
              <StaggeredText text="Measured Outcomes." isShimmer />
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[var(--text-muted)] font-normal">
              Inspect live deployments, organic SEO turnarounds, TrustOps uplifts, and production applications engineered by Tech22Blocks.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] self-start lg:self-end"
            role="tablist"
            aria-label="Filter case studies by discipline"
          >
            {[
              { id: 'all', label: 'All Projects (4)' },
              { id: 'web', label: 'Web Platforms' },
              { id: 'mobile', label: 'Mobile Apps' },
              { id: 'marketing', label: 'SEO & GEO' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab.id}
                onClick={() => setActiveFilter(tab.id as FilterTab)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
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

        {/* Full Client Case Study Showcase Cards */}
        <div className="space-y-8 sm:space-y-12">
          {filteredStudies.map((study) => {
            const isExpanded = expandedSlug === study.slug;

            return (
              <article
                key={study.slug}
                id={study.slug}
                className="scroll-mt-24 group relative rounded-3xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)]/60 shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Quadrant Glow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-12 -right-12 w-56 h-56 rounded-bl-full bg-gradient-to-bl ${study.accentGradient} opacity-[0.12] group-hover:opacity-[0.22] transition-opacity duration-500 blur-md`}
                />

                <div className="p-6 sm:p-8 lg:p-10 relative z-10 space-y-8">
                  {/* Top Row: Real Client Logo, Category & Live External Links */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[var(--border)]">
                    <div className="flex flex-wrap items-center gap-3.5">
                      <ClientLogoBadge study={study} />
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/25 text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--accent)]">
                            {study.category}
                          </span>
                          <span className="text-[11px] font-mono text-[var(--text-muted)] flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-[var(--accent)]" />
                            <span>{study.location}</span>
                          </span>
                        </div>
                        {study.founderOrEntity && (
                          <div className="text-xs font-mono text-[var(--text-muted)]">
                            {study.founderOrEntity} &bull; {study.timeline}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {study.playStoreUrl && (
                        <a
                          href={study.playStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold bg-emerald-500/15 hover:bg-emerald-500 text-emerald-500 hover:text-white border border-emerald-500/30 transition-all"
                        >
                          <Smartphone className="w-3.5 h-3.5" />
                          <span>Google Play App</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {study.liveUrl && (
                        <a
                          href={study.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white shadow-sm transition-all"
                        >
                          <Globe className="w-3.5 h-3.5" />
                          <span>Visit Live Site</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Main 12-Col Grid: Narrative + KPIs on Left, Interactive Proof Stage on Right */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left Content Column */}
                    <div className="lg:col-span-6 space-y-6">
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] font-display tracking-tight leading-snug">
                          {study.headline}
                        </h3>
                        <p className="mt-3 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                          {study.shortDesc}
                        </p>
                      </div>

                      {/* 3 KPI Outcome Cards */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {study.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="p-3.5 rounded-2xl bg-[var(--canvas)] border border-[var(--border)] space-y-1"
                          >
                            <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                              {metric.label}
                            </div>
                            <div className="text-sm sm:text-base font-extrabold font-mono text-[var(--accent)]">
                              {metric.value}
                            </div>
                            <div className="text-[11px] text-[var(--text-muted)] leading-snug">
                              {metric.note}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Tech Stack & Service Link */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="flex flex-wrap gap-2">
                          {study.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border)] text-[11px] font-mono text-[var(--text-primary)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <Link
                          href={study.serviceHref}
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--accent)] hover:underline"
                        >
                          <Layers className="w-3.5 h-3.5" />
                          <span>Service: {study.serviceType}</span>
                        </Link>
                      </div>

                      {/* Expand Toggle Button */}
                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedSlug(isExpanded ? null : study.slug)
                          }
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--surface-elevated)] hover:bg-[var(--accent)] text-[var(--text-primary)] hover:text-white border border-[var(--border)] hover:border-[var(--accent)] text-xs font-mono font-bold transition-all cursor-pointer"
                        >
                          <span>
                            {isExpanded
                              ? 'Hide Detailed Case Study'
                              : 'Inspect Challenge, Strategy & Results'}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-300 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    {/* Right Interactive Showcase Stage */}
                    <div className="lg:col-span-6 space-y-4">
                      <InteractiveCaseVisual study={study} />

                      {/* Verified Client Testimonial if Present (DogIndeed Rushil Rai) */}
                      {study.testimonial && (
                        <div className="p-4 sm:p-5 rounded-2xl bg-[var(--accent)]/[0.06] border border-[var(--accent)]/25 space-y-2.5">
                          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--accent)] uppercase tracking-wider">
                            <Quote className="w-4 h-4" />
                            <span>Verified Founder Testimonial</span>
                          </div>
                          <p className="text-xs sm:text-sm italic text-[var(--text-primary)] leading-relaxed">
                            &ldquo;{study.testimonial.quote}&rdquo;
                          </p>
                          <div className="text-xs font-bold text-[var(--text-muted)] font-mono">
                            &mdash; {study.testimonial.author}, {study.testimonial.role}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Expanded Case Study Architecture & Transformation Details */}
                  {isExpanded && (
                    <div className="pt-6 border-t border-[var(--border)] space-y-6 animate-fadeIn">
                      {/* Challenge + Strategy Phases */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        <div className="lg:col-span-4 p-5 rounded-2xl bg-[var(--canvas)] border border-[var(--border)] space-y-2">
                          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-500">
                            <ShieldCheck className="w-4 h-4" />
                            <span>The Challenge</span>
                          </div>
                          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                            {study.challenge}
                          </p>
                        </div>

                        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {study.solutionPhases.map((phase) => (
                            <div
                              key={phase.title}
                              className="p-5 rounded-2xl bg-[var(--canvas)] border border-[var(--border)] space-y-2.5"
                            >
                              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[var(--accent)]">
                                <TrendingUp className="w-4 h-4" />
                                <span>{phase.title}</span>
                              </div>
                              <ul className="space-y-2">
                                {phase.points.map((pt, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start gap-2 text-xs text-[var(--text-muted)] leading-relaxed"
                                  >
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                                    <span>{pt}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Before / After Comparison Table when applicable */}
                      {study.beforeAfter && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-5 rounded-2xl bg-amber-500/[0.06] border border-amber-500/25 space-y-2.5">
                            <div className="text-xs font-mono font-bold uppercase tracking-wider text-amber-500">
                              {study.beforeAfter.beforeLabel}
                            </div>
                            <ul className="space-y-1.5 text-xs text-[var(--text-muted)]">
                              {study.beforeAfter.beforeItems.map((b) => (
                                <li key={b}>&bull; {b}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="p-5 rounded-2xl bg-emerald-500/[0.08] border border-emerald-500/30 space-y-2.5">
                            <div className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-500">
                              {study.beforeAfter.afterLabel}
                            </div>
                            <ul className="space-y-1.5 text-xs text-[var(--text-primary)] font-medium">
                              {study.beforeAfter.afterItems.map((a) => (
                                <li key={a} className="flex items-start gap-2">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                                  <span>{a}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-12 sm:mt-16 p-6 sm:p-8 rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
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
