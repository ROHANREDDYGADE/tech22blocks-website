'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, ExternalLink, Linkedin } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { getAssetUrl } from '@/utils/assets';

export default function Footer() {
  return (
    <footer className="relative bg-[#0A85B1] text-sky-100 overflow-hidden transition-colors duration-200">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 lg:py-9 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-x-4 gap-y-6 md:gap-7 lg:gap-6">

          {/* Company Column */}
          <div className="col-span-2 md:col-span-1 lg:col-span-2 space-y-2.5 sm:space-y-3">
            <div className="bg-white px-3.5 py-2 rounded-xl shadow-md inline-block">
              <div className="relative h-7 w-36 sm:h-8 sm:w-44">
                <Image
                  src={getAssetUrl('/images/tech22blocks-logo-transparent.png')}
                  alt="Tech22Blocks Logo"
                  fill
                  sizes="176px"
                  className="object-contain object-center"
                />
              </div>
            </div>
            
            <p className="text-sm font-bold text-white">{COMPANY.legalName}</p>
            <p className="text-sm text-sky-100/90 leading-snug max-w-sm font-normal">
              An engineering-first technology company delivering proprietary software products and custom digital solutions for ambitious organizations.
            </p>

            <div className="pt-1 flex items-center gap-2.5">
              <a
                href={COMPANY.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center transition-all duration-200 shadow-sm"
                aria-label="LinkedIn — Tech22Blocks"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center transition-all duration-200 shadow-sm cursor-pointer"
                aria-label="X (formerly Twitter) — Tech22Blocks"
                title="Tech22Blocks on X (formerly Twitter)"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <span className="text-xs font-mono text-sky-200/90">Operating as Tech22Blocks &bull; Est. 2025</span>
            </div>
          </div>

          {/* Explore Pages */}
          <div className="col-span-1 space-y-2 sm:space-y-2.5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">Explore</h3>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              {[
                { href: '/about/', label: 'About Us' },
                { href: '/portfolio/', label: 'Portfolio' },
                { href: '/blogs/', label: 'Blogs' },
                { href: '/news-events/', label: 'News & Letters' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sky-100/90 hover:text-white hover:translate-x-0.5 inline-block transition-all duration-150">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services — All 7 Official Services */}
          <div className="col-span-1 space-y-2 sm:space-y-2.5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">Our Services</h3>
            <ul className="space-y-1.5 text-xs sm:text-sm leading-snug">
              {[
                { href: '/services/website-development/', label: 'Website Development' },
                { href: '/services/mobile-applications/', label: 'Mobile Application Development' },
                { href: '/services/uiux-design/', label: 'UI/UX Design' },
                { href: '/services/custom-software/', label: 'Custom Software Development' },
                { href: '/services/it-consulting/', label: 'IT Consulting & Advisory' },
                { href: '/services/web3/', label: 'Web 3.0' },
                { href: '/services/digital-marketing/', label: 'Digital Marketing & SEO / GEO' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sky-100/90 hover:text-white hover:translate-x-0.5 inline-block transition-all duration-150">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-1 space-y-2 sm:space-y-2.5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">Contact</h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-start gap-2.5 text-sky-100/90 hover:text-white transition-colors group"
                >
                  <Mail className="w-4 h-4 mt-0.5 text-white flex-shrink-0" />
                  <span className="break-all">{COMPANY.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="flex items-center gap-2.5 text-sky-100/90 hover:text-white transition-colors group"
                >
                  <Phone className="w-4 h-4 text-white flex-shrink-0" />
                  {COMPANY.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sky-100/90">
                <MapPin className="w-4 h-4 mt-0.5 text-white flex-shrink-0" />
                <span className="leading-snug text-xs">
                  <strong className="block text-white font-medium mb-0.5">Registered Office:</strong>
                  {COMPANY.registeredAddress}
                </span>
              </li>
              <li className="pt-0.5">
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-white hover:text-sky-200 transition-colors"
                >
                  <span>Open Contact Form</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar with copyright & authentic recognition logos */}
        <div className="mt-6 sm:mt-7 pt-5 border-t border-white/20 flex flex-col lg:flex-row items-center justify-between text-[11px] sm:text-xs text-sky-100/90 gap-4">
          
          {/* Left: Copyright & Statutory Operating Entity */}
          <div className="text-center lg:text-left">
            <p className="text-white font-medium">
              &copy; 2026 RRK Software Technologies Private Limited. All rights reserved. Operating as Tech22Blocks.
            </p>
          </div>

          {/* Right: Authentic DPIIT #StartupIndia & MSME Recognition Marks (Original Official Colors on Transparent Background) */}
          <div className="flex items-center gap-4 sm:gap-7">
            {/* DPIIT #StartupIndia Official */}
            <div className="relative h-10 w-32 sm:h-14 sm:w-44 transition-opacity hover:opacity-90">
              <Image
                src={getAssetUrl('/images/dpiit-official-transparent.png')}
                alt="DPIIT #StartupIndia - Government of India Recognized"
                fill
                sizes="176px"
                className="object-contain object-center"
              />
            </div>

            <div className="h-8 sm:h-9 w-px bg-white/25" />

            {/* Ministry of MSME Official */}
            <div className="relative h-10 w-28 sm:h-14 sm:w-36 transition-opacity hover:opacity-90">
              <Image
                src={getAssetUrl('/images/msme-black-transparent.png')}
                alt="Ministry of MSME, Govt. of India Registered Enterprise"
                fill
                sizes="144px"
                className="object-contain object-center"
              />
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
