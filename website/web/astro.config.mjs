// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Pages kept out of the sitemap (they carry "noindex").
const NOINDEX = [
  '/shortlist/',
  // Keep Contact out of the sitemap until legal details, address, hours and reply time are confirmed.
  '/contact/',
];

// The site's public address. Canonical links, share images, the sitemap and the page links in
// WhatsApp and email inquiries are built from it. Set SITE_URL in the host's build settings
// (Cloudflare: Settings > Build > Variables and secrets), for example the workers.dev address
// until the real domain is connected. A .com address suits a worldwide audience.
const siteUrl = process.env.SITE_URL?.trim();

export default defineConfig({
  site: siteUrl ? (/^https?:\/\//.test(siteUrl) ? siteUrl : `https://${siteUrl}`) : 'https://www.example.com',
  trailingSlash: 'always',
  // The brand's only typeface. Astro downloads it at build time and serves it from this site.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Jost',
      cssVariable: '--font-jost',
      weights: [300, 400],
      styles: ['normal'],
      subsets: ['latin'],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap({ filter: (page) => !NOINDEX.some((path) => new URL(page).pathname === path) })],
});
