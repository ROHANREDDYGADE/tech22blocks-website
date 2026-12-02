import React from 'react';
import type { Metadata } from 'next';
import BlogsShowcase from '@/components/blogs/BlogsShowcase';
import FinalCTA from '@/components/FinalCTA';

export const metadata: Metadata = {
  title: 'Blogs & Insights — AI, Product Engineering & Founder Essays | Tech22Blocks',
  description:
    'Read founder perspectives by Shivasai Adepu and engineering architecture essays from Tech22Blocks on AI business models, durable software systems, and product strategy.',
};

export default function BlogsPage() {
  return (
    <div className="bg-[var(--canvas)] text-[var(--text-primary)] transition-colors duration-200">
      <BlogsShowcase />

      <FinalCTA
        eyebrow="Engineering & Founder Dialogue"
        titlePrimary="Have a technical challenge"
        titleAccent="worth discussing with our leadership?"
        description="Connect directly with Founder & CEO Shivasai Adepu and our architecture team for tailored engineering solutions, AI workflows, or product strategy."
        primaryCtaText="Schedule an Engineering Discussion"
      />
    </div>
  );
}
