# Seedlight Atelier website audit

- Scope: content, compliance, SEO, accessibility, UI/UX, responsive design, performance and development quality
- Audit date: November 30, 2026
- Build reviewed: Astro static site with sample loose-stone and jewelry data

## Executive result

The site has a fast and technically sound foundation. Static rendering, small scripts, one self-hosted font, preview-mode indexing protection, product pages, report links and prefilled inquiries all work well. The audit produced no broken internal links, missing titles or descriptions, duplicate titles, duplicate descriptions, H1 errors or malformed JSON-LD.

The site is **not ready for launch** because business identity, policies, terms, real stock, exact reports, and real media are still missing. (Hours and reply time were confirmed on December 1, 2026.) Preview mode correctly prevents the sample catalog from being indexed.

## Validation results

| Check | Result |
|---|---|
| `npm run check` | Pass: zero Astro/TypeScript diagnostics; Contact message regression checks pass |
| `npm run build` | Pass: 165 pages; terminology and American English checks pass |
| Internal links and assets | 0 broken |
| H1 | Exactly one on every page |
| Metadata | All pages have a title, description and canonical URL |
| Duplicate metadata | 0 duplicate titles; 0 duplicate descriptions |
| JSON-LD | All blocks parse; Product, BreadcrumbList, Organization, FAQPage, WebPage and ContactPage used |
| Mobile Lighthouse, representative pages | Performance 100, Accessibility 100, Best Practices 100 |
| Layout shift | 0 on every tested page |
| Total blocking time | 0 ms on every tested page |
| Launch-mode SEO | 100 on the home and Learn pages |
| Contact indexing | Deliberately blocked until company/address/hours placeholders are resolved |

Representative Lighthouse routes: home, Our story, loose-stone search, a loose-stone page, jewelry listing, a jewelry page, shortlist, Learn and Contact.

## Changes made during the audit

### Learn

`/learn/` is now a complete, indexable guide with:

- a plain-language CVD growth explanation
- accurate 4Cs guidance, including the cut-grade limitation for fancy shapes
- grading-report verification steps
- explicit treatment guidance, including the rule that silence does not prove “as grown”
- 18K gold, 14K gold and 925 silver explanations
- the no-checkout order process
- jewelry-care guidance
- visible FAQs plus FAQ structured data
- sources for IGI verification, the IGI Laboratory-Grown Diamond Report and the BIS terminology summary (GIA references removed on December 1, 2026, because every stone is IGI certified)

The page uses original desktop and mobile SVG illustrations for the CVD process and report verification.

### Contact

`/contact/` now provides:

- direct WhatsApp, call and email actions
- a clear no-showroom statement
- an inquiry builder for private buyers and jewelers
- topics for loose laboratory-grown diamonds, jewelry, custom work and existing orders
- country, stock/design/order reference and question fields, plus name, email and phone or WhatsApp number (added December 1, 2026)
- WhatsApp and email messages generated from the buyer’s choices
- an accurate privacy explanation: the website does not store the draft; opening WhatsApp sends the draft to WhatsApp as part of the link, and Seedlight Atelier receives it only after the buyer presses Send
- business-hours, reply-time, office and company placeholders shown transparently
- ContactPage and Organization/contactPoint structured data

Contact remains `noindex` and outside the sitemap until the legal name, full address, GSTIN and IEC are confirmed. (Hours and reply time were confirmed on December 1, 2026.)

### Shared fixes

- Corrected the skipped heading level in loose-stone search results.
- Added the currency selector and shortlist count to the mobile menu.
- Removed repeated FAQ content and repeated descriptions from paginated inventory pages.
- Made paginated titles, descriptions and breadcrumbs unique.
- Reduced overlong product metadata from almost every product page to one non-product placeholder page.
- Extended the wording check to reject an unqualified use of “diamond.”
- Added exact `treatmentDetail` data to the sample loose stones and jewelry. Since December 1, 2026, sample post-growth records use IGI’s own wording, “Indications of post-growth treatment”.
- Prevented browsers from synthesizing unapproved Jost weights.
- Added Contact message regression checks to `npm run check`.
- Added `brand/photo-brief.md` for real workshop and product photography.

## Launch blockers

These items require business facts, legal advice or real inventory and could not be completed safely during this audit.

### Business and legal identity

Confirm and enter:

- legal company name
- full Surat office address
- GSTIN and IEC
- grievance officer details
- ~~confirmed business hours and reply time~~ Done December 1, 2026: Monday to Saturday, 9 a.m. to 7 p.m. IST; within 4 business hours
- ~~whether office visits are available by appointment~~ Done December 1, 2026: by appointment only

### Policies and international selling

The policy pages and International orders were built on December 1, 2026 (see the update log), with every unconfirmed term in [brackets]. Still to confirm and approve with a legal adviser:

- shipping and delivery terms
- returns, refunds and cancellation terms
- exchange and buyback terms
- warranty
- privacy notice and terms of use
- grievance process
- UK/EU withdrawal wording
- EU responsible-person details, if required
- Japan’s mail-order legal notice

International orders is built (December 1, 2026). Delivery times are confirmed per quote until the business publishes them.

### Real inventory evidence

Before preview mode is disabled, replace:

- sample loose stones and report numbers
- sample jewelry designs, weights, prices and treatment details
- illustration placeholders on product pages
- report placeholders and generic jewelry report references
- sample exchange rates

Every real post-growth record must contain the treatment statement exactly as its IGI report words it, usually “Indications of post-growth treatment”. The sample records are examples, not claims about real stock.

### Real photography

The educational SVGs are original illustrations. They are not presented as evidence of the real business. Use real photographs for:

- the Surat polishing unit
- CVD rough, planning and polishing
- each loose laboratory-grown diamond
- each jewelry design
- grading reports and hallmarks

Follow `brand/photo-brief.md`. The site shows no photos of individual people. Do not use an AI-generated workshop, product, grading report or hallmark as if it were real.

## High-priority product and UX work

- Build the real International orders page.
- ~~Build Custom design and preserve the selected stone in the generated inquiry.~~ Done December 1, 2026.
- ~~Build the For jewelers page.~~ Done December 1, 2026, with trade prices on request. Settle D18 (keep on request, or add a login).
- Add jewelry to the shortlist; the current shortlist stores loose stones only.
- Add side-by-side comparison for up to four loose stones.
- Decide D19: whether the business offers cutting to order from CVD rough.
- Add daily exchange rates with a visible rate date.
- Add price, carat and shape filters to jewelry when real stock arrives. (New arrivals and Ready to ship filters were added December 1, 2026.)
- Track WhatsApp and email clicks only after consent requirements and Analytics are configured.

## Data-model risks

- Update, December 1, 2026: every stone is IGI certified, so the model now allows IGI only and the GIA references are removed. IGI reports use letter color and clarity grades, which the model already requires.
- The exact-treatment field added during this audit must be required for every post-growth record in Payload import validation.
- Resolved December 1, 2026: Product structured data now carries a build-time drawing per shape or jewelry category. Swap in real product photos when they arrive (`src/lib/product-image.ts`).
- Resolved December 1, 2026: price-on-request stones no longer output Product markup, because Google needs a priced Offer.

## Performance and maintainability

Current strengths (measured November 30, 2026, before the redesign; re-measure after it, since the shared CSS and global script grew with the new design and motion):

- Astro produces static HTML.
- Representative mobile pages score 100 for performance.
- LCP is roughly 1.2–1.6 seconds in simulated mobile tests.
- Layout shift is zero.
- The largest browser script is about 11 KB; the shared CSS is about 32 KB.
- Jost is self-hosted in two files of about 9–10 KB each.
- Video is still designed to load only when requested.

Maintain these limits when real images and video arrive. Resize product images, serve WebP or AVIF, provide dimensions, lazy-load media below the fold and never autoplay video.

## SEO launch checklist

1. Replace `https://www.example.com` with the real `.com` domain.
2. Replace sample stock, prices, reports and media.
3. Fill in the bracketed policy terms and seller identity, and have the policies legally reviewed.
4. Confirm Contact details, then remove Contact from the sitemap exclusion list.
5. Set `PUBLIC_PREVIEW=false` only for the production build.
6. Confirm `robots.txt` allows crawling and references the production sitemap.
7. Validate Product and Breadcrumb structured data with Google’s Rich Results Test.
8. Submit the sitemap to Google Search Console.
9. Add Analytics with consent handling for applicable visitors.
10. Re-run Lighthouse and the link/metadata audit against the deployed domain.

## Update log: December 1, 2026

All changes below are committed to `main` and pushed. `npm run check` and `npm run build` pass (205 pages, wording check clean), and a link and metadata audit of every built page found no broken links, no duplicate titles or descriptions, no description over 170 characters, valid JSON-LD and exactly one H1 per page.

### Fixes from the code review

- **Wording check:** now also fails on “real”, “genuine” or “precious” before the full term (for example “real laboratory-grown diamond”), on “pure”, and on “nature’s” written with a curly apostrophe.
- **Shortlist:** the WhatsApp and email buttons drop their link when the list is empty or longer than 20 stones, so a keyboard user can’t send an old list.
- **Product structured data:** every product has an image, price-on-request stones get no Product markup, and stones on hold are marked LimitedAvailability.

### Content and business decisions

- **No people on the site:** the partner section on Our story, the LinkedIn link on Contact and the partner portraits in the photo brief were removed.
- **IGI only:** every stone is IGI certified. The certificate filter and all GIA references were removed. Stone pages show the laser inscription, and Learn explains how to check an IGI report and what it shows. Treatment uses IGI’s wording.
- **No preview banner or sample notices:** removed from every page. Preview mode still keeps the site out of search engines.
- **Backup removed:** `backup-before-brand-2026-11-30.zip` was deleted (it was ignored by git).

### Redesign

- New design system in the brand palette and Jost: editorial type scale, dark hero sections, a scrolling announcement bar, a header that shrinks on scroll (solid white so page text never shows through), a full-screen mobile menu, and a larger footer with a call to action.
- Motion: scroll reveal, counters, card hover lift and light sweep, button fills, smooth accordions, page fade transitions, a reading progress bar, back-to-top and shortlist toasts. Everything stops under reduced motion and works without JavaScript.
- Home page: animated gem hero, numbers, an interactive shape explorer, new in stock, jewelry categories, the “from seed to light” process, buyer and jeweler paths, promises and the heritage statement.
- Contact: form with name, email and phone, a two-part layout and a side panel with direct WhatsApp, phone and email.
- Custom design: a full page (process, what we make, metals, FAQ) with a design brief builder. A stone chosen with “Set in jewelry” is pre-filled and shown with its details.
- For jewelers: a full trade page (why buy from us, trade tools, shapes, how trade orders work, FAQ) with a trade inquiry builder (business, contact, interest, shapes, sizes, volume). Trade prices are on request while D18 is open.
- Jewelry: 50 original sample designs (20 new), New badges, New arrivals and Ready to ship filters, a Newest sort and a ring size guide.
- UI fixes: menu no longer wraps at 1,440 px, no horizontal overflow on phones, Learn illustration text no longer overlaps the drawing, the contents bar has no stray scrollbar, and button text stays readable on hover.

### Jewelry made with trusted partners

- The business confirmed that its jewelry is crafted by trusted manufacturing partners; only the laboratory-grown diamonds are cut in its own workshop. Claims such as “Made in Surat: your piece is made and set for you” and “you talk directly to the workshop that makes it” were corrected.
- A shared “Crafted with trusted partners” section (`PartnerCraft.astro`) carries the business’s partnership message on Home, Our story, Jewelry, Custom design and For jewelers, with a short note on every jewelry category and product page. Custom design has a new FAQ, “Who makes the jewelry?”.
- Two phrases were softened to avoid misleading claims: “100% order fulfilment” became a commitment to fulfilling every order, and “flawless finishing” became “fine finishing”.

### SEO

- Indexable landing pages for all 10 shapes and every jewelry category, each with its own text, ItemList data and links from the footer and breadcrumbs.
- Per-page share images, Twitter tags, `og:locale`, WebSite, Organization, AboutPage, Service and FAQPage data, and a web app manifest.
- Product breadcrumbs include the shape or category. Search titles say “IGI-certified”.
- Custom design and For jewelers are indexable and in the sitemap, with Service and FAQPage data.

### Reference sites reviewed

- aimratejewels.com was readable. It shows no certificates, grades, gold weights, filters or size guide, and uses wording the BIS rules ban, so nothing on this site needed correcting. Its New arrivals idea was adopted.
- udhrashexport.com and giva.co could not be read (certificate errors on the connection).
- No products, names, photos or prices were copied from any reference site.

### Watches

- 15 original sample watches in a new Watches category (`/jewelry/category/watches/`): 11 in gold (8 in 18K, 3 in 14K) and 4 in 925 sterling silver, 10 quartz and 5 automatic, 6 ready to ship. All are marked New. The 50 existing designs are unchanged.
- Each watch page adds the case, movement, dial, crystal, strap or bracelet, wrist size and where the stones are set. The price breakdown shows the movement on its own line.
- Reference sites: heerok.com, ivevar.in, millenniumjewelery.com, highcaratdiamond.co.in, etsy.com and pearjewel.com could not be opened (certificate errors on the connection), so search results showed which details they list. Most of them sell moissanite watches. These watches use laboratory-grown diamonds only, and no product, name, photo, price or wording was copied.
- Hallmark: India’s hallmarking order exempts watches, so watch pages show “[Hallmark on the case: to confirm]” instead of the HUID line. Water resistance stays “[Rating: to confirm]”.
- Product structured data for watches leaves out `weight`, because the full weight (with the movement and strap) isn’t known.
- Custom design shows no watch tile, because custom watches are not confirmed.
- Checks: `npm run check` and `npm run build` pass (221 pages, wording check clean). The link and metadata audit found no broken links, no duplicate titles or descriptions, valid JSON-LD and one H1 per page. Watch titles are 54 to 64 characters and descriptions 124 to 136. The only description over 160 characters is still the home page (162). Mobile Lighthouse on a watch page: performance 100, accessibility 96 (the known footer link issue), best practices 100. SEO scores 66 only because preview mode blocks indexing.

### Watches review and International orders

- Kiro added 15 sample watches (commit `fd6bd9b`). The review found no bugs: watch data is checked at build time, water resistance and the case hallmark stay in brackets, and watch pages give only the net metal weight.
- Follow-up fixes: a Watches link in the footer and a Watches tile on the home page; a wrist-size option on watch pages that goes into the inquiry message; “The laboratory-grown diamonds are cut…” in the compact partner note, which fits pieces with many stones; the automatic watch renamed “Meridian” so it no longer shares “Atlas” with the men’s band; and a Watches section on Learn (quartz or automatic, fit, keeping it dry, battery and servicing, stone care).
- International orders is built: order steps, payment methods, insured shipping with the buyer’s courier, duties paid by the buyer, documents in every parcel, currencies, main markets and FAQ. Delivery times and returns terms are confirmed per quote until the business publishes them. The “Coming soon” route was removed, and the page is indexable.

### Payments and policies

- International payments are PayPal and Payoneer (confirmed by the business). Buyers in India keep Razorpay and bank transfer. The methods are set once in `site.paymentMethods` and written out by `paymentText()` on every page.
- Policy pages are built: a hub at `/policies/` and pages for shipping, returns and refunds, exchange and buyback, warranty, privacy, and terms of use and sale. Each has a contents sidebar, a last-updated date, seller details and the grievance officer. They are linked from the footer, the stone page promises and International orders.
- Confirmed facts are stated plainly; every unconfirmed term (days, percentages, fees, warranty months, retention period, courts) is in [brackets]. The privacy policy reflects how the site actually works: nothing is stored on our servers, preferences stay in the visitor's browser, and there are no analytics cookies.
- A legal adviser should review the policies before launch (Consumer Protection (E-Commerce) Rules 2020, DPDP Act 2023, and UK and EU consumer rules).

### Business details filled in

- Confirmed by the business and now on the site: hours (Monday to Saturday, 9 a.m. to 7 p.m. IST), reply time (within 4 business hours), making time (typically 15 to 20 business days), BIS hallmark on silver jewelry and on gold watch cases, free worldwide shipping, free return shipping, office visits by appointment only, and the stones the families have cut (natural diamonds, and more recently laboratory-grown diamonds).
- The Learn contents bar was redesigned as numbered pills that follow the section being read (tested by scrolling a real Chrome page to every section), and it turns white with a shadow once it sticks.

### Hosting

- Cloudflare hosting is set up in the code: `website/web/wrangler.jsonc` serves the built site as static files, and the `SITE_URL` build variable sets the site's address. Before this change, every canonical link and share image, and the page link in 1,624 of the 2,766 WhatsApp and email inquiry links, pointed to www.example.com.
- The Cloudflare account and project still have to be created. The steps are in `README.md`.

### Still open

- The remaining policy terms and company details, then a legal review.
- D18: keep trade prices on request, or add a jeweler login.
- Real stock, real jewelry designs and prices, real photos and videos, and the company details in [brackets].
- D21: confirm that watches are sold, and send the real designs, movements, water resistance, warranty and hallmark details.
- The contact email contains a personal name; a company address (for example info@ the real domain) is recommended before launch.

