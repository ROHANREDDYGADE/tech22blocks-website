import { NewsAudience, NewsItem } from '@/data/company';

export const AUDIENCE_OPTIONS: ('All Audiences' | NewsAudience)[] = [
  'All Audiences',
  'Clients & Partners',
  'Employees & Team',
  'Stakeholders & Investors',
  'Public & Media',
];

export const CATEGORY_OPTIONS: ('All Releases' | NewsItem['category'])[] = [
  'All Releases',
  'Annual Letter',
  'Product Update',
  'Company Milestone',
];

/** Visual style tokens mapping each intended audience to subtle, readable pill badges. */
export const AUDIENCE_BADGE_STYLES: Record<
  NewsAudience,
  { badge: string; dot: string }
> = {
  'Clients & Partners': {
    badge:
      'bg-[#007FA2]/10 dark:bg-[#38BDF8]/10 text-[#007FA2] dark:text-[#38BDF8] border-[#007FA2]/25 dark:border-[#38BDF8]/25',
    dot: 'bg-[#007FA2] dark:bg-[#38BDF8]',
  },
  'Employees & Team': {
    badge:
      'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    dot: 'bg-emerald-500',
  },
  'Stakeholders & Investors': {
    badge:
      'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25',
    dot: 'bg-indigo-500 dark:bg-indigo-400',
  },
  'Public & Media': {
    badge:
      'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25',
    dot: 'bg-amber-500 dark:bg-amber-400',
  },
};
