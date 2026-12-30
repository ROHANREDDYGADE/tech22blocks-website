'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { getAssetUrl } from '@/utils/assets';
import { StaggeredText } from '@/components/design-system/KineticTypography';
import { useNearViewportPreload } from '@/hooks/useNearViewportPreload';

export interface IndustryItem {
  id: string;
  num: string;
  title: string;
  description: string;
  deliverables: string[];
  image: string;
}

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: 'education',
    num: '01',
    title: 'Education',
    description: 'Learning apps, online classes and school management systems that keep students engaged.',
    deliverables: ['LMS Portals', 'Live Classrooms', 'Student Tracking'],
    image: '/images/industries/education.jpg',
  },
  {
    id: 'logistics',
    num: '02',
    title: 'Logistics',
    description: 'Fleet, delivery and warehouse software for smooth, trackable operations.',
    deliverables: ['Fleet GPS', 'Dispatch Routing', 'Warehouse Sync'],
    image: '/images/industries/logistics.jpg',
  },
  {
    id: 'social-network',
    num: '03',
    title: 'Social Networking',
    description: 'Community and social apps with real-time chat, feeds, and creator monetization tools.',
    deliverables: ['Real-Time Chat', 'Activity Feeds', 'Creator Tools'],
    image: '/images/industries/social-network.jpg',
  },
  {
    id: 'fitness',
    num: '04',
    title: 'Fitness',
    description: 'Workout, membership and coaching apps that keep members coming back.',
    deliverables: ['Workout Plans', 'Memberships', 'Coach Portals'],
    image: '/images/industries/fitness.jpg',
  },
  {
    id: 'travel',
    num: '05',
    title: 'Travel',
    description: 'Booking apps for hotels, trips, and travel services with real-time availability.',
    deliverables: ['Live Booking', 'Itinerary Sync', 'Hotel Inventory'],
    image: '/images/industries/travel.jpg',
  },
  {
    id: 'ecommerce',
    num: '06',
    title: 'E-commerce',
    description: 'Online stores and shopping apps with secure payments and easy order management.',
    deliverables: ['Storefront UI', 'Secure Checkout', 'Order Management'],
    image: '/images/industries/ecommerce.jpg',
  },
  {
    id: 'ondemand',
    num: '07',
    title: 'On Demand Services',
    description: 'Apps that connect customers with local services and verified technicians in a few taps.',
    deliverables: ['Provider Matching', 'Live Tracking', 'Instant Payouts'],
    image: '/images/industries/ondemand.jpg',
  },
  {
    id: 'health',
    num: '08',
    title: 'Health Services',
    description: 'Appointment, telemedicine and clinic apps that make healthcare easier to reach.',
    deliverables: ['Telemedicine', 'Appointments', 'Clinic Records'],
    image: '/images/industries/health.jpg',
  },
];

export default function IndustriesSection() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isInView, setIsInView] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement>(null);
  const industryImageUrls = React.useMemo(
    () => INDUSTRIES_DATA.map((ind) => getAssetUrl(ind.image)),
    []
  );
  const isImagesPreloaded = useNearViewportPreload(sectionRef, industryImageUrls);

  // SVSS Auto-cycling behavior: Cycles through the 8 cards every 2.4s while in view unless paused by user hover
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setIsInView(entries[0].isIntersecting);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || isHovered) return;

    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % INDUSTRIES_DATA.length);
    }, 2400);

    return () => clearInterval(timer);
  }, [isInView, isHovered]);

  return (
    <section 
      ref={sectionRef}
      id="industries"
      className="relative py-8 sm:py-12 lg:py-14 bg-[var(--canvas)] text-[var(--text-primary)] border-t border-[var(--border)] transition-colors duration-200 overflow-hidden"
      aria-labelledby="industries-heading"
    >
      {/* Background Volumetric Flares */}
      <div 
        aria-hidden="true" 
        className="hidden sm:block absolute top-1/3 -left-40 w-[600px] h-[600px] ambient-glow rounded-full pointer-events-none" 
      />
      <div 
        aria-hidden="true" 
        className="hidden sm:block absolute bottom-10 right-0 w-[500px] h-[500px] ambient-glow rounded-full pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header (SVSS Style Eyebrow + Subtitle) */}
        <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-12">
          <div className="mb-2 sm:mb-3">
            <span className="heading-focus-underline text-xs sm:text-sm font-bold uppercase tracking-wider font-mono text-[var(--accent)]">
              Industries
            </span>
          </div>

          <h2 id="industries-heading" className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-[-0.03em] leading-tight cursor-default">
            <StaggeredText text="Industries" />{' '}
            <StaggeredText text="We Serve" isShimmer />
          </h2>
          <p className="mt-2 sm:mt-3 text-sm sm:text-lg text-[var(--text-muted)] leading-relaxed font-normal">
            Experience across sectors means we already understand your customers and your workflows.
          </p>
        </div>

        {/* 1. Desktop Accordion Expanding Deck (Active at 940px+ including Mobile Desktop Mode) */}
        <div 
          className="hidden min-[940px]:flex w-full h-[430px] lg:h-[480px] gap-2.5 lg:gap-3.5 select-none"
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') setIsHovered(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') setIsHovered(false);
          }}
        >
          {INDUSTRIES_DATA.map((ind, idx) => {
            const isOpen = activeIdx === idx;

            return (
              <div
                key={ind.id}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
                style={{
                  flexGrow: isOpen ? 3.6 : 1,
                  flexBasis: '0px',
                }}
                className={`relative h-full rounded-[24px] overflow-hidden bg-slate-950 transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] cursor-pointer shadow-lg border ${
                  isOpen ? 'border-[var(--accent)]/60 shadow-2xl' : 'border-white/10'
                }`}
              >
                {/* Background Image with Subtle Focus Transition */}
                <Image
                  src={getAssetUrl(ind.image)}
                  alt={ind.title}
                  fill
                  sizes="(max-width: 1200px) 25vw, 400px"
                  loading={isImagesPreloaded ? 'eager' : 'lazy'}
                  decoding="async"
                  className={`object-cover object-center transition-all duration-700 ${
                    isOpen ? 'scale-105 saturate-100' : 'scale-100 saturate-75 opacity-70'
                  }`}
                />

                {/* Multi-stage High-Contrast Dark Gradient Overlay */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent transition-opacity duration-500 ${
                    isOpen ? 'opacity-90' : 'opacity-70'
                  }`} 
                />

                {/* Top Number Pill */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-slate-950/80 text-white border border-white/20 inline-flex items-center gap-1 shadow-sm">
                    <span>{ind.num}</span>
                    {isOpen && <span className="text-slate-400 font-normal">/ 08</span>}
                  </span>
                </div>

                {/* Bottom Body / Vertical Label */}
                <div className="absolute inset-x-0 bottom-0 p-5 z-20 flex flex-col justify-end">
                  
                  {/* When Card is Inactive / Closed: Elegant Vertical Rotated Pill Label */}
                  {!isOpen && (
                    <div className="flex justify-center pb-2">
                      <span 
                        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                        className="font-bold text-sm text-white tracking-wider px-2 py-3 rounded-full bg-slate-950/75 border border-white/20 whitespace-nowrap"
                      >
                        {ind.title}
                      </span>
                    </div>
                  )}

                  {/* When Card is Active / Open: Title, Workflow Scope & Deliverable Specs */}
                  {isOpen && (
                    <div className="space-y-2.5 animate-fadeIn">
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                        {ind.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-sm">
                        {ind.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {ind.deliverables.map((item) => (
                          <span
                            key={item}
                            className="px-2.5 py-1 rounded-md bg-white/15 border border-white/15 text-[11px] font-mono text-sky-100"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Filling Progress Bar (Fires during the 2.4s active window) */}
                  {isOpen && !isHovered && (
                    <div className="mt-4 w-full h-[3px] rounded-full bg-white/20 overflow-hidden">
                      <div 
                        style={{ animation: 'hp-ind-fill 2.4s linear forwards' }}
                        className="h-full bg-white origin-left"
                      />
                    </div>
                  )}

                </div>
              </div>
            );
          })}
        </div>

        {/* 2. Mobile Responsive Swipeable Cards Carousel (< 940px) */}
        <div className="flex min-[940px]:hidden items-center justify-between text-[11px] font-mono text-[var(--text-muted)] mb-2.5 px-0.5">
          <span>Swipe to explore sectors</span>
          <span>08 Industries &rarr;</span>
        </div>
        <div className="flex min-[940px]:hidden overflow-x-auto gap-3.5 sm:gap-4 pb-3 sm:pb-4 snap-x snap-mandatory scrollbar-none">
          {INDUSTRIES_DATA.map((ind) => (
            <div
              key={ind.id}
              className="relative w-[78vw] max-w-[310px] sm:max-w-[340px] flex-shrink-0 h-[330px] sm:h-[380px] snap-start rounded-[20px] sm:rounded-[24px] overflow-hidden border border-[var(--border)] shadow-md flex flex-col justify-between p-5 sm:p-6 bg-slate-900"
            >
              <Image
                src={getAssetUrl(ind.image)}
                alt={ind.title}
                fill
                sizes="340px"
                loading={isImagesPreloaded ? 'eager' : 'lazy'}
                decoding="async"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-slate-950/80 text-white border border-white/20">
                  {ind.num} <span className="text-slate-400 font-normal">/ 08</span>
                </span>
              </div>

              <div className="relative z-10 space-y-2">
                <h3 className="text-lg sm:text-xl font-extrabold text-white">
                  {ind.title}
                </h3>
                <p className="text-xs text-slate-200 font-normal leading-relaxed">
                  {ind.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {ind.deliverables.map((item) => (
                    <span
                      key={item}
                      className="px-2 py-0.5 rounded bg-white/10 border border-white/15 text-[10px] font-mono text-sky-100"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Call to Action strip */}
        <div className="mt-5 sm:mt-10 text-center">
          <Link
            href="/contact/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] shadow-lg shadow-[var(--accent)]/20 transition-all btn-offset"
          >
            <span>Discuss your industry</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
