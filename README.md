# Laboratory-grown (CVD) diamond website

Website project for a Surat business that cuts CVD rough into laboratory-grown diamonds and sells loose stones and gold and silver jewellery worldwide, to private buyers and jewellers. Customers enquire by WhatsApp or email; the site takes no online payment at launch.

## What's in this folder

| Item | What it is |
|---|---|
| `website-brief.md` | The project brief: decisions, products, pages, features, legal rules, open questions (D1 to D20) |
| `competitor-research.md` | Analysis of the top 5 Indian competitors and the platform recommendation |
| `page-layouts.md` | Notes on the page layouts, and what we take from VRAI's diamond listing |
| `site-audit.md` | Site audit (30 November 2026) and the log of the 1 December 2026 redesign, SEO and content changes |
| `wireframes/` | Grey layout drawings as HTML files. Open any `.html` file in a browser |
| `brand/` | Seedlight Atelier logo files (`logo/`, SVG) and exports such as the 1080 px profile picture (`exports/`). Redraw them with `npm run brand-assets` |
| `screenshots/` | Competitor screenshots, VRAI reference, wireframe pictures, and screenshots of the working build |
| `website/web/` | The website code (Astro), with sample stock and sample jewelry |
| `.kiro/steering/` | Project rules that Kiro reads automatically in every session |

## Set up on your PC (Windows)

You don't need XAMPP for this project. It runs on Node.js, not on Apache or PHP. Keeping the folder in `D:\xampp\htdocs` is fine.

1. Install **Node.js** (the LTS version, 22.23.4 or newer) from https://nodejs.org.
2. Unzip the project so you have `D:\xampp\htdocs\cvd-diamond-website\`.
3. In Kiro IDE, open the folder `D:\xampp\htdocs\cvd-diamond-website`.
4. Open a terminal in Kiro IDE and run:

   ```
   cd website\web
   npm install
   npm run dev
   ```

5. Open http://localhost:4321/laboratory-grown-diamonds/ in your browser.

Other commands (run them inside `website\web`):

| Command | What it does |
|---|---|
| `npm run build` | Builds the site into `website\web\dist` and runs the wording check |
| `npm run preview` | Shows the built site at http://localhost:4321 |
| `npm run check` | Type-checks the code and tests the Contact, Custom design and trade inquiry message builders |
| `npm run sample-data` | Regenerates the sample stock in `src\data\stones.sample.json` |
| `npm run sample-jewelry` | Regenerates the 65 sample designs (50 pieces of jewelry and 15 watches) in `src\data\jewelry.sample.json` |
| `npm run brand-assets` | Redraws the logo files, favicon, app icon, share image and profile picture |

The site downloads its font (Jost) the first time you run `npm run dev` or `npm run build`, so it needs an internet connection then.

Don't open the `dist` folder through XAMPP (http://localhost/...). The site's links expect to sit at the top of a domain, so pages break inside a sub-folder. Use `npm run preview` instead.

## Put the site online (Cloudflare)

Cloudflare hosts the site on its free plan and builds it from this GitHub repository. After the first setup, every push to `main` goes live within a few minutes. A build that fails the wording check is not published. `website/web/wrangler.jsonc` tells Cloudflare to serve the built pages as static files.

First-time setup:

1. Create a free account at https://dash.cloudflare.com/sign-up.
2. Open **Workers & Pages**, select **Create application**, then **GitHub**. Allow Cloudflare to read the `cvd-diamond-website` repository.
3. Select the repository and enter these settings:

   | Setting | Value |
   |---|---|
   | Project name | `seedlight-atelier` (it must match `name` in `wrangler.jsonc`) |
   | Build command | `npm run build` |
   | Deploy command | `npx wrangler deploy` (the default) |
   | Advanced settings > Path | `website/web` |

4. Select **Save and Deploy**. When the build finishes, Cloudflare shows the site's address, for example `https://seedlight-atelier.<your-subdomain>.workers.dev`.
5. In the project, open **Settings** > **Build** > **Variables and secrets**, add `SITE_URL` with that address, and save. Then start a new build: retry the latest build under **Deployments** > **View build history**, or push any change to `main`. Until `SITE_URL` is set, canonical links, share images and the page links inside WhatsApp and email inquiries point to example.com.

At launch, connect the real domain to the project in Cloudflare, change `SITE_URL` to it, and add `PUBLIC_PREVIEW` with the value `false` so search engines can index the site.

The site doesn't use GitHub Pages. GitHub's rules don't allow it to host an online business, and the site's links expect to sit at the top of a domain.

## Status

- **Milestone 1 (done, sample data):**
  - home page
  - laboratory-grown diamond search with filters, presets, grid and table views
  - bulk WhatsApp and email inquiry, and Excel download
  - currency switcher (US$ base)
  - shortlist
  - one page per stone
  - wording check against BIS IS 19469:2025, including the full-term and American English rules
- **Milestone 2 (next):** Payload CMS admin with Excel upload for the real stock list.
- **Milestone 3:** jewelry pages, "For jewelers", guides, policy pages, home page polish.
  - Done: the jewelry listing (`/jewelry/`) and one page per design, with 65 sample designs in gold and silver (50 pieces of jewelry and 15 watches; 35 marked as new arrivals), New arrivals and Ready to ship filters, and a ring size guide.
  - Done (1 December 2026): a Watches category (`/jewelry/category/watches/`) with 15 sample watches set with laboratory-grown diamonds. Each page lists the case, movement, dial, crystal, strap or bracelet, wrist size and where the stones are set.
  - Done: complete Learn and Contact pages, original educational illustrations, and `brand/photo-brief.md` for real photography.
  - Done (1 December 2026): full redesign and home page polish, the Custom design page with a design brief builder, the For jewelers trade page with a trade inquiry builder, and SEO landing pages for every shape and jewelry category. See `site-audit.md`.
  - Done (1 December 2026): the International orders page, watches (15 sample designs, with wrist size in the inquiry and a Learn section), and a Watches link in the footer and on the home page. No "Coming soon" pages remain.
  - Done (1 December 2026): policy pages (shipping, returns, exchange and buyback, warranty, privacy, terms), with unconfirmed terms in [brackets] for legal review.
  - Still to do: real product photos and videos, and the confirmed policy terms.
- **Milestone 4:** domain, hosting, Google Search Console and Analytics, launch.

## Key decisions

- **Every stone is IGI certified** (confirmed 1 December 2026). The site names no other lab. Treatment is shown in IGI's own words: "As Grown – No indication of post-growth treatment" or "Indications of post-growth treatment".
- **No people on the site** (decided 1 December 2026). The site tells the company's story only: no partner or founder names, bios, photos or LinkedIn links.
- **No preview banner or sample notices** are shown, but the site still asks search engines not to index it until `PUBLIC_PREVIEW=false` is set at launch.
- **Original products only.** Never copy another brand's products, names, photos or prices.
- **Payments.** International buyers pay by PayPal or Payoneer; buyers in India by Razorpay or bank transfer.
- **Who makes what.** Stones are cut and polished in our own Surat workshop; the jewelry is crafted by trusted manufacturing partners.
- **Watches** (sample designs, added 1 December 2026) are set with laboratory-grown diamonds only, never moissanite, and never imitate another brand's watch. The hallmark and water resistance stay in [brackets] until the business confirms them (India's hallmarking rules exempt watches).

The sample stones, jewelry weights, watch details and prices are examples. Placeholders shown in [brackets] are listed in `website/web/src/config/site.ts`. They include the company details (legal name, address, GSTIN, IEC, grievance officer), the GST rate and the remaining policy terms. Hours, reply time, making time, hallmarks, free shipping, dispatch time and office visits were confirmed on 1 December 2026. The site text is in American English, and the build fails on British spellings such as "jewellery" or "colour", on banned terminology (including "real", "genuine" or "precious" before the full term, "pure" and "nature's"), and on an unqualified use of "diamond". Contact remains noindex until its company details are confirmed.

## Git

Work is committed straight to `main` and pushed to GitHub (`origin/main`). There are no other branches.
