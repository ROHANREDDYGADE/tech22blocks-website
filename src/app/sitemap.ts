import { MetadataRoute } from 'next';
import { COMPANY } from '@/data/company';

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

