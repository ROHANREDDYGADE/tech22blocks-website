import React from 'react';
import type { Metadata } from 'next';
import AboutHeroWall from '@/components/about/AboutHeroWall';
import AboutPartnerIntro from '@/components/about/AboutPartnerIntro';
import AboutMissionPrism from '@/components/about/AboutMissionPrism';
import AboutWhatMakesDifferent from '@/components/about/AboutWhatMakesDifferent';
import AboutTwoPillars from '@/components/about/AboutTwoPillars';
import AboutLeadershipTeam from '@/components/about/AboutLeadershipTeam';
import AboutCultureLife from '@/components/about/AboutCultureLife';
import AboutCertifications from '@/components/about/AboutCertifications';
import FinalCTA from '@/components/FinalCTA';

export const metadata: Metadata = {
  title: 'About Us — Heritage, Mission & Leadership | Tech22Blocks',
  description: 'Operating under RRK Software Technologies Private Limited, Tech22Blocks combines generational business perspective with modern software craftsmanship.',
};

export default function AboutPage() {
  return (
    <div className="bg-[var(--canvas)] text-[var(--text-primary)] transition-colors duration-200">
      
      {/* 1. Hero Wall with 3D Perspective Animation */}
      <AboutHeroWall />

      {/* 2. Founders & Leadership Heritage (Father & Son: One Vision + Executive Team) */}
      <AboutLeadershipTeam />

      {/* 3. Your Trusted Technology Partner & Core Operating Metrics */}
      <AboutPartnerIntro />

      {/* 4. What We Do: Proprietary Products & Custom Engineering Pillars */}
      <AboutTwoPillars />

      {/* 5. Interactive Turning Prism: Mission, Vision & Values */}
      <AboutMissionPrism />

      {/* 6. What Makes Tech22Blocks Different */}
      <AboutWhatMakesDifferent />

      {/* 7. Life @ Tech22Blocks Culture & Builders Ethos */}
      <AboutCultureLife />

      {/* 8. Verified Standards: Official Recognition (MSME & DPIIT) */}
      <AboutCertifications />

      {/* 9. Final Call To Action */}
      <FinalCTA />
      
    </div>
  );
}
