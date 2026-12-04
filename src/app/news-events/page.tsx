import React from 'react';
import type { Metadata } from 'next';
import NewsLettersShowcase from '@/components/news/NewsLettersShowcase';
import FinalCTA from '@/components/FinalCTA';

export const metadata: Metadata = {
  title: 'News & Corporate Letters — Official Announcements & Annual Letter | Tech22Blocks',
  description:
    'Read official corporate announcements, annual leadership letters, VoiSage AI R&D dispatches, and DPIIT / MSME governance updates from RRK Software Technologies Private Limited (Tech22Blocks).',
};

export default function NewsEventsPage() {
  return (
    <div className="bg-[var(--canvas)] text-[var(--text-primary)] transition-colors duration-200">
      <NewsLettersShowcase />

      <FinalCTA
        eyebrow="Corporate & Partner Communications"
        titlePrimary="Need official documentation or"
        titleAccent="enterprise partnership verification?"
        description="Reach the office of Directors Shivasai Adepu and Rajkumar Adepu for press inquiries, statutory verification, vendor onboarding, or strategic collaborations."
        primaryCtaText="Contact Corporate Office"
      />
    </div>
  );
}
