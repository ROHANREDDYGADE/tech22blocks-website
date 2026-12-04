'use client';

import React from 'react';
import Image from 'next/image';
import { CheckCircle2, TrendingUp } from 'lucide-react';
import { getAssetUrl } from '@/utils/assets';

export default function PortfolioHeroVisual() {
  return (
    <div className="relative flex justify-center lg:justify-end">
      <div className="relative w-full max-w-[230px] sm:max-w-[440px] lg:max-w-[500px] aspect-square flex items-center justify-center">
        {/* Ambient Glow (matching Services default page hero) */}
        <div
          aria-hidden="true"
          className="absolute inset-4 bg-[var(--accent)]/15 rounded-full blur-3xl pointer-events-none transform-gpu animate-pulse"
        />

        {/* Floating 3D Animated Portfolio Illustration */}
        <div className="relative w-full h-full transform-gpu transition-transform duration-700 hover:scale-105 animate-[float_6s_ease-in-out_infinite]">
          <Image
            src={getAssetUrl('/images/portfolio-hero-3d.png')}
            alt="Shipped Healthcare Platforms, FinTech Mobile Apps & SEO Growth Systems"
            fill
            sizes="(max-width: 768px) 100vw, 480px"
            className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
            priority
          />
        </div>

        {/* Floating Metric Badge 1 (Bottom-Left — matching Services hero) */}
        <div className="hidden sm:flex absolute -bottom-2 -left-2 sm:bottom-4 sm:left-2 p-3 sm:p-3.5 rounded-2xl bg-[var(--surface-elevated)]/90 backdrop-blur-md border border-[var(--border)] shadow-xl items-center gap-3 pointer-events-none">
          <div className="w-9 h-9 rounded-xl bg-[var(--accent)]/10 text-[var(--accent)] flex items-center justify-center font-bold">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-[var(--text-primary)]">4 Live Deployments</div>
            <div className="text-[10px] font-mono text-[var(--text-muted)]">Web &bull; Mobile &bull; SEO &bull; GEO</div>
          </div>
        </div>

        {/* Floating Metric Badge 2 (Top-Right — matching Services hero) */}
        <div className="hidden sm:flex absolute -top-2 -right-2 sm:top-4 sm:right-2 p-3 sm:p-3.5 rounded-2xl bg-[var(--surface-elevated)]/90 backdrop-blur-md border border-[var(--border)] shadow-xl items-center gap-3 pointer-events-none">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-[var(--text-primary)]">Verified Client ROI</div>
            <div className="text-[10px] font-mono text-[var(--text-muted)]">Live Production Impact</div>
          </div>
        </div>
      </div>
    </div>
  );
}
