// Single source for offers and prices shown across the site.
// Keep in sync with the GoFlow Data Sales Playbook.

/** Optional booking page (Cal.com, Google Calendar appointment page, etc.). Set VITE_BOOKING_URL to enable. */
export const BOOKING_URL: string = (import.meta.env.VITE_BOOKING_URL as string | undefined)?.trim() || '';

export const CONTACT_EMAIL = 'edgodalle@goflowdata.com';

export interface Offer {
  id: string;
  name: string;
  price: string;
  priceNote: string;
  summary: string;
  features: string[];
  cta: string;
  href: string;
  highlight?: boolean;
}

export const offers: Offer[] = [
  {
    id: 'health-check',
    name: 'Data Health Check',
    price: 'Free',
    priceNote: '30-minute call',
    summary: 'Find out where your e-commerce numbers break and what to fix first.',
    features: [
      '30-minute call about your stores, channels and reports',
      'One-page report within 48 hours',
      '3 fixes ranked by dollar impact',
      'No obligation',
    ],
    cta: 'Book free check',
    href: '/health-check',
  },
  {
    id: 'profit-dashboard',
    name: 'Profit Dashboard in 14 Days',
    price: 'From $3,500',
    priceNote: 'Fixed price',
    summary: 'True profit by product, channel and campaign — without hiring a data team.',
    features: [
      'Shopify, Amazon and Meta / Google / TikTok ads in BigQuery',
      'Modeled with dbt: fees, shipping, refunds and ad spend included',
      'Looker Studio dashboard of contribution margin',
      'Daily refresh and handover documentation',
    ],
    cta: 'Start with a free check',
    href: '/health-check',
    highlight: true,
  },
  {
    id: 'retainer',
    name: 'Data Team on Demand',
    price: 'From $2,000',
    priceNote: 'per month',
    summary: 'Ongoing data engineering without a full-time hire.',
    features: [
      'Pipeline monitoring and fixes',
      'New data sources and reports as you grow',
      'Monthly metrics review call',
      'AI automations as needed · cancel with 30 days’ notice',
    ],
    cta: 'Talk to us',
    href: '/contact?topic=retainer',
  },
];

export const offerNote = 'AI automation projects (order triage, document extraction, support tagging) are quoted separately, from $2,500. Projects: 50% upfront, 50% on handover.';

export const contactTopics = [
  { value: 'health-check', label: 'Free data health check' },
  { value: 'profit-dashboard', label: 'Profit Dashboard in 14 Days' },
  { value: 'retainer', label: 'Ongoing data support (retainer)' },
  { value: 'ai-automation', label: 'AI automation' },
  { value: 'other', label: 'Something else' },
] as const;
