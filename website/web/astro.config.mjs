// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Pages kept out of the sitemap (they carry "noindex").
const NOINDEX = [
  '/shortlist/',
  '/jewellery/',
  '/custom-design/',
  '/for-jewellers/',
  '/learn/',
  '/about/',
  '/contact/',
  '/international-orders/',
];

export default defineConfig({
  // Replace with the real domain before launch (a .com address suits a worldwide audience).
  site: 'https://www.example.com',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap({ filter: (page) => !NOINDEX.some((path) => new URL(page).pathname === path) })],
});
