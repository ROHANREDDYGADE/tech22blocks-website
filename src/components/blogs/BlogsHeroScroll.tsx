'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Feather, RotateCcw, ScrollText } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { getAssetUrl } from '@/utils/assets';

interface BlogsHeroScrollProps {
  onReadArticle: (slug: string) => void;
}

const DISPATCHES = [
  {
    num: '01',
    tab: 'Weak Models',
    slug: 'ai-is-not-killing-it-companies',
    date: 'February 2026',
    headline: "AI Is Not Killing IT Companies. It's Exposing Weak Business Models.",
    excerpt:
      'For decades, software agencies sold skilled hours. When AI compresses syntax generation, value shifts permanently from selling raw labor to owning business outcomes and intellectual property.',
    author: 'Shivasai Adepu',
    role: 'Director & CEO, Tech22Blocks',
  },
  {
    num: '02',
    tab: 'Code vs Sales',
    slug: 'ai-can-write-code-but-cant-sell',
    date: 'March 2026',
    headline: "AI Can Write Code, But It Can't Sell.",
    excerpt:
      'Automated code generation lowers technical barriers, yet listening deeply to real customer friction, framing honest product value, and earning lasting trust remain irreducibly human.',
    author: 'Shivasai Adepu',
    role: 'Director & CEO, Tech22Blocks',
  },
  {
    num: '03',
    tab: 'Plan B Grit',
    slug: 'plan-b-startup-resilience-software-execution',
    date: 'July 2025',
    headline: 'If Plan A Fails, Execute Plan B: Navigating Startup Execution.',
    excerpt:
      'Building independent technology companies without safety nets requires treating stalled assumptions as rapid engineering pivots while keeping quality and client transparency non-negotiable.',
    author: 'Shivasai Adepu',
    role: 'Director & CEO, Tech22Blocks',
  },
] as const;

/**
 * Interactive historical rollable manuscript parchment visualizing Founder Chronicles.
 * Automatically unrolls on load and supports interactive rolling/unrolling and dispatch switching.
 */
export default function BlogsHeroScroll({ onReadArticle }: BlogsHeroScrollProps) {
  const [isUnrolled, setIsUnrolled] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  // Automatic opening unroll motion right after mount
  useEffect(() => {
    const timer = setTimeout(() => setIsUnrolled(true), 220);
    return () => clearTimeout(timer);
  }, []);

  const current = DISPATCHES[activeIdx];

  return (
    <div className="relative flex flex-col items-center w-full max-w-[500px] mx-auto lg:ml-auto">
      {/* Subtle Ambient Desk Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-x-8 inset-y-6 bg-amber-500/15 dark:bg-sky-500/15 rounded-full blur-3xl pointer-events-none"
      />

      {/* Interactive Toggle & Dispatch Switcher Bar Above Scroll */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 w-full mb-3 px-1">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--canvas)] border border-[var(--border)] shadow-sm">
          {DISPATCHES.map((item, idx) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => {
                setActiveIdx(idx);
                setIsUnrolled(true);
              }}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all cursor-pointer ${
                activeIdx === idx
                  ? 'bg-[var(--accent)] text-white shadow-xs'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              Note {item.num}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsUnrolled((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--canvas)] hover:bg-[var(--accent)] text-[var(--text-primary)] hover:text-white border border-[var(--border)] hover:border-[var(--accent)] text-[11px] font-mono font-bold transition-all shadow-sm cursor-pointer"
        >
          {isUnrolled ? (
            <>
              <RotateCcw className="w-3 h-3" />
              <span>Roll Paper</span>
            </>
          ) : (
            <>
              <ScrollText className="w-3 h-3" />
              <span>Unroll Chronicle</span>
            </>
          )}
        </button>
      </div>

      {/* Top Wooden / Brass Scroll Roller Spindle */}
      <div className="relative z-20 w-full flex items-center select-none">
        {/* Left Finial Cap */}
        <div className="w-3.5 h-6 rounded-l-full bg-gradient-to-b from-amber-300 via-amber-600 to-amber-900 border border-amber-950/40 shadow-md flex-shrink-0" />
        {/* Main Cylindrical Roller */}
        <div
          className={`flex-1 h-5 rounded-sm bg-gradient-to-b from-amber-700 via-amber-800 to-amber-950 dark:from-slate-600 dark:via-slate-800 dark:to-slate-950 border-y border-amber-300/40 dark:border-sky-400/30 shadow-lg relative overflow-hidden transition-transform duration-700 ${
            isUnrolled ? 'scale-y-100' : 'scale-y-110'
          }`}
        >
          <div className="absolute inset-x-0 top-1 h-1 bg-white/20" />
        </div>
        {/* Right Finial Cap */}
        <div className="w-3.5 h-6 rounded-r-full bg-gradient-to-b from-amber-300 via-amber-600 to-amber-900 border border-amber-950/40 shadow-md flex-shrink-0" />
      </div>

      {/* Expandable Parchment Paper Sheet (Unrolls Vertically Like Historical Letter Paper) */}
      <div
        className={`relative z-10 w-[93%] overflow-hidden transition-all duration-700 ease-in-out border-x border-amber-800/25 dark:border-sky-400/25 shadow-2xl ${
          isUnrolled ? 'max-h-[430px] opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{
          backgroundImage:
            'repeating-linear-gradient(transparent, transparent 29px, rgba(148, 118, 66, 0.14) 30px)',
        }}
      >
        <div className="p-5 sm:p-7 bg-gradient-to-b from-[#FCF6E6]/95 via-[#FAF0D6]/95 to-[#F3E2BA]/95 dark:from-[#121C33]/95 dark:via-[#16223D]/95 dark:to-[#0F182D]/95 text-[#2C2113] dark:text-slate-100 space-y-4">
          {/* Crest Header + Star Seal */}
          <div className="flex items-center justify-between border-b border-amber-900/20 dark:border-sky-400/20 pb-3">
            <div className="flex items-center gap-2">
              <Feather className="w-4 h-4 text-amber-700 dark:text-sky-400" />
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-amber-800 dark:text-sky-300">
                Founder Chronicle &bull; {current.tab}
              </span>
            </div>
            <span className="text-[11px] font-mono text-amber-900/75 dark:text-slate-300">
              {current.date}
            </span>
          </div>

          {/* Illuminated Chronicle Headline & Letter Body */}
          <div className="space-y-2.5">
            <h3 className="text-lg sm:text-xl font-extrabold font-serif tracking-tight leading-snug text-[#1E150A] dark:text-white">
              &ldquo;{current.headline}&rdquo;
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-[#3E2F1B] dark:text-slate-200 font-medium">
              {current.excerpt}
            </p>
          </div>

          {/* Wax / Star Emblem Signature & Open Essay Link */}
          <div className="pt-3 border-t border-amber-900/20 dark:border-sky-400/20 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              {/* Official Tech22Blocks Wax Seal Medallion */}
              <div className="w-9 h-9 rounded-full bg-amber-700/15 dark:bg-sky-500/15 border border-amber-700/35 dark:border-sky-400/40 flex items-center justify-center p-1.5 flex-shrink-0">
                <div className="relative w-full h-full">
                  <Image
                    src={getAssetUrl('/images/tech22blocks-star-hd.png')}
                    alt="Tech22Blocks Seal"
                    fill
                    sizes="28px"
                    className="light-theme-only object-contain"
                  />
                  <Image
                    src={getAssetUrl('/images/tech22blocks-star-white-hd.png')}
                    alt="Tech22Blocks Seal"
                    fill
                    sizes="28px"
                    className="dark-theme-only object-contain"
                  />
                </div>
              </div>
              <div>
                <div className="text-xs font-extrabold italic font-serif text-[#1E150A] dark:text-white">
                  {current.author}
                </div>
                <div className="text-[10px] font-mono text-amber-900/75 dark:text-slate-300">
                  {current.role}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onReadArticle(current.slug)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[11px] font-mono font-bold shadow-sm transition-all cursor-pointer"
            >
              <span>Read Full Essay</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Wooden / Brass Scroll Roller Spindle */}
      <div className="relative z-20 w-full flex items-center select-none -mt-0.5">
        <div className="w-3.5 h-6 rounded-l-full bg-gradient-to-b from-amber-300 via-amber-600 to-amber-900 border border-amber-950/40 shadow-md flex-shrink-0" />
        <div className="flex-1 h-5 rounded-sm bg-gradient-to-b from-amber-700 via-amber-800 to-amber-950 dark:from-slate-600 dark:via-slate-800 dark:to-slate-950 border-y border-amber-300/40 dark:border-sky-400/30 shadow-xl relative overflow-hidden">
          <div className="absolute inset-x-0 top-1 h-1 bg-white/20" />
        </div>
        <div className="w-3.5 h-6 rounded-r-full bg-gradient-to-b from-amber-300 via-amber-600 to-amber-900 border border-amber-950/40 shadow-md flex-shrink-0" />
      </div>

      {/* Caption under scroll */}
      <p className="mt-3 text-[11px] font-mono text-[var(--text-muted)] text-center">
        Interactive Dispatch Scroll &bull; {COMPANY.blogs.length} Archived Essays
      </p>
    </div>
  );
}
