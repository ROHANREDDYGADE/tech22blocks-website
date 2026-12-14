'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  Globe,
  Search,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { PortfolioCaseStudy } from '@/data/portfolioCases';
import { getAssetUrl } from '@/utils/assets';

interface ClientLogoProps {
  study: PortfolioCaseStudy;
  sizes?: string;
  objectAlign?: 'left' | 'center';
}

/** Theme-aware client logo renderer supporting single or light/dark logo variants. */
export function ClientLogoImage({
  study,
  sizes = '180px',
  objectAlign = 'left',
}: ClientLogoProps) {
  const alignClass = objectAlign === 'center' ? 'object-center' : 'object-left';
  const hasDualLogo = Boolean(study.logoDark && study.logoDark !== study.logoLight);

  if (hasDualLogo && study.logoDark) {
    return (
      <>
        <Image
          src={getAssetUrl(study.logoLight)}
          alt={`${study.client} logo`}
          fill
          sizes={sizes}
          className={`light-theme-only object-contain ${alignClass}`}
        />
        <Image
          src={getAssetUrl(study.logoDark)}
          alt={`${study.client} logo`}
          fill
          sizes={sizes}
          className={`dark-theme-only object-contain ${alignClass}`}
        />
      </>
    );
  }

  return (
    <Image
      src={getAssetUrl(study.logoLight)}
      alt={`${study.client} logo`}
      fill
      sizes={sizes}
      className={`object-contain ${alignClass}`}
    />
  );
}

interface ClientLogoBadgeProps {
  study: PortfolioCaseStudy;
  size?: 'sm' | 'md' | 'lg';
}

const BADGE_SIZE_CLASSES = {
  sm: { box: 'h-12 sm:h-14 px-3.5 rounded-xl', inner: 'h-9 sm:h-10 w-40 sm:w-48' },
  md: { box: 'h-14 sm:h-16 px-4 rounded-2xl', inner: 'h-10 sm:h-12 w-44 sm:w-52' },
  lg: { box: 'h-16 sm:h-[72px] px-5 rounded-2xl', inner: 'h-12 sm:h-14 w-52 sm:w-64' },
} as const;

/** Framed pill container displaying the verified partner brand mark. */
export function ClientLogoBadge({ study, size = 'md' }: ClientLogoBadgeProps) {
  const dims = BADGE_SIZE_CLASSES[size];

  return (
    <div
      className={`inline-flex items-center border transition-all ${dims.box} ${
        study.logoNeedsLightPill
          ? 'bg-white/95 border-slate-200 shadow-xs'
          : 'bg-[var(--surface-elevated)] border-[var(--border)]'
      }`}
    >
      <div className={`relative ${dims.inner}`}>
        <ClientLogoImage study={study} sizes="200px" />
      </div>
    </div>
  );
}

/** External client verification buttons (Google Play & Live Website). */
export function CaseStudyExternalLinks({
  study,
  compact = false,
}: {
  study: PortfolioCaseStudy;
  compact?: boolean;
}) {
  if (!study.playStoreUrl && !study.liveUrl) return null;

  const padClass = compact ? 'px-3 py-1.5 text-[11px]' : 'px-4 py-2.5 text-xs';

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {study.playStoreUrl && (
        <a
          href={study.playStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-xl font-mono font-bold bg-emerald-500/15 hover:bg-emerald-500 text-emerald-500 hover:text-white border border-emerald-500/30 transition-all ${padClass}`}
        >
          <Smartphone className="w-3.5 h-3.5" />
          <span>Google Play</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      )}
      {study.liveUrl && (
        <a
          href={study.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-xl font-mono font-bold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white shadow-sm transition-all ${padClass}`}
        >
          <Globe className="w-3.5 h-3.5" />
          <span>Visit Live Site</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      )}
    </div>
  );
}

function SerpDominanceProof() {
  const [serpAfter, setSerpAfter] = useState(true);

  return (
    <div className="rounded-2xl bg-[var(--canvas)] border border-[var(--border)] overflow-hidden shadow-lg">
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

      <div className="p-4 sm:p-5 space-y-3.5 min-h-[260px]">
        <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-[var(--surface)] border border-[var(--border)] text-xs text-[var(--text-primary)]">
          <Search className="w-3.5 h-3.5 text-[var(--accent)]" />
          <span className="font-mono">dogindeed</span>
        </div>

        {!serpAfter ? (
          <div className="space-y-3 animate-fadeIn">
            <div className="text-[11px] font-mono text-amber-500 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-lg">
              Showing results for <strong>dog indian</strong> &middot; Branded store missing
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
            <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg">
              <span>Pos #1 Brand Entity &middot; Official Sitelinks Live</span>
              <span className="font-bold flex-shrink-0 whitespace-nowrap">100% Organic</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--accent)]/40 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[var(--accent)]/15 border border-[var(--accent)]/30 flex items-center justify-center flex-shrink-0">
                  <Globe className="w-3.5 h-3.5 text-[var(--accent)]" />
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

function GeoTrustProof({ study }: { study: PortfolioCaseStudy }) {
  const [geoTab, setGeoTab] = useState<'geo' | 'trust'>('geo');

  return (
    <div className="rounded-2xl bg-[var(--canvas)] border border-[var(--border)] overflow-hidden shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[var(--surface-elevated)] border-b border-[var(--border)]">
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
          <span className="text-[11px] font-mono font-bold text-[var(--text-primary)]">
            Brand Trust &amp; AI Search Verification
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
                <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-mono font-bold flex-shrink-0 whitespace-nowrap">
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
                  bareboholiving.com &middot; Shopify D2C Catalog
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
                <div className="text-2xl font-extrabold font-mono text-amber-500 mt-1">66%</div>
                <div className="text-[11px] text-[var(--text-muted)] mt-1">May 2026 Audit</div>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                <div className="text-[10px] font-mono uppercase text-emerald-500 font-bold">
                  Post-Optimization (Month 1)
                </div>
                <div className="text-2xl font-extrabold font-mono text-emerald-500 mt-1">70%+</div>
                <div className="text-[11px] text-[var(--text-muted)] mt-1">80% APIVoid Clean</div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[var(--text-primary)] font-bold">
                  ScamAdviser Verification Progress
                </span>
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

function FintechAppProof({ study }: { study: PortfolioCaseStudy }) {
  const [saveiyTab, setSaveiyTab] = useState<'preview' | 'radar'>('radar');

  return (
    <div className="rounded-2xl bg-[var(--canvas)] border border-[var(--border)] overflow-hidden shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[var(--surface-elevated)] border-b border-[var(--border)]">
        <div className="flex items-center gap-2">
          <Smartphone className="w-3.5 h-3.5 text-emerald-500" />
          <span className="text-[11px] font-mono font-bold text-[var(--text-primary)]">
            Saveiy &middot; Android Play Store
          </span>
        </div>
        <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[var(--surface)] border border-[var(--border)]">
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
                  <strong>com.saveiy</strong> &middot; Free on Android
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="p-4 sm:p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
              <div>
                <div className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 font-bold uppercase">
                  Monthly Leak Prevented
                </div>
                <div className="text-lg font-extrabold font-mono text-[var(--text-primary)]">
                  ₹4,820 / mo &middot; 14 Leaks Killed
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-mono font-bold flex-shrink-0 whitespace-nowrap">
                DPDP 2023
              </span>
            </div>

            {[
              { name: 'Netflix Premium', info: 'UPI AutoPay · Cheaper plan alert', price: '₹649' },
              { name: 'Adobe Creative Cloud', info: 'Card mandate · Renews in 4d', price: '₹1,162' },
              {
                name: 'Forgotten Free Trials (3)',
                info: 'Trial expiry alert before charge',
                price: 'Flagged',
              },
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

function HospitalPortalProof({ study }: { study: PortfolioCaseStudy }) {
  const [aparnaView, setAparnaView] = useState<'specialties' | 'clinic'>('specialties');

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
            onClick={() => setAparnaView('specialties')}
            className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold transition-all cursor-pointer ${
              aparnaView === 'specialties'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            4 Departments
          </button>
          <button
            type="button"
            onClick={() => setAparnaView('clinic')}
            className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold transition-all cursor-pointer ${
              aparnaView === 'clinic'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            Clinic Showcase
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
              <span className="px-2 py-0.5 rounded-full bg-rose-500 font-bold flex-shrink-0 whitespace-nowrap">24/7 Emergency</span>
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

function EcommerceStoreProof({ study }: { study: PortfolioCaseStudy }) {
  const [storeTab, setStoreTab] = useState<'catalog' | 'showcase'>('catalog');

  return (
    <div className="rounded-2xl bg-[var(--canvas)] border border-[var(--border)] overflow-hidden shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[var(--surface-elevated)] border-b border-[var(--border)]">
        <div className="flex items-center gap-2">
          <Globe className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span className="text-[11px] font-mono font-bold text-[var(--text-primary)]">
            taazafal.com &middot; WooCommerce D2C
          </span>
        </div>
        <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[var(--surface)] border border-[var(--border)]">
          <button
            type="button"
            onClick={() => setStoreTab('catalog')}
            className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold transition-all cursor-pointer ${
              storeTab === 'catalog'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            Live Catalog
          </button>
          <button
            type="button"
            onClick={() => setStoreTab('showcase')}
            className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold transition-all cursor-pointer ${
              storeTab === 'showcase'
                ? 'bg-emerald-600 text-white'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            Storefront Hero
          </button>
        </div>
      </div>

      <div className="min-h-[260px]">
        {storeTab === 'showcase' ? (
          <div className="relative h-[260px] w-full bg-amber-50">
            <Image
              src={getAssetUrl(study.coverImage)}
              alt="Taazafal Fresh Fruits & Cold-Pressed Juice Storefront"
              fill
              sizes="480px"
              className="object-cover object-center"
            />
            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent text-white flex items-center justify-between gap-2 text-[11px] font-mono">
              <span>Warangal &bull; Hanamkonda &bull; Kazipet</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-600 font-bold flex-shrink-0 whitespace-nowrap">
                Free Delivery ₹299+
              </span>
            </div>
          </div>
        ) : (
          <div className="p-4 sm:p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
              <div>
                <div className="text-[10px] font-mono text-amber-700 dark:text-amber-400 font-bold uppercase">
                  WooCommerce Promo &amp; Cart Engine
                </div>
                <div className="text-sm sm:text-base font-extrabold font-mono text-[var(--text-primary)]">
                  30% Off First Order &middot; Free Delivery ₹299+
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-mono font-bold flex-shrink-0 whitespace-nowrap">
                INR Live
              </span>
            </div>

            {[
              { name: 'Root Revival & Tropitwist', info: 'Cold-Pressed Juices · Zero Added Sugar', price: '₹110' },
              { name: 'Taaza Cuts Subscription', info: 'Fresh-Cut Packs · Weekly / 15d / Monthly', price: '₹800–₹2,000' },
              { name: 'Dragon Fruit & Exotic Bowls', info: '25% Seasonal Offer · Quick Shop & Wishlist', price: '₹60' },
            ].map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)]"
              >
                <div>
                  <div className="text-xs font-bold text-[var(--text-primary)]">{item.name}</div>
                  <div className="text-[10px] font-mono text-[var(--text-muted)]">{item.info}</div>
                </div>
                <span className="text-xs font-mono font-extrabold text-[var(--accent)] flex-shrink-0 whitespace-nowrap">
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

/** Interactive proof widget tailored to each client engagement. */
export function InteractiveCaseVisual({ study }: { study: PortfolioCaseStudy }) {
  switch (study.interactiveProofType) {
    case 'serp-dominance':
      return <SerpDominanceProof />;
    case 'geo-trust':
      return <GeoTrustProof study={study} />;
    case 'fintech-app':
      return <FintechAppProof study={study} />;
    case 'ecommerce-store':
      return <EcommerceStoreProof study={study} />;
    case 'hospital-portal':
    default:
      return <HospitalPortalProof study={study} />;
  }
}
