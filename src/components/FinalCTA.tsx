import React from 'react';
import Link from 'next/link';
import { ArrowRight, Mail, Phone, MapPin, Clock } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { StarWatermark } from '@/components/StarEmblem';

export interface FinalCTAProps {
  eyebrow?: string;
  titlePrimary?: string;
  titleAccent?: string;
  description?: string;
  primaryCtaText?: string;
}

export default function FinalCTA({
  eyebrow = 'Initiate an Engineering Dialogue',
  titlePrimary = 'Have a project or product idea?',
  titleAccent = "Let's engineer something extraordinary together.",
  description = 'Whether you require a mission-critical web platform, an intelligent mobile app, custom enterprise software, or an early consultation on voice AI automation — our leadership and engineering team are ready to collaborate.',
  primaryCtaText = 'Schedule a Project Consultation',
}: FinalCTAProps = {}) {
  return (
    <section
      className="bg-[var(--surface-elevated)] text-[var(--text-primary)] border-t border-[var(--border)] py-8 sm:py-12 lg:py-14 relative overflow-hidden transition-colors duration-200"
      aria-labelledby="cta-heading"
    >
      {/* Background Volumetric Glow & Signature Star Watermark */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[var(--accent)]/[0.04] rounded-full blur-[140px] pointer-events-none transform-gpu"
      />

      <StarWatermark size={720} position="center" variant="white" opacity={0.02} rotate={-10} />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-4 sm:space-y-8">
          <div className="mb-1 sm:mb-2">
            <span className="heading-focus-underline text-xs sm:text-base font-bold uppercase tracking-wider font-mono text-[var(--accent)]">
              {eyebrow}
            </span>
          </div>

          <div className="text-center relative w-full">
            <h2
              id="cta-heading"
              className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-[-0.03em] leading-[1.18] sm:leading-[1.15] [text-wrap:balance]"
            >
              {titlePrimary}{' '}
              <span className="text-[var(--accent)] block sm:inline mt-0.5 sm:mt-0">{titleAccent}</span>
            </h2>
          </div>

          <p className="text-sm sm:text-lg text-[var(--text-muted)] max-w-2xl mx-auto leading-relaxed font-normal">
            {description}
          </p>

          <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4">
            <Link
              href="/contact/"
              className="btn-offset w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 sm:px-8 sm:py-4 text-xs font-semibold uppercase tracking-wider font-mono text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] rounded-xl shadow-lg transition-all duration-200 group"
            >
              <span>{primaryCtaText}</span>
              <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <a
              href={`mailto:${COMPANY.email}`}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 sm:px-7 sm:py-4 text-xs font-semibold uppercase tracking-wider font-mono text-[var(--text-primary)] bg-[var(--surface)] hover:bg-[var(--surface-elevated)] border border-[var(--border)] hover:border-[var(--accent)] rounded-xl transition-all duration-200 shadow-sm"
            >
              <Mail className="w-4 h-4 mr-2 text-[var(--accent)] flex-shrink-0" />
              <span className="break-all">{COMPANY.email}</span>
            </a>
          </div>

          {/* Quick Contact & Telemetry Info */}
          <div className="pt-5 sm:pt-7 mt-4 sm:mt-6 border-t border-[var(--border)] flex flex-wrap justify-center sm:grid sm:grid-cols-3 gap-2 sm:gap-4 text-[11px] sm:text-xs text-[var(--text-muted)] font-mono">
            <div className="card-surface px-3 py-2 sm:p-4 flex items-center justify-center gap-2 sm:gap-2.5">
              <Phone className="w-3.5 h-3.5 text-[var(--accent)] flex-shrink-0" />
              <span>{COMPANY.phoneDisplay}</span>
            </div>
            <div className="card-surface px-3 py-2 sm:p-4 flex items-center justify-center gap-2 sm:gap-2.5">
              <MapPin className="w-3.5 h-3.5 text-[var(--accent)] flex-shrink-0" />
              <span>Warangal, Telangana, India</span>
            </div>
            <div className="card-surface px-3 py-2 sm:p-4 flex items-center justify-center gap-2 sm:gap-2.5">
              <Clock className="w-3.5 h-3.5 text-[var(--accent)] flex-shrink-0" />
              <span>Direct Founder Engagement</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
