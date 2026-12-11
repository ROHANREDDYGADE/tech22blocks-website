'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Feather, RotateCcw, ScrollText } from 'lucide-react';
import { getAssetUrl } from '@/utils/assets';

interface BlogsHeroScrollProps {
  onReadArticle: (slug: string) => void;
}

const DISPATCHES = [
  {
    num: '01',
    tab: 'Main Highlight',
    slug: 'shivasai-goal-towards-digital-competition',
    date: 'August 2026',
    headline: "Shivasai Adepu's Goal Towards Digital Competition with Tech22Blocks",
    excerpt:
      'Prioritizing long-term client trust, quality architecture, and 22 proprietary technology products over low-cost website competition.',
    author: 'Shivasai Adepu',
    role: 'Director & CEO, Tech22Blocks',
  },
  {
    num: '02',
    tab: 'AI & Humans',
    slug: 'can-ai-really-replace-humans-microsoft-outage',
    date: 'November 2026',
    headline: 'Can AI Really Replace Humans? The Microsoft Outage Lesson.',
    excerpt:
      'One global cloud disruption proved why AI tools amplify human teams yet real accountability, creativity, and human oversight stay irreplaceable.',
    author: 'Shivasai Adepu',
    role: 'Director & CEO, Tech22Blocks',
  },
  {
    num: '03',
    tab: 'SCAM Framework',
    slug: 'how-to-find-right-startup-idea-scam-framework',
    date: 'August 2026',
    headline: 'How to Find the Right Startup Idea? Use the SCAM Framework.',
    excerpt:
      'Substitute, Combine, Adapt, and Modify — a pragmatic lens for turning overlooked everyday business problems into scalable products.',
    author: 'Shivasai Adepu',
    role: 'Director & CEO, Tech22Blocks',
  },
] as const;

/**
 * Interactive Tech22Blocks-themed rollable chronicle visualizing Founder Essays.
 * Automatically unrolls on load and supports rolling/unrolling and dispatch switching.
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
      {/* Subtle Ambient Brand Glow (Logo Teal Palette) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-8 inset-y-6 bg-[#007FA2]/15 dark:bg-[#0A85B1]/20 rounded-full blur-3xl pointer-events-none"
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
                  ? 'bg-[#007FA2] dark:bg-[#0A85B1] text-white shadow-xs'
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
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--canvas)] hover:bg-[#007FA2] text-[var(--text-primary)] hover:text-white border border-[var(--border)] hover:border-[#007FA2] text-[11px] font-mono font-bold transition-all shadow-sm cursor-pointer"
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

      {/* Top Tech22Blocks Teal Scroll Roller Spindle */}
      <div className="relative z-20 w-full flex items-center select-none">
        {/* Left Finial Cap */}
        <div className="w-3.5 h-6 rounded-l-full bg-gradient-to-b from-[#38BDF8] via-[#007FA2] to-[#064E66] border border-[#053A4C]/40 shadow-md flex-shrink-0" />
        {/* Main Cylindrical Roller */}
        <div
          className={`flex-1 h-5 rounded-sm bg-gradient-to-b from-[#0EA5E9] via-[#007FA2] to-[#06526E] dark:from-[#0A85B1] dark:via-[#065A78] dark:to-[#04364A] border-y border-[#7DD3FC]/40 shadow-lg relative overflow-hidden transition-transform duration-700 ${
            isUnrolled ? 'scale-y-100' : 'scale-y-110'
          }`}
        >
          <div className="absolute inset-x-0 top-1 h-1 bg-white/25" />
        </div>
        {/* Right Finial Cap */}
        <div className="w-3.5 h-6 rounded-r-full bg-gradient-to-b from-[#38BDF8] via-[#007FA2] to-[#064E66] border border-[#053A4C]/40 shadow-md flex-shrink-0" />
      </div>

      {/* Expandable Blueprint Chronicle Sheet (Unrolls Vertically) */}
      <div
        className={`relative z-10 w-[93%] overflow-hidden transition-all duration-700 ease-in-out border-x border-[#007FA2]/30 dark:border-[#38BDF8]/30 shadow-2xl ${
          isUnrolled ? 'max-h-[440px] opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{
          backgroundImage:
            'repeating-linear-gradient(transparent, transparent 29px, rgba(0, 127, 162, 0.10) 30px)',
        }}
      >
        <div className="p-4 sm:p-7 bg-gradient-to-b from-white/95 via-[#F2FAFC]/95 to-[#E4F4F9]/95 dark:from-[#0E1A30]/95 dark:via-[#11223E]/95 dark:to-[#0A1629]/95 text-[#0F172A] dark:text-slate-100 space-y-3 sm:space-y-4">
          {/* Crest Header + Date */}
          <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-[#007FA2]/20 dark:border-[#38BDF8]/20 pb-2.5 sm:pb-3">
            <div className="flex items-center gap-2 min-w-0">
              <Feather className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#007FA2] dark:text-[#38BDF8] flex-shrink-0" />
              <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider sm:tracking-widest text-[#007FA2] dark:text-[#38BDF8]">
                Founder Chronicle &bull; {current.tab}
              </span>
            </div>
            <span className="text-[10px] sm:text-[11px] font-mono text-[#0A6E8F] dark:text-sky-200/80 flex-shrink-0 whitespace-nowrap">
              {current.date}
            </span>
          </div>

          {/* Dispatch Headline & Letter Body */}
          <div className="space-y-2">
            <h3 className="text-base sm:text-xl font-extrabold font-display tracking-tight leading-snug text-[#0F172A] dark:text-white">
              &ldquo;{current.headline}&rdquo;
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-[#334155] dark:text-slate-200 font-medium">
              {current.excerpt}
            </p>
          </div>

          {/* Tech22Blocks Emblem Seal Signature & Open Essay Button */}
          <div className="pt-3 border-t border-[#007FA2]/20 dark:border-[#38BDF8]/20 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              {/* Official Tech22Blocks Seal Medallion */}
              <div className="w-9 h-9 rounded-full bg-[#007FA2]/10 dark:bg-[#38BDF8]/15 border border-[#007FA2]/35 dark:border-[#38BDF8]/40 flex items-center justify-center p-1.5 flex-shrink-0">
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
                <div className="text-xs font-extrabold italic font-display text-[#0F172A] dark:text-white">
                  {current.author}
                </div>
                <div className="text-[10px] font-mono text-[#0A6E8F] dark:text-sky-200/80">
                  {current.role}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onReadArticle(current.slug)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#007FA2] hover:bg-[#0A6E8F] dark:bg-[#0A85B1] dark:hover:bg-[#0EA5E9] text-white text-[11px] font-mono font-bold shadow-sm transition-all cursor-pointer"
            >
              <span>Read Full Essay</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Tech22Blocks Teal Scroll Roller Spindle */}
      <div className="relative z-20 w-full flex items-center select-none -mt-0.5">
        <div className="w-3.5 h-6 rounded-l-full bg-gradient-to-b from-[#38BDF8] via-[#007FA2] to-[#064E66] border border-[#053A4C]/40 shadow-md flex-shrink-0" />
        <div className="flex-1 h-5 rounded-sm bg-gradient-to-b from-[#0EA5E9] via-[#007FA2] to-[#06526E] dark:from-[#0A85B1] dark:via-[#065A78] dark:to-[#04364A] border-y border-[#7DD3FC]/40 shadow-xl relative overflow-hidden">
          <div className="absolute inset-x-0 top-1 h-1 bg-white/25" />
        </div>
        <div className="w-3.5 h-6 rounded-r-full bg-gradient-to-b from-[#38BDF8] via-[#007FA2] to-[#064E66] border border-[#053A4C]/40 shadow-md flex-shrink-0" />
      </div>

      {/* Caption under scroll */}
      <p className="mt-3 text-[11px] font-mono text-[var(--text-muted)] text-center">
        Interactive Dispatch Scroll
      </p>
    </div>
  );
}
