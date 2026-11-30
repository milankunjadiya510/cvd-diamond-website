import { site } from '../config/site';

/** Placeholder pages until Milestone 3: [title, introduction]. */
export const SECTIONS = {
  jewellery: ['Jewellery', 'Gold and silver jewellery set with laboratory-grown diamonds.'],
  'custom-design': ['Custom design', 'Send us your idea, sketch or CAD file, and choose a diamond from our stock.'],
  'for-jewellers': [
    'For jewellers',
    'Wholesale laboratory-grown diamonds and jewellery manufacturing, direct from our Surat cutting unit.',
  ],
  learn: ['Learn', 'Guides to CVD laboratory-grown diamonds, certificates, grading and prices.'],
  about: ['About us', 'How we cut and polish CVD rough in our Surat workshop.'],
  contact: ['Contact', `WhatsApp, email and our Surat office. ${site.hours}.`],
  'international-orders': [
    'International orders',
    'How we confirm your order on WhatsApp and email, payment by PayPal, Razorpay or bank transfer, shipping, import duties and currencies.',
  ],
} as const;

export type SectionKey = keyof typeof SECTIONS;
