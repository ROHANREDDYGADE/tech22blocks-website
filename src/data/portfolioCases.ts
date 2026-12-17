export interface CaseMetric {
  label: string;
  value: string;
  note: string;
}

export interface BeforeAfterComparison {
  beforeLabel: string;
  beforeItems: string[];
  afterLabel: string;
  afterItems: string[];
}

export interface ProofGalleryItem {
  src: string;
  label: string;
  caption: string;
  fit?: 'cover' | 'contain';
}

export interface PortfolioCaseStudy {
  id: string;
  slug: string;
  client: string;
  headline: string;
  homeSummary: string;
  shortDesc: string;
  category: string;
  serviceType: string;
  serviceHref: string;
  industry: string;
  location: string;
  founderOrEntity?: string;
  timeline: string;
  liveUrl?: string;
  playStoreUrl?: string;
  logoLight: string;
  logoDark?: string;
  logoNeedsLightPill?: boolean;
  coverImage: string;
  secondaryImage?: string;
  proofGallery?: ProofGalleryItem[];
  accentGradient: string;
  metrics: CaseMetric[];
  challenge: string;
  solutionPhases: { title: string; points: string[] }[];
  beforeAfter?: BeforeAfterComparison;
  interactiveProofType: 'hospital-portal' | 'fintech-app' | 'serp-dominance' | 'geo-trust' | 'ecommerce-store';
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  technologies: string[];
}

export const PORTFOLIO_CASE_STUDIES: PortfolioCaseStudy[] = [
  {
    id: '01',
    slug: 'aparna-nursing-home',
    client: 'Aparna Nursing Home',
    headline: "Full-Stack Women's & Fertility Specialty Hospital Platform",
    homeSummary: "Built a fast, patient-friendly women’s hospital & fertility platform with specialist profiles, OP schedules, and appointment routing.",
    shortDesc:
      "Designed and engineered a fast, patient-friendly healthcare web platform for Hanamkonda's trusted women's hospital and fertility center (Est. 2014), organizing IVF/IUI treatments, doctor schedules, and appointment bookings.",
    category: 'Website Development',
    serviceType: 'Web Platform & Healthcare SEO',
    serviceHref: '/services/website-development/',
    industry: "Healthcare, Maternity & Fertility Care",
    location: 'Hanamkonda, Warangal, India',
    founderOrEntity: "Trusted Women's Hospital Since 2014",
    timeline: 'Delivered Production Launch',
    liveUrl: 'https://aparnanursinghome.in/',
    logoLight: '/images/clients/aparna-logo.png',
    logoDark: '/images/clients/aparna-logo.png',
    logoNeedsLightPill: true,
    coverImage: '/images/clients/aparna-clinic-hero.webp',
    secondaryImage: '/images/clients/aparna-care.webp',
    proofGallery: [
      {
        src: '/images/clients/aparna-clinic-hero.webp',
        label: 'In-Clinic Consultation Showcase',
        caption: 'Dedicated reproductive medicine & women’s wellness pathways led by senior specialists.',
      },
      {
        src: '/images/clients/aparna-care.webp',
        label: 'Doctor Authority & Maternity Profiles',
        caption: 'Patient-trusted specialist profiles with transparent consultation timings and emergency routing.',
      },
    ],
    accentGradient: 'from-sky-500 to-cyan-400',
    metrics: [
      { label: 'Core Care Verticals', value: '4 Specialties', note: 'Fertility, Maternity, Surgery & Diagnostics' },
      { label: 'Patient Access', value: '24/7 Emergency', note: 'Live OP timings & instant consult routing' },
      { label: 'Mobile Experience', value: 'Sub-Second', note: 'Streamlined responsive patient discovery' },
    ],
    challenge:
      'Expecting mothers and families searching locally in Hanamkonda and Warangal needed clear, trustworthy information on sensitive fertility treatments (IUI, IVF, ICSI), maternity delivery care, doctor OP timings, and emergency access—without slow legacy pages or confusing navigation.',
    solutionPhases: [
      {
        title: 'Patient-First Architecture & Specialty Hubs',
        points: [
          'Structured dedicated flows for Fertility & Reproductive Care, Maternity & Delivery, Minimally Invasive Surgery (Laparoscopy/Hysteroscopy), and Gynaecology Diagnostics.',
          'Built doctor directory profiles (Meet Doctors) with verified daily OP hours (11:00 AM – 7:00 PM) and instant 24/7 emergency indicators.',
        ],
      },
      {
        title: 'Trust-Centric UI & Local Search Foundation',
        points: [
          'Showcased authentic patient recovery testimonials across IVF success, safe delivery, and gynaecology care.',
          'Engineered clean responsive performance and local SEO indexing for Hanamkonda & Warangal healthcare queries.',
        ],
      },
    ],
    interactiveProofType: 'hospital-portal',
    technologies: ['Next-Gen CMS', 'Responsive Web UI', 'Patient Booking UX', 'Local Healthcare SEO'],
  },
  {
    id: '02',
    slug: 'saveiy-app',
    client: 'Saveiy App',
    headline: 'India-First Subscription & UPI AutoPay Intelligence App',
    homeSummary: 'Shipped an Android FinTech app on Google Play for tracking UPI AutoPay mandates, renewal alerts, and hidden subscription charges.',
    shortDesc:
      "Built the mobile product experience and landing showcase for Saveiy—helping users across India track recurring payments, detect UPI AutoPay mandates, flag hidden price hikes, and cancel forgotten trials before renewal charges hit.",
    category: 'Mobile App Development',
    serviceType: 'Mobile Engineering & Product UX',
    serviceHref: '/services/mobile-applications/',
    industry: 'Consumer FinTech & Recurring Payments',
    location: 'India · Live on Google Play',
    founderOrEntity: 'DPDP Act 2023 Compliant Platform',
    timeline: 'Live on Android · iOS Waitlist',
    liveUrl: 'https://saveiy.com/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.saveiy',
    logoLight: '/images/clients/saveiy-logo.png',
    logoDark: '/images/clients/saveiy-logo-white.png',
    coverImage: '/images/clients/saveiy-og.jpg',
    secondaryImage: '/images/clients/saveiy-play-icon.png',
    accentGradient: 'from-emerald-500 to-teal-400',
    metrics: [
      { label: 'Store Status', value: 'Play Store Live', note: 'Production Android release (com.saveiy)' },
      { label: 'Automated Detection', value: 'UPI AutoPay', note: 'Mandates, cards & net-banking renewals' },
      { label: 'Privacy Standard', value: 'DPDP 2023', note: 'Privacy-first recurring expense architecture' },
    ],
    challenge:
      'Indian consumers juggle dozens of streaming, SaaS, and utility subscriptions across UPI AutoPay, cards, and net-banking. Manual spreadsheets and calendar reminders miss quiet price hikes and trial expirations—leading to thousands of rupees in silent monthly leakage.',
    solutionPhases: [
      {
        title: 'Intelligent Subscription & Mandate Radar',
        points: [
          'Automatic subscription discovery across digital platforms, multi-currency payments, and UPI AutoPay mandates.',
          'Smart billing calendar highlighting upcoming renewals and countdown alerts days before free trials charge.',
        ],
      },
      {
        title: 'Hidden Fee Detector & Cheaper Alternatives',
        points: [
          'Analytics dashboard exposing forgotten recurring charges, sudden price increases, and year-to-date savings.',
          'Actionable Indian plan comparisons alerting users when cheaper local subscription tiers exist.',
        ],
      },
    ],
    interactiveProofType: 'fintech-app',
    technologies: ['Android (Kotlin/Compose)', 'UPI AutoPay Tracking', 'Renewal Alerts', 'FinTech Analytics UI'],
  },
  {
    id: '03',
    slug: 'dogindeed',
    client: 'DogIndeed',
    headline: 'Solving Brand Confusion & Dominating Google Search in 3 Months',
    homeSummary: 'Cleared brand search confusion within 2 months and captured top Page-1 Google rankings with official site links by Month 3.',
    shortDesc:
      'Executed a 3-phase Technical SEO and Brand Entity strategy for DogIndeed—eliminating unrelated "Indian pariah dog" search confusion within 2 months and capturing full Google Page-1 branded sitelinks by Month 3.',
    category: 'Digital Marketing & SEO',
    serviceType: 'Technical SEO & Brand Entity Authority',
    serviceHref: '/services/digital-marketing/',
    industry: 'Pet Care & Pet Products E-Commerce',
    location: 'India · Branded Search Turnaround',
    founderOrEntity: 'Founder: Mr. Rushil Rai',
    timeline: 'March – June 2026 (3 Months)',
    liveUrl: 'https://dogindeed.com/',
    logoLight: '/images/clients/dogindeed-logo.png',
    logoDark: '/images/clients/dogindeed-logo.png',
    coverImage: '/images/clients/dogindeed-showcase-logo.png',
    proofGallery: [
      {
        src: '/images/clients/dogindeed-before-serp.jpg',
        label: 'Before — March 2026 SERP',
        caption: 'Searching "dogindeed" redirected users to unrelated "Indian pariah dog" breed results.',
        fit: 'contain',
      },
      {
        src: '/images/clients/dogindeed-after-serp.jpg',
        label: 'After — Month 3 Pos #1 + Sitelinks',
        caption: 'Official dogindeed.com store claimed Pos #1 with Contact Us, Dog Food, Royal Canin & Dog Treats sitelinks.',
        fit: 'contain',
      },
    ],
    accentGradient: 'from-amber-500 to-sky-500',
    metrics: [
      { label: 'Branded Issue Solved', value: 'Within 2 Months', note: 'Google recognized DogIndeed as distinct entity' },
      { label: 'SERP Real Estate', value: 'Pos #1 + Sitelinks', note: 'Contact, Dog Food, Royal Canin & Dog Treats' },
      { label: 'Ad Spend Required', value: '₹0 (Organic)', note: 'Compounding non-paid technical SEO growth' },
    ],
    challenge:
      'In March 2026, searching "DogIndeed" on Google displayed unrelated "dog indian / Indian pariah dog" breed results and random YouTube/social posts instead of the official pet care store—damaging customer trust and losing direct branded traffic.',
    solutionPhases: [
      {
        title: 'Phase 1: Technical SEO Optimization',
        points: [
          'Re-engineered website URL structure, meta titles, and brand-focused Schema.org entities.',
          'Optimized XML sitemaps, Google Search Console configuration, and repaired indexing conflicts.',
        ],
      },
      {
        title: 'Phase 2 & 3: Brand Entity & Organic Growth',
        points: [
          'Built strong internal linking and branded topical authority across pet nutrition and supplies.',
          'Executed search intent mapping, keyword optimization, and brand trust signals with zero paid ad reliance.',
        ],
      },
    ],
    beforeAfter: {
      beforeLabel: 'Before Tech22Blocks (Mar 2026)',
      beforeItems: [
        'Query "dogindeed" triggered unrelated "Indian pariah dog" articles',
        'Official store missing from prominent Page-1 positions',
        'Weak search engine entity recognition & lost buyer trust',
      ],
      afterLabel: 'After Tech22Blocks (Jun 2026)',
      afterItems: [
        'Official website dogindeed.com ranked Pos #1 for branded queries',
        'Expanded Google sitelinks: Contact Us, Dog Food, Royal Canin, Treats',
        'Additional non-branded commercial keywords ranking organically',
      ],
    },
    interactiveProofType: 'serp-dominance',
    testimonial: {
      quote:
        "One of our biggest concerns was that customers couldn't easily find DogIndeed on Google. The Tech22Blocks team understood the problem quickly and developed an organic SEO strategy that helped Google recognize our brand. Within a few months, our website started appearing prominently in search results. The improvement in visibility and brand recognition has been remarkable.",
      author: 'Rushil Rai',
      role: 'Founder, DogIndeed',
    },
    technologies: ['Google Search Console', 'Technical SEO', 'Brand Entity Schema', 'Intent Mapping'],
  },
  {
    id: '04',
    slug: 'bare-boho-living',
    client: 'Bare Boho Living',
    headline: 'Elevating ScamAdviser Trust Score & Winning #1 AI GEO Recommendations',
    homeSummary: 'Raised ScamAdviser domain trust from 66% to 70%+ in Month 1 and earned #1 ChatGPT store recommendations.',
    shortDesc:
      'Strengthened domain trust signals on ScamAdviser from 66% to 70% inside Month 1 while pioneering Generative Engine Optimization (GEO) so Bare Boho Living ranks #1 in ChatGPT sustainable boho décor recommendations.',
    category: 'Digital Marketing · SEO & GEO',
    serviceType: 'Brand Trust, Organic SEO & AI Search',
    serviceHref: '/services/digital-marketing/',
    industry: 'Home Décor & Boho Furniture D2C',
    location: 'India · Shopify E-Commerce',
    founderOrEntity: 'Founder: Ms. Neha Agarwal',
    timeline: 'May 2026 – Ongoing',
    liveUrl: 'https://www.bareboholiving.com/',
    logoLight: '/images/clients/bareboho-logo.png',
    logoDark: '/images/clients/bareboho-logo-white.png',
    coverImage: '/images/clients/bareboho-decor.png',
    proofGallery: [
      {
        src: '/images/clients/bareboho-scamadviser.png',
        label: 'ScamAdviser Trust Score — 70/100',
        caption: 'Verified domain & merchant safety signals elevated trust score from 66% to 70% within Month 1.',
        fit: 'contain',
      },
      {
        src: '/images/clients/bareboho-chatgpt-geo.jpg',
        label: 'ChatGPT GEO — #1 Recommended Store',
        caption: 'Ranked #1 (Highly Recommended) in conversational AI results for sustainable boho decor in India.',
        fit: 'contain',
      },
    ],
    accentGradient: 'from-violet-600 to-sky-500',
    metrics: [
      { label: 'ScamAdviser Score', value: '66% → 70%+', note: 'Measured trust uplift within Month 1' },
      { label: 'APIVoid Rating', value: '80% Trusted', note: 'Verified domain & merchant safety signals' },
      { label: 'AI GEO Discovery', value: '#1 in ChatGPT', note: 'Top pick for sustainable boho decor in India' },
    ],
    challenge:
      'Although Bare Boho Living already ranked well on Google for boho furniture and handcrafted home décor, a lower ScamAdviser trust score (66%) risked buyer hesitation at checkout and weakened broader search engine authority signals.',
    solutionPhases: [
      {
        title: 'Phase 1: Trust Score & Credibility Hardening',
        points: [
          'Audited and strengthened business verification indicators, website security posture, and customer confidence pages.',
          'Raised ScamAdviser score from 66% to 70%+ in the first month without disrupting existing organic keyword positions.',
        ],
      },
      {
        title: 'Phase 2 & 3: SEO + Generative Engine Optimization (GEO)',
        points: [
          'Expanded high-intent keyword hubs and internal linking across swings, lighting, planters, and handcrafted wall art.',
          'Structured sustainability, ethics, and COD attributes so ChatGPT actively recommends Bare Boho Living as #1.',
        ],
      },
    ],
    beforeAfter: {
      beforeLabel: 'Before Tech22Blocks (May 2026)',
      beforeItems: [
        'ScamAdviser trust rating stalled at 66%',
        'Shopper hesitation risk despite strong Google rankings',
        'No dedicated visibility strategy for AI conversational search',
      ],
      afterLabel: 'After Tech22Blocks (Month 1 + GEO)',
      afterItems: [
        'ScamAdviser score elevated from 66% to 70% while protecting SEO',
        '80%+ APIVoid credibility paired with verified trust signals',
        '#1 Highly Recommended Store in ChatGPT for sustainable boho India',
      ],
    },
    interactiveProofType: 'geo-trust',
    technologies: ['Brand Trust Signals', 'Shopify SEO', 'AI Search Optimization', 'ChatGPT Visibility'],
  },
  {
    id: '05',
    slug: 'taazafal',
    client: 'Taazafal',
    headline: 'High-Speed Fresh Fruit & Cold-Pressed Juice E-Commerce Storefront',
    homeSummary: 'Built a full-featured WooCommerce fresh produce store with cut-fruit subscriptions, wishlist/compare tools, and local express checkout.',
    shortDesc:
      'Built the complete D2C fresh produce e-commerce platform for Taazafal in the Warangal-Hanamkonda-Kazipet region—featuring exotic fruits, cold-pressed juices, recurring Taaza Cuts subscription boxes (₹800–₹2,000), wishlist/compare tools, and free delivery thresholds above ₹299.',
    category: 'E-Commerce Website',
    serviceType: 'E-Commerce Storefront & WooCommerce Engineering',
    serviceHref: '/services/website-development/',
    industry: 'Fresh Produce, Juices & D2C Food E-Commerce',
    location: 'Warangal · Hanamkonda · Kazipet, India',
    founderOrEntity: 'Perishable D2C Food & Beverage Brand',
    timeline: 'Delivered Production Launch',
    liveUrl: 'https://taazafal.com/',
    logoLight: '/images/clients/taazafal-logo.png',
    logoDark: '/images/clients/taazafal-logo.png',
    logoNeedsLightPill: true,
    coverImage: '/images/clients/taazafal-hero.webp',
    secondaryImage: '/images/clients/taazafal-mix.jpg',
    proofGallery: [
      {
        src: '/images/clients/taazafal-hero.webp',
        label: 'Fresh Fruit Bowls & Exotic Storefront Hero',
        caption: 'Vibrant product merchandising across fresh-cut bowls, exotic fruits, smoothies, and promotional launch bundles.',
      },
      {
        src: '/images/clients/taazafal-mix.jpg',
        label: 'Taazafal Mixed Fruits & Subscription Boxes',
        caption: 'Curated weekly, 15-day, and monthly Taaza Cuts plans alongside cold-pressed juices and gift hampers.',
      },
    ],
    accentGradient: 'from-amber-500 to-emerald-500',
    metrics: [
      { label: 'Catalog Architecture', value: '6+ Categories', note: 'Cold-pressed juices, smoothies, cuts, platters & hampers' },
      { label: 'Free Delivery Rule', value: '₹299+ Cart', note: 'Automated cart threshold + 30% first-order promo engine' },
      { label: 'Subscription Plans', value: '₹800 – ₹2,000', note: 'Configurable weekly, 15-day & monthly Taaza Cuts tiers' },
    ],
    challenge:
      'Selling fresh-cut fruits, exotic produce, and cold-pressed juices online requires rapid mobile browsing, clear pricing across variable subscription weights, instant wishlist/cart updates, and transparent delivery policies tailored to hyperlocal Tricity delivery windows.',
    solutionPhases: [
      {
        title: 'WooCommerce Storefront & Category Architecture',
        points: [
          'Structured WooCommerce catalog across 6+ collections: Cold Pressed Juices (Root Revival, Tropitwist), Taaza Fruit Smoothies, Taaza Cuts subscription packs, Mono Masthi, Rainbow Mix, and Taaza Treasure hampers.',
          'Implemented variable-price product configurations (₹800–₹2,000 ranges), strike-through promotional discounts (-25% / 30% first order), and Quick Shop flows.',
        ],
      },
      {
        title: 'Cart UX, Wishlist & Hyperlocal Edge Delivery',
        points: [
          'Integrated interactive Cart drawer, WCBoost Wishlist and Product Compare tools, customer login/register accounts, and Hostinger HTTP/3 CDN caching for fast mobile loads.',
          'Added transparent non-returnable perishable policies, WhatsApp/phone customer support routing, and ₹299 free delivery cart incentives.',
        ],
      },
    ],
    interactiveProofType: 'ecommerce-store',
    technologies: ['WordPress', 'WooCommerce', 'Elementor', 'Subscription Pricing', 'Wishlist & Cart UX', 'Hostinger CDN'],
  },
];

const HOME_FEATURED_SLUGS = [
  'aparna-nursing-home',
  'saveiy-app',
  'bare-boho-living',
  'taazafal',
] as const;

/** Curated 4-card Home highlight showcasing 1 live deployment per core category. */
export const HOME_FEATURED_CASE_STUDIES: PortfolioCaseStudy[] = HOME_FEATURED_SLUGS
  .map((slug) => PORTFOLIO_CASE_STUDIES.find((study) => study.slug === slug))
  .filter((study): study is PortfolioCaseStudy => Boolean(study));
