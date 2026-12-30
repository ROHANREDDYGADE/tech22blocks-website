import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { COMPANY } from '@/data/company';
import { ThemeProvider } from '@/context/ThemeContext';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#030712',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://tech22blocks.in'),
  title: {
    default: 'Tech22Blocks | Engineering Software That Ships — AI Products & Custom Solutions',
    template: '%s | Tech22Blocks (RRK Software Technologies Private Limited)',
  },
  description: 'Tech22Blocks (RRK Software Technologies Private Limited) builds proprietary software products including VoiSage AI and delivers custom enterprise solutions across web, mobile, cloud, and AI for organizations of all stages.',
  keywords: [
    'Tech22Blocks',
    'RRK Software Technologies Private Limited',
    'Website Development',
    'Mobile Application iOS Android',
    'UI UX Design',
    'Custom Software',
    'IT Consulting Advisory',
    'Web 3.0',
    'VoiSage AI Voice Assistant',
    'Warangal Software Company',
    'Telangana Technology Enterprise',
    'DPIIT Startup India Certified'
  ],
  authors: [{ name: 'Tech22Blocks' }, { name: 'Shivasai Adepu' }, { name: 'Rajkumar Adepu' }],
  creator: 'RRK Software Technologies Private Limited',
  publisher: 'RRK Software Technologies Private Limited',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://tech22blocks.in',
    siteName: 'Tech22Blocks',
    title: 'Tech22Blocks — Engineering Software That Ships',
    description: 'RRK Software Technologies Private Limited operating as Tech22Blocks. Proprietary intelligent products and custom digital solutions. From ambitious ideas to enterprise-scale solutions.',
    images: [
      {
        url: '/images/tech22blocks-logo.jpg',
        width: 1000,
        height: 180,
        alt: 'Tech22Blocks Official Logo',
      },
    ],
  },
  verification: {
    other: {
      'business-profile-verification': '-Wh3ewkNr2XYA4v1f_62jK62J1QdVdRK9Iav-kEhEsM',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Corporation',
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    url: 'https://tech22blocks.in',
    logo: 'https://tech22blocks.in/images/tech22blocks-star-round.png',
    foundingDate: '2025',
    founders: COMPANY.leadership.map((leader) => ({
      '@type': 'Person',
      name: leader.name,
      jobTitle: leader.role,
      ...('linkedin' in leader && leader.linkedin ? { sameAs: leader.linkedin } : {})
    })),
    address: {
      '@type': 'PostalAddress',
      streetAddress: '5-11-840',
      addressLocality: 'Hanamkonda, Warangal',
      addressRegion: 'Telangana',
      postalCode: '506009',
      addressCountry: 'IN'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: COMPANY.phone,
      contactType: 'customer service',
      email: COMPANY.email,
      availableLanguage: ['English', 'Telugu', 'Hindi']
    }
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Blocking script to prevent theme flash before paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('tech22blocks_theme');
                  var theme = stored || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
                  document.documentElement.setAttribute('data-theme', theme);
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('light');
                  } else {
                    document.documentElement.classList.add('light');
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-[var(--canvas)] text-[var(--text-primary)] antialiased selection:bg-sky-500/25 transition-colors duration-200">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
