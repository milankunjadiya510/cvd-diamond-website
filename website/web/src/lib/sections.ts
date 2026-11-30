import { site } from '../config/site';

/** Placeholder pages until Milestone 3: [title, introduction]. */
export const SECTIONS = {
  jewelry: ['Jewelry', 'Gold and silver jewelry set with laboratory-grown diamonds.'],
  'custom-design': ['Custom design', 'Send us your idea, sketch or CAD file, and choose a diamond from our stock.'],
  'for-jewelers': [
    'For jewelers',
    'Wholesale laboratory-grown diamonds and jewelry manufacturing, direct from our Surat cutting unit.',
  ],
  learn: ['Learn', 'Guides to CVD laboratory-grown diamonds, certificates, grading and prices.'],
  contact: ['Contact', `Call or WhatsApp ${site.phone}, or email ${site.email}. ${site.hours}.`],
  'international-orders': [
    'International orders',
    'How we confirm your order on WhatsApp and email, payment by PayPal, Razorpay or bank transfer, shipping, import duties and currencies.',
  ],
} as const;

export type SectionKey = keyof typeof SECTIONS;
