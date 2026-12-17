'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Star3DEngine from '@/components/design-system/Star3DEngine';
import { StaggeredText } from '@/components/design-system/KineticTypography';
import { getAssetUrl } from '@/utils/assets';

export default function HeroSection() {
  return (
    <section 
      className="relative hero-viewport-fit w-full flex items-center justify-center bg-[var(--canvas)] text-[var(--text-primary)] overflow-hidden pt-[92px] pb-10 sm:pt-[108px] sm:pb-12 md:pt-[116px] md:pb-14 lg:pt-[96px] lg:pb-12 transition-colors duration-200"
      aria-label="Tech22Blocks Corporate Hero"
    >
      {/* Background Volumetric Vignette & Precision Grid */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Soft Ambient Radial Flares (Pure CSS radial-gradient glow — zero Gaussian blur GPU cost) */}
        <div
          className="hidden sm:block absolute top-[12%] left-[14%] w-[620px] max-w-full h-[520px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(14,165,233,0.11) 0%, rgba(14,165,233,0.03) 42%, transparent 72%)',
          }}
        />
        <div
          className="hidden sm:block absolute top-[20%] right-[14%] w-[580px] max-w-full h-[560px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(10,133,177,0.14) 0%, rgba(2,132,199,0.04) 44%, transparent 72%)',
          }}
        />

        {/* Micro-Grid with Radial Mask */}
        <div 
          className="absolute inset-0 opacity-[0.25]"
          style={{
            backgroundImage: `
              linear-gradient(to right, var(--border) 1px, transparent 1px),
              linear-gradient(to bottom, var(--border) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse at 50% 50%, black 35%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 50% 50%, black 35%, transparent 80%)'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Premium Architectural Typography */}
          <div className="md:col-span-7 space-y-5 md:space-y-6 lg:space-y-8">

            {/* Core Typography with Stagger and Clean Leading */}
            <div className="space-y-3 md:space-y-4 lg:space-y-5">
              <h1 
                className="font-extrabold text-[var(--text-primary)] tracking-[-0.035em] leading-[1.1] sm:leading-[1.12] text-[2.15rem] sm:text-5xl md:text-[2.85rem] lg:text-[3.35rem] xl:text-[4.15rem] 2xl:text-[4.65rem]"
              >
                <span className="block 2xl:whitespace-nowrap">
                  <StaggeredText text="Engineering software" />
                </span>
                <span className="block">
                  <StaggeredText text="that ships." isShimmer />
                </span>
              </h1>

              <p className="text-lg sm:text-3xl lg:text-[2rem] font-semibold text-[var(--text-primary)]/90 tracking-[-0.02em] leading-snug cursor-default">
                From ambitious ideas to enterprise-scale solutions.
              </p>
            </div>

            {/* Narrative */}
            <p className="text-sm sm:text-xl text-[var(--text-muted)] leading-relaxed max-w-2xl font-medium">
              We build proprietary technology products and develop tailored digital solutions that help businesses solve real-world challenges and move forward with confidence.
            </p>

            {/* Action Buttons with 180ms Hover Lift & Hard Offset Shadow */}
            <div className="pt-1 sm:pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <Link
                href="/contact/"
                className="inline-flex items-center justify-center px-6 py-3.5 sm:px-9 sm:py-4 text-xs sm:text-sm font-bold uppercase tracking-wider font-mono text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] rounded-xl shadow-[0_4px_20px_rgba(10,133,177,0.45)] btn-offset group"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/services/"
                className="inline-flex items-center justify-center px-6 py-3.5 sm:px-9 sm:py-4 text-xs sm:text-sm font-bold uppercase tracking-wider font-mono text-[var(--text-primary)] bg-[var(--surface-elevated)] hover:bg-[var(--surface)] border border-[var(--border)] rounded-xl shadow-sm btn-offset"
              >
                <span>Explore Our Capabilities</span>
              </Link>
            </div>

          </div>

          {/* Right Column: Interactive Rotating 3D Woven Star Engine (Single Responsive Instance) */}
          <div className="md:col-span-5 flex justify-center relative mt-1 md:mt-0">
            {/* Soft Ambient Aura */}
            <div
              className="w-[180px] h-[180px] md:w-[320px] md:h-[320px] lg:w-[480px] lg:h-[480px] absolute top-1/2 -translate-y-1/2 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(14,165,233,0.18) 0%, rgba(14,165,233,0.05) 48%, transparent 72%)',
              }}
              aria-hidden="true"
            />

            {/* Single Responsive Interactive Rotating Star Engine */}
            <div className="relative z-10 w-[168px] md:w-[280px] lg:w-[460px] max-w-full aspect-square flex items-center justify-center">
              <Star3DEngine
                size="100%"
                interactive={true}
                autoRotateSpeed={36}
                coordinatesClassName="hidden md:block"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
