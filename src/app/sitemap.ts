import { MetadataRoute } from 'next';
import { COMPANY } from '@/data/company';
import { PORTFOLIO_CASE_STUDIES } from '@/data/portfolioCases';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://tech22blocks.in';

  const routes = [
    '',
    '/about',
    '/services',
    ...COMPANY.services.map((s) => `/services/${s.id}`),
    '/products',
    '/products/voisage-ai',
    '/portfolio',
    ...PORTFOLIO_CASE_STUDIES.map((c) => `/portfolio/${c.slug}`),
    '/blogs',
    '/news-events',
    '/contact',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' || route === '/news-events' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}

