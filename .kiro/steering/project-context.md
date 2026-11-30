---
inclusion: always
---

# Project context: laboratory-grown (CVD) diamond website

## Business
- A Surat (India) company buys CVD rough, then cuts and polishes it in-house. It sells loose laboratory-grown diamonds and gold and silver jewellery set with them, plus custom jewellery orders.
- It sells worldwide, to retail buyers and wholesale to jewellers. The main markets after India are the USA, UK, Australia, Italy, Japan, UAE (Dubai) and Hong Kong.
- About 1,000 stones are in stock. Each is sold on its own with its own certificate (mostly IGI). There are no parcels.
- There is no showroom. Everything runs from the Surat office.
- **Ordering:** there is no online checkout. Customers enquire by WhatsApp or email, and the team confirms the order details with them on WhatsApp and email. The customer then pays in full, in advance, by PayPal, Razorpay or bank transfer. Shipping is worldwide by insured courier, using the service the customer prefers. The buyer pays import duties.
- Prices are set in US$. The other currencies (₹, £, A$, €, ¥, AED, HK$) are approximate conversions for display only.

## Wording rules (BIS IS 19469:2025, based on ISO 18323). Mandatory
- Always write "laboratory-grown diamond" or "laboratory-created diamond" in full. "CVD" may be added, for example "laboratory-grown diamond (CVD)".
- Never use "lab grown", "lab-grown", "lab created", "lab diamond" or "LGD" in site text.
- "Real", "genuine", "natural" and "precious" are reserved for natural diamonds. Never use "pure", "cultured", "nature's", "earth-friendly" or "eco-friendly" for these stones.
- The word "diamond" on its own means a natural diamond, so pair it with the full term.
- Always disclose the growth method and any post-growth treatment.
- `npm run build` runs `scripts/check-wording.mjs`, which fails the build on banned terms. Keep it passing.

## Writing style
- British spelling ("jewellery", "colour"), plain English, short sentences. Readers include non-native English speakers.
- Placeholders go in [square brackets] until the business confirms them.

## Tech
- Website: Astro 7 and Tailwind CSS 4, in `website/web/`. It is a static build, with small client scripts in `src/scripts/`.
- Stock data: `src/lib/stones.ts` `getStones()` currently reads `src/data/stones.sample.json` (sample data). Milestone 2 replaces it with Payload CMS (open source, PostgreSQL) and an Excel/CSV import.
- Shared logic lives in `src/lib/`: filters, the HTML renderers used by both the server and the browser, enquiry links (wa.me and mailto) and currency formatting.
- SEO: one H1 per page; unique titles and descriptions; Product (product snippet, not merchant listing) and BreadcrumbList structured data; trailing slashes; and noindex plus `Disallow: /` while `site.preview` is true.
- Performance budget: little JavaScript, no web fonts, and video that loads only when tapped. The target is a mobile Lighthouse score of 90 or more.
- Hosting plan: Cloudflare for the site, and a small server in India for the Payload admin.

## Open decisions (see website-brief.md)
- D18: trade prices on request, or behind a jeweller login.
- D19: offer "cut to order" from rough, like VRAI's "Cut for You".
- Still needed: a sample of the real stock list (Excel), the real WhatsApp number, email, company details, and exchange, buyback and return terms.
