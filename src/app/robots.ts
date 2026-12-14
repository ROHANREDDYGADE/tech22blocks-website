import { MetadataRoute } from 'next';

const AI_CRAWLERS = [
  // AI Search Bots
  'OAI-SearchBot',
  'PerplexityBot',
  'Claude-SearchBot',
  'Google-Extended',
  'Applebot-Extended',
  'DuckAssistBot',
  // AI Live User Agents
  'ChatGPT-User',
  'Perplexity-User',
  'Claude-User',
  // Traditional Search & Major Model Knowledge Bots
  'Googlebot',
  'bingbot',
  'GPTBot',
  'ClaudeBot',
  'Meta-ExternalAgent',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/products/voisage-ai/'],
      },
      {
        userAgent: AI_CRAWLERS,
        allow: '/',
        disallow: ['/products/voisage-ai/'],
      },
    ],
    sitemap: 'https://tech22blocks.in/sitemap.xml',
    host: 'https://tech22blocks.in',
  };
}
