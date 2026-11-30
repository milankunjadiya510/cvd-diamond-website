// Business details shown across the site.
// Values in [brackets] are placeholders until the business confirms them.
export const site = {
  brand: 'YOUR BRAND',
  legalName: '[Legal company name]',
  address: '[Office address], Surat, Gujarat, India',
  gstin: '[GSTIN]',
  iec: '[IEC number]',
  // WhatsApp number in full international format, digits only (no +, spaces or dashes).
  whatsapp: '910000000000',
  email: 'enquiries@example.com',
  hours: 'Monday to Saturday, 10:00 to 19:00 Indian time (IST)',
  replyTime: '[reply time]',
  /** Accepted after the order details are confirmed with the customer on WhatsApp and email. */
  paymentMethods: ['PayPal', 'Razorpay', 'bank transfer'],
  // Pages carry "noindex" and a preview banner until launch, because the stock is sample data.
  preview: import.meta.env.PUBLIC_PREVIEW !== 'false',
} as const;

export type CurrencyCode = 'USD' | 'INR' | 'GBP' | 'EUR' | 'AUD' | 'JPY' | 'AED' | 'HKD';

export interface Currency {
  code: CurrencyCode;
  label: string;
  locale: string;
  /** Units of this currency per 1 US$. SAMPLE rates: replace with a daily rate feed before launch. */
  rate: number;
}

// Prices are set in US$. Other currencies are approximate conversions for display only.
export const currencies: Currency[] = [
  { code: 'USD', label: 'US$ US dollar', locale: 'en-GB', rate: 1 },
  { code: 'INR', label: '₹ Indian rupee', locale: 'en-IN', rate: 89 },
  { code: 'GBP', label: '£ British pound', locale: 'en-GB', rate: 0.79 },
  { code: 'EUR', label: '€ Euro', locale: 'en-IE', rate: 0.92 },
  { code: 'AUD', label: 'A$ Australian dollar', locale: 'en-GB', rate: 1.52 },
  { code: 'JPY', label: '¥ Japanese yen', locale: 'en-GB', rate: 150 },
  { code: 'AED', label: 'AED UAE dirham', locale: 'en-GB', rate: 3.6725 },
  { code: 'HKD', label: 'HK$ Hong Kong dollar', locale: 'en-GB', rate: 7.8 },
];

export const nav = [
  { href: '/laboratory-grown-diamonds/', label: 'Laboratory-grown diamonds' },
  { href: '/jewellery/', label: 'Jewellery' },
  { href: '/custom-design/', label: 'Custom design' },
  { href: '/for-jewellers/', label: 'For jewellers' },
  { href: '/learn/', label: 'Learn' },
  { href: '/about/', label: 'About' },
] as const;
