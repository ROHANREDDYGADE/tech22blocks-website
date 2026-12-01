'use client';

import React from 'react';
import { Shield, Sparkles } from 'lucide-react';
import { getAssetUrl } from '@/utils/assets';

export default function ProductsHeroConsole() {
  return (
    <div className="relative w-full flex justify-center lg:justify-end">
      <div className="relative w-full max-w-[380px] sm:max-w-[480px] lg:max-w-[540px] aspect-square flex items-center justify-center">
        {/* Soft Volumetric Glow Behind 3D Composition */}
        <div
          aria-hidden="true"
          className="absolute inset-6 bg-[var(--accent)]/18 rounded-full blur-3xl pointer-events-none transform-gpu animate-pulse"
        />

        {/* Crisp Orbital Halo Rings */}
        <div
          aria-hidden="true"
          className="absolute inset-8 sm:inset-10 rounded-full border border-dashed border-[var(--accent)]/30 animate-[spin_34s_linear_infinite] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-20 sm:inset-24 rounded-full border border-[var(--accent)]/15 animate-[spin_26s_linear_infinite_reverse] pointer-events-none"
        />

        {/* Centerpiece: Large Animated 3D Technologist Character at Laptop */}
        <div className="relative z-10 w-[84%] h-[84%] flex items-center justify-center transform-gpu transition-transform duration-700 hover:scale-105 animate-[float_6s_ease-in-out_infinite]">
          <img
            src={getAssetUrl('/images/products/animated/technologist-man.png')}
            alt="Tech22Blocks Product Builder — Animated 3D Illustration"
            className="w-full h-full object-contain drop-shadow-[0_24px_48px_rgba(10,133,177,0.34)]"
          />
        </div>

        {/* Floating Satellite 1 (Top-Left): Large Animated 3D AI Robot */}
        <div
          className="absolute top-6 left-2 sm:top-8 sm:left-3 z-20 pointer-events-none animate-[float_5.5s_ease-in-out_infinite]"
          style={{ animationDelay: '0.2s' }}
        >
          <img
            src={getAssetUrl('/images/products/animated/ai-robot.png')}
            alt="Autonomous AI Engine"
            className="w-16 h-16 sm:w-24 sm:h-24 object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.28)]"
          />
        </div>

        {/* Floating Satellite 2 (Bottom-Left): Large 3D Mobile App Node */}
        <div
          className="absolute bottom-14 left-1 sm:bottom-16 sm:left-2 z-20 pointer-events-none animate-[float_6.5s_ease-in-out_infinite]"
          style={{ animationDelay: '1.0s' }}
        >
          <img
            src={getAssetUrl('/images/products/animated/mobile-phone.png')}
            alt="Mobile Product Ecosystem"
            className="w-16 h-16 sm:w-24 sm:h-24 object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.28)]"
          />
        </div>

        {/* Floating Satellite 3 (Top-Right): Large Animated 3D Rocket */}
        <div
          className="absolute top-8 right-1 sm:top-10 sm:right-2 z-20 pointer-events-none animate-[float_5s_ease-in-out_infinite]"
          style={{ animationDelay: '0.6s' }}
        >
          <img
            src={getAssetUrl('/images/products/animated/rocket.png')}
            alt="Product Launch Pipeline"
            className="w-20 h-20 sm:w-28 sm:h-28 object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.28)]"
          />
        </div>

        {/* Floating Satellite 4 (Bottom-Right): 3D Studio Voice Microphone + Spinning Gear */}
        <div
          className="absolute bottom-14 right-2 sm:bottom-16 sm:right-4 z-20 flex items-end gap-1 pointer-events-none animate-[float_7s_ease-in-out_infinite]"
          style={{ animationDelay: '1.4s' }}
        >
          <img
            src={getAssetUrl('/images/products/animated/gear.png')}
            alt=""
            className="w-8 h-8 sm:w-11 sm:h-11 object-contain animate-[spin_14s_linear_infinite] drop-shadow-md"
          />
          <img
            src={getAssetUrl('/images/products/animated/studio-mic.png')}
            alt="VoiSage Voice AI"
            className="w-14 h-14 sm:w-20 sm:h-20 object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.28)]"
          />
        </div>

        {/* Compact Outer Frosted Metric Pill 1 (Extreme Top-Center/Left Edge, Never Obscuring Visuals) */}
        <div className="hidden sm:flex absolute -top-1 right-6 z-30 px-3 py-1.5 rounded-xl bg-[var(--surface-elevated)]/88 backdrop-blur-md border border-[var(--border)] shadow-lg items-center gap-2 pointer-events-none">
          <div className="w-6 h-6 rounded-lg bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <div className="leading-tight">
            <div className="text-[11px] font-bold text-[var(--text-primary)]">In-House R&amp;D Lab</div>
            <div className="text-[9px] font-mono text-[var(--text-muted)]">Built for Daily Friction</div>
          </div>
        </div>

        {/* Compact Outer Frosted Metric Pill 2 (Extreme Bottom-Center/Right Edge) */}
        <div className="hidden sm:flex absolute -bottom-1 left-6 z-30 px-3 py-1.5 rounded-xl bg-[var(--surface-elevated)]/88 backdrop-blur-md border border-[var(--border)] shadow-lg items-center gap-2 pointer-events-none">
          <div className="w-6 h-6 rounded-lg bg-[var(--accent)]/15 text-[var(--accent)] flex items-center justify-center">
            <Shield className="w-3.5 h-3.5" />
          </div>
          <div className="leading-tight">
            <div className="text-[11px] font-bold text-[var(--text-primary)]">100% Proprietary IP</div>
            <div className="text-[9px] font-mono text-[var(--text-muted)]">Tech22Blocks Originals</div>
          </div>
        </div>
      </div>
    </div>
  );
}
