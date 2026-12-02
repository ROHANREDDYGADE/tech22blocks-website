'use client';

import React from 'react';
import Image from 'next/image';
import { getAssetUrl } from '@/utils/assets';
import { CheckCircle2 } from 'lucide-react';
// Temporarily hidden until original certificates are ready:
// import { useState, useEffect } from 'react';
// import { Eye, X } from 'lucide-react';
import { StaggeredText } from '@/components/design-system/KineticTypography';

interface CertItem {
  id: 'msme' | 'dpiit';
  lightLogoSrc: string;
  darkLogoSrc: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  badge: string;
  title: string;
  description: string;
  footerText: string;
  certificateImg: string;
  certificateTitle: string;
}

const CERTIFICATES: CertItem[] = [
  {
    id: 'msme',
    lightLogoSrc: '/images/msme-black-transparent.png',
    darkLogoSrc: '/images/msme-white-transparent.png',
    logoAlt: 'Ministry of MSME Govt. of India',
    logoWidth: 165,
    logoHeight: 54,
    badge: 'Govt. of India Registered',
    title: 'Ministry of MSME',
    description:
      'Officially registered under the Ministry of Micro, Small and Medium Enterprises, Govt. of India, upholding national enterprise standards.',
    footerText: 'Entity: RRK Software Technologies Pvt. Ltd.',
    certificateImg: '/images/certificates/msme-certificate.png',
    certificateTitle: 'MSME Udyam Registration Certificate',
  },
  {
    id: 'dpiit',
    lightLogoSrc: '/images/dpiit-official-transparent.png',
    darkLogoSrc: '/images/dpiit-official-transparent.png',
    logoAlt: 'DPIIT #StartupIndia Government of India Recognized',
    logoWidth: 185,
    logoHeight: 68,
    badge: '#StartupIndia Recognized',
    title: 'DPIIT Recognition',
    description:
      'Recognized by the Department for Promotion of Industry and Internal Trade (DPIIT) as a verified Indian technology startup.',
    footerText: 'Certificate: DPIIT Recognized Startup',
    certificateImg: '/images/certificates/dpiit-certificate.png',
    certificateTitle: 'DPIIT Certificate of Recognition',
  },
];

export default function AboutCertifications() {
  /* Temporarily hidden hover & fullscreen certificate preview (unhide when ready):
  const [hoveredCert, setHoveredCert] = useState<'msme' | 'dpiit' | null>(null);
  const [modalCert, setModalCert] = useState<'msme' | 'dpiit' | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (modalCert) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [modalCert]);

  const activeModalData = CERTIFICATES.find((c) => c.id === modalCert) || null;
  */

  return (
    <section
      id="verified-standards"
      className="relative py-10 sm:py-12 lg:py-14 bg-[var(--canvas)] text-[var(--text-primary)] border-b border-[var(--border)] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <div>
            <span className="heading-focus-underline text-xs font-mono font-semibold uppercase tracking-wider text-[var(--accent)]">
              Verified Standards
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight mt-2 font-display">
            <StaggeredText text="Certifications &" />{' '}
            <StaggeredText text="Recognition" isShimmer />
          </h2>
          <p className="mt-3 text-xs sm:text-sm lg:text-base text-[var(--text-muted)] font-normal">
            Operating with verified government registrations and statutory compliance.
          </p>
        </div>

        {/* 2 Official Certification Cards */}
        <div className="relative max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {CERTIFICATES.map((cert) => {
              return (
                <div
                  key={cert.id}
                  className="relative rounded-3xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)]/60 shadow-sm hover:shadow-xl z-10 transition-all duration-300 group"
                >
                  <div className="p-6 sm:p-8 flex flex-col justify-between h-full">
                    <div>
                      {/* Pure Transparent Logo Directly on Card Background */}
                      <div
                        className={`h-14 sm:h-16 inline-flex items-center mb-5 ${
                          cert.id === 'dpiit'
                            ? 'dark:bg-white/95 dark:px-3.5 dark:py-1.5 dark:rounded-xl'
                            : ''
                        }`}
                      >
                        <Image
                          src={getAssetUrl(cert.lightLogoSrc)}
                          alt={cert.logoAlt}
                          width={cert.logoWidth}
                          height={cert.logoHeight}
                          className="light-theme-only object-contain object-left max-h-14 w-auto"
                        />
                        <Image
                          src={getAssetUrl(cert.darkLogoSrc)}
                          alt={cert.logoAlt}
                          width={cert.logoWidth}
                          height={cert.logoHeight}
                          className="dark-theme-only object-contain object-left max-h-14 w-auto"
                        />
                      </div>

                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-[11px] font-mono font-semibold mb-2">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{cert.badge}</span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] font-display tracking-tight mb-2">
                        {cert.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed font-normal">
                        {cert.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-5 border-t border-[var(--border)] flex items-center justify-between gap-2 text-[11px] font-mono text-[var(--text-muted)]">
                      <span>{cert.footerText}</span>
                      {/* Temporarily hidden hover/click prompt:
                      <span className="inline-flex items-center gap-1 text-[var(--accent)] font-semibold">
                        <Eye className="w-3.5 h-3.5" />
                        <span>Hover / Click</span>
                      </span>
                      */}
                    </div>
                  </div>

                  {/* Temporarily hidden hover pop-out certificate:
                  <div
                    aria-hidden={!isHoverOpen}
                    onClick={(e) => {
                      e.stopPropagation();
                      setModalCert(cert.id);
                      setHoveredCert(null);
                    }}
                    className={`absolute z-50 bottom-[74%] md:bottom-[72%] left-1/2 -translate-x-1/2 md:translate-x-0 md:-left-16 lg:-left-32 xl:-left-40 pb-8 -mb-8 w-[92vw] max-w-[460px] md:w-[540px] md:max-w-[540px] lg:w-[620px] lg:max-w-[620px] transition-all duration-300 ease-out origin-bottom-right ${
                      isHoverOpen
                        ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto cursor-zoom-in'
                        : 'opacity-0 scale-75 translate-y-6 pointer-events-none'
                    }`}
                  >
                    <div className="relative rounded-[28px] bg-white dark:bg-slate-900 border-2 border-[var(--accent)] shadow-[0_32px_75px_-14px_rgba(10,133,177,0.52)] p-3 sm:p-4">
                      <div className="relative w-full aspect-[1000/680] rounded-[20px] overflow-hidden bg-white">
                        <Image
                          src={getAssetUrl(cert.certificateImg)}
                          alt={cert.certificateTitle}
                          fill
                          sizes="(max-width: 768px) 92vw, 620px"
                          className="object-contain"
                        />
                      </div>

                      <div className="pt-2 px-2 flex items-center justify-between text-[11px] font-mono text-slate-600 dark:text-slate-300">
                        <span className="font-semibold text-[var(--accent)]">
                          {cert.certificateTitle}
                        </span>
                        <span>Click to expand fullscreen</span>
                      </div>

                      <svg
                        aria-hidden="true"
                        viewBox="0 0 72 40"
                        className="hidden md:block absolute right-16 -bottom-[32px] w-16 h-9 pointer-events-none drop-shadow-md"
                      >
                        <path
                          d="M 4 0 C 18 0, 36 16, 54 38 C 40 18, 48 8, 62 0 Z"
                          className="fill-white dark:fill-slate-900"
                        />
                        <path
                          d="M 4 0 C 18 0, 36 16, 54 38 C 40 18, 48 8, 62 0"
                          fill="none"
                          stroke="var(--accent)"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                  */}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Temporarily hidden fullscreen certificate modal:
      {activeModalData && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/88 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setModalCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeModalData.certificateTitle}
        >
          <div
            className="w-full max-w-5xl flex items-center justify-between gap-4 mb-3 sm:mb-4 px-1"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 text-white">
              <CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0" />
              <span className="text-sm sm:text-lg font-bold font-display">
                {activeModalData.certificateTitle}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setModalCert(null)}
              aria-label="Close certificate view"
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-[var(--accent)] text-white border border-white/25 flex items-center justify-center transition-all shadow-lg cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative w-full max-w-5xl flex-1 max-h-[84vh] rounded-3xl bg-white border-2 border-[var(--accent)] shadow-2xl overflow-hidden p-2 sm:p-4 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-full min-h-[300px]">
              <Image
                src={getAssetUrl(activeModalData.certificateImg)}
                alt={activeModalData.certificateTitle}
                fill
                sizes="95vw"
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      )}
      */}
    </section>
  );
}
