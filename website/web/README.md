# Website code (Astro)

Setup steps and project status are in the main `README.md`, two folders up.

## Folders

| Path | What it holds |
|---|---|
| `src/pages/` | One file per page or route. Stone pages come from `laboratory-grown-diamonds/[slug].astro` |
| `src/components/` | Header, footer, and the diamond search |
| `src/lib/` | Shared logic: stock data, filters, card and table HTML, enquiry links, currency formatting |
| `src/scripts/` | Small browser scripts: search, shortlist, currency switcher |
| `src/config/site.ts` | Business details, currencies and menu. Placeholders are in [brackets] |
| `src/data/stones.sample.json` | Sample stock. Replaced by Payload CMS in Milestone 2 |
| `scripts/check-wording.mjs` | Fails the build if banned wording (for example "lab-grown" or "LGD") appears |

## Commands

```
npm install          # once
npm run dev          # http://localhost:4321
npm run build        # build into dist/ and run the wording check
npm run preview      # view the built site
npm run check        # type check
```
