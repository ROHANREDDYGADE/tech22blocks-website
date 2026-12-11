import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { ServiceShowcaseWork } from '@/data/serviceWorks';
import { getAssetUrl } from '@/utils/assets';
import { StaggeredText } from '@/components/design-system/KineticTypography';

interface ServiceWorksSectionProps {
  id?: string;
  eyebrow?: string;
  subtitle: string;
  bgClassName?: string;
  works: ServiceShowcaseWork[];
}

/** Shared client works section for discipline service pages, alternating rows on desktop. */
export default function ServiceWorksSection({
  id = 'our-works',
  eyebrow = 'Live Client Deployments',
  subtitle,
  bgClassName = 'bg-[var(--surface)]',
  works,
}: ServiceWorksSectionProps) {
  if (works.length === 0) return null;

  return (
    <section
      id={id}
      className={`scroll-mt-20 py-8 sm:py-12 lg:py-14 border-b border-[var(--border)] ${bgClassName}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-20">
          <div className="mb-2">
            <span className="heading-focus-underline text-xs font-extrabold uppercase tracking-widest text-[var(--accent)] font-mono">
              {eyebrow}
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight font-display mb-3">
            <StaggeredText text="Our" />{' '}
            <StaggeredText text="Works" isShimmer />
          </h2>
          <p className="text-xs sm:text-sm lg:text-base text-[var(--text-muted)] leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="space-y-10 sm:space-y-24">
          {works.map((work, idx) => {
            const flipOnDesktop = idx % 2 === 1;
            const visualColOrder = flipOnDesktop ? 'lg:order-2' : '';
            const contentColOrder = flipOnDesktop ? 'lg:order-1' : '';

            return (
              <article
                key={work.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-14 items-center"
              >
                {/* Browser Frame Visual Column */}
                <div className={`lg:col-span-6 ${visualColOrder}`}>
                  <div className="wd-browser-window relative group">
                    <div className="wd-browser-bar">
                      <div className="wd-browser-dots">
                        <span className="bg-rose-500/80" />
                        <span className="bg-amber-500/80" />
                        <span className="bg-emerald-500/80" />
                      </div>
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        {work.domainLabel}
                      </span>
                      <span className="text-[10px] font-mono text-emerald-500 font-bold">
                        {work.liveTag}
                      </span>
                    </div>

                    <div className="bg-slate-950 p-4 sm:p-6 text-white space-y-3 sm:space-y-4 h-[265px] sm:h-[340px] overflow-y-auto scrollbar-thin">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-800 gap-3">
                        {work.logoNeedsLightPill ? (
                          <div className="inline-flex items-center bg-white/95 px-3 py-1.5 rounded-xl min-w-0">
                            <Image
                              src={getAssetUrl(work.logoSrc)}
                              alt={work.logoAlt}
                              width={180}
                              height={44}
                              className="h-8 sm:h-10 w-auto max-w-[140px] sm:max-w-[180px] object-contain"
                            />
                          </div>
                        ) : (
                          <Image
                            src={getAssetUrl(work.logoSrc)}
                            alt={work.logoAlt}
                            width={180}
                            height={48}
                            className="h-7 sm:h-10 w-auto max-w-[145px] sm:max-w-[180px] object-contain"
                          />
                        )}
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-mono whitespace-nowrap flex-shrink-0 ${work.badgeToneClass}`}
                        >
                          {work.badgeText}
                        </span>
                      </div>

                      <div className="relative h-36 rounded-xl overflow-hidden border border-slate-800">
                        <Image
                          src={getAssetUrl(work.previewImage)}
                          alt={work.previewAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 480px"
                          className="object-cover object-center"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                        {work.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="p-3 rounded-lg bg-slate-900 border border-slate-800"
                          >
                            <div className="text-slate-400 text-[10px]">{metric.label}</div>
                            <div
                              className={`font-bold text-sm mt-1 ${
                                metric.valueClass || 'text-white'
                              }`}
                            >
                              {metric.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Editorial Details Column */}
                <div className={`lg:col-span-6 space-y-4 ${contentColOrder}`}>
                  <span className="text-5xl sm:text-6xl font-extrabold font-mono text-[var(--accent)]/20 block leading-none select-none">
                    {work.indexNumber}
                  </span>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--accent)] block">
                    {work.disciplineLabel}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] font-display tracking-tight">
                    {work.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                    {work.description}
                  </p>

                  <div className="pt-2">
                    <div className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-primary)] mb-2">
                      {work.deliverablesHeading}
                    </div>
                    <dl className="space-y-1 border-t border-[var(--border)] pt-2 text-xs sm:text-sm">
                      {work.deliverables.map((deliv) => (
                        <div
                          key={deliv.label}
                          className="grid grid-cols-3 sm:grid-cols-4 gap-2 py-1.5 border-b border-[var(--border)]/60"
                        >
                          <dt className="font-bold text-[var(--text-primary)] col-span-1">
                            {deliv.label}
                          </dt>
                          <dd className="text-[var(--text-muted)] col-span-2 sm:col-span-3">
                            {deliv.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    <Link
                      href={work.caseStudyHref}
                      className="btn-offset inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-mono font-bold uppercase tracking-wider shadow-sm"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={work.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--surface-elevated)] hover:bg-[var(--canvas)] border border-[var(--border)] hover:border-[var(--accent)] text-xs font-mono font-semibold text-[var(--text-primary)] transition-all"
                    >
                      <span>{work.liveCtaLabel}</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
