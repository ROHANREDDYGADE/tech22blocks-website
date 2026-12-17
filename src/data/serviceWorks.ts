export interface ServiceWorkMetric {
  label: string;
  value: string;
  valueClass?: string;
}

export interface ServiceWorkDeliverable {
  label: string;
  value: string;
}

export interface ServiceShowcaseWork {
  indexNumber: string;
  domainLabel: string;
  liveTag: string;
  logoSrc: string;
  logoAlt: string;
  logoNeedsLightPill?: boolean;
  badgeText: string;
  badgeToneClass: string;
  previewImage: string;
  previewAlt: string;
  metrics: ServiceWorkMetric[];
  disciplineLabel: string;
  title: string;
  description: string;
  deliverablesHeading: string;
  deliverables: ServiceWorkDeliverable[];
  caseStudyHref: string;
  liveUrl: string;
  liveCtaLabel: string;
}

export const WEBSITE_SERVICE_WORKS: ServiceShowcaseWork[] = [
  {
    indexNumber: '01',
    domainLabel: 'aparnanursinghome.in',
    liveTag: '● LIVE CLIENT 01',
    logoSrc: '/images/clients/aparna-logo.png',
    logoAlt: 'Aparna Nursing Home',
    logoNeedsLightPill: true,
    badgeText: '24/7 Emergency Ready',
    badgeToneClass: 'bg-emerald-500/20 text-emerald-400',
    previewImage: '/images/clients/aparna-clinic-hero.webp',
    previewAlt: "Aparna Nursing Home Women's & Fertility Care",
    metrics: [
      { label: 'Clinical Verticals', value: 'IVF, Maternity & Laparoscopy' },
      { label: 'OP Hours', value: '11:00 AM – 7:00 PM' },
    ],
    disciplineLabel: 'Healthcare & Fertility Web Platform',
    title: 'Aparna Nursing Home',
    description:
      "A responsive, trust-driven digital hospital platform for Hanamkonda's established women's healthcare and fertility center (Est. 2014)—structuring IVF/IUI treatments, doctor consultation timings, and instant appointment flows.",
    deliverablesHeading: 'What we built',
    deliverables: [
      {
        label: 'Specialties',
        value: 'Fertility Care (IVF/ICSI), Maternity, Minimally Invasive Surgery & Gynaecology',
      },
      {
        label: 'Appointments',
        value: 'Mobile-friendly patient booking & 24/7 emergency access routing',
      },
      {
        label: 'Local SEO',
        value: 'Structured doctor directory & regional Warangal/Hanamkonda visibility',
      },
    ],
    caseStudyHref: '/portfolio/aparna-nursing-home/',
    liveUrl: 'https://aparnanursinghome.in/',
    liveCtaLabel: 'Visit aparnanursinghome.in',
  },
  {
    indexNumber: '02',
    domainLabel: 'taazafal.com',
    liveTag: '● LIVE CLIENT 02',
    logoSrc: '/images/clients/taazafal-logo.png',
    logoAlt: 'Taazafal',
    logoNeedsLightPill: true,
    badgeText: 'Free Delivery ₹299+',
    badgeToneClass: 'bg-emerald-500/20 text-emerald-400',
    previewImage: '/images/clients/taazafal-hero.webp',
    previewAlt: 'Taazafal Fresh Fruits & Cold-Pressed Juices E-Commerce Storefront',
    metrics: [
      { label: 'Subscription Tiers', value: '₹800 – ₹2,000', valueClass: 'text-emerald-400' },
      { label: 'Catalog Lines', value: '6+ Categories' },
    ],
    disciplineLabel: 'D2C E-Commerce Storefront · Quick Produce Delivery',
    title: 'Taazafal',
    description:
      'High-speed WooCommerce fresh produce and cold-pressed juice storefront serving Warangal, Hanamkonda & Kazipet—featuring variable subscription boxes (Taaza Cuts), promotional bundles, wishlist/compare tools, and ₹299+ free delivery rules.',
    deliverablesHeading: 'What we built',
    deliverables: [
      {
        label: 'Storefront',
        value: 'WooCommerce catalog across juices, smoothies, fresh-cut bowls & gift hampers',
      },
      {
        label: 'Subscriptions',
        value: 'Variable ₹800–₹2,000 weekly, 15-day & monthly Taaza Cuts recurring plans',
      },
      {
        label: 'Speed & UX',
        value: 'Quick Shop cart flow, Compare/Wishlist tools & Hostinger CDN caching',
      },
    ],
    caseStudyHref: '/portfolio/taazafal/',
    liveUrl: 'https://taazafal.com/',
    liveCtaLabel: 'Visit taazafal.com',
  },
];

export const DIGITAL_MARKETING_WORKS: ServiceShowcaseWork[] = [
  {
    indexNumber: '01',
    domainLabel: 'dogindeed.com',
    liveTag: '● LIVE CLIENT 01',
    logoSrc: '/images/clients/dogindeed-logo.png',
    logoAlt: 'DogIndeed',
    logoNeedsLightPill: false,
    badgeText: 'Pos #1 + Sitelinks',
    badgeToneClass: 'bg-emerald-500/20 text-emerald-400',
    previewImage: '/images/clients/dogindeed-showcase.jpg',
    previewAlt: 'DogIndeed Pet Care & Nutrition Storefront',
    metrics: [
      {
        label: 'Branded Issue Solved',
        value: 'Within 2 Months',
        valueClass: 'text-emerald-400',
      },
      { label: 'Ad Spend Required', value: '₹0 (Organic)' },
    ],
    disciplineLabel: 'Technical SEO & Brand Entity Authority',
    title: 'DogIndeed',
    description:
      'Executed a 3-phase Technical SEO and Brand Entity strategy for DogIndeed—eliminating unrelated "Indian pariah dog" search confusion within 2 months and capturing full Google Page-1 branded sitelinks by Month 3.',
    deliverablesHeading: 'What we delivered',
    deliverables: [
      {
        label: 'Technical SEO',
        value: 'Re-engineered URL structure, meta titles, XML sitemaps & Search Console setup',
      },
      {
        label: 'Brand Entity',
        value: 'Resolved unrelated breed search confusion so official pages lead on Google',
      },
      {
        label: 'SERP Sitelinks',
        value: 'Official site links surfaced for Contact Us, Dog Food, Royal Canin & Dog Treats',
      },
    ],
    caseStudyHref: '/portfolio/dogindeed/',
    liveUrl: 'https://dogindeed.com/',
    liveCtaLabel: 'Visit dogindeed.com',
  },
  {
    indexNumber: '02',
    domainLabel: 'bareboholiving.com',
    liveTag: '● LIVE CLIENT 02',
    logoSrc: '/images/clients/bareboho-logo-white.png',
    logoAlt: 'Bare Boho Living',
    logoNeedsLightPill: false,
    badgeText: '#1 ChatGPT GEO Pick',
    badgeToneClass: 'bg-sky-500/20 text-sky-400',
    previewImage: '/images/clients/bareboho-decor.png',
    previewAlt: 'Bare Boho Living Handcrafted Decor Storefront',
    metrics: [
      {
        label: 'ScamAdviser Score',
        value: '66% → 70%+ Lift',
        valueClass: 'text-emerald-400',
      },
      { label: 'APIVoid Rating', value: '80% Credibility' },
    ],
    disciplineLabel: 'SEO, Brand Trust & AI Search (GEO)',
    title: 'Bare Boho Living',
    description:
      'Scaled organic store authority, elevated ScamAdviser domain trust from 66% to 70%+ in Month 1, and implemented Generative Engine Optimization (GEO) positioning Bare Boho Living as #1 in ChatGPT sustainable boho décor recommendations.',
    deliverablesHeading: 'What we delivered',
    deliverables: [
      {
        label: 'Brand Trust',
        value: 'Business verification, security signals & ScamAdviser trust recovery',
      },
      {
        label: 'AI GEO',
        value: 'Structured eco-friendly & COD attributes ranked #1 in ChatGPT',
      },
      {
        label: 'Store SEO',
        value: 'Category optimization across wall decor, swings, lighting & furniture',
      },
    ],
    caseStudyHref: '/portfolio/bare-boho-living/',
    liveUrl: 'https://www.bareboholiving.com/',
    liveCtaLabel: 'Visit bareboholiving.com',
  },
];
