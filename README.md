# Croi

A demo fashion store with 53 products, search, filters, a bag and a checkout. It runs entirely on static files: no server and no database.

“Croi” is Romanian for the cut of a garment. Every product is loose, regular or slim, and its name is set in a variable font stretched to the same cut.

The brand and the products are invented, and nothing is for sale.

## Stack

- **Next.js 16** (App Router), exported as static HTML
- **React 19** with View Transitions: a photo grows from the grid into the product page
- **TypeScript**, **Tailwind CSS 4**
- **Motion** for scroll-driven and layout animation, **Lenis** for smooth scrolling
- **Zustand** for the bag and saved items, kept in the browser
- **Vitest** and **Playwright**, with accessibility checks by axe

## Run it

```bash
npm install
npm run dev
```

## Check it

```bash
npm run lint
npm run typecheck
npm test
BASE_PATH=/croi npm run build && npm run e2e
```

The browser tests run against the exported site, served from `/croi` as on GitHub Pages.

## Where things are

| Path                   | What it holds                                |
| ---------------------- | -------------------------------------------- |
| `src/data/products.ts` | The catalogue                                |
| `src/data/photos.json` | Photo addresses and credits                  |
| `src/lib/catalog.ts`   | Filters, search and related products         |
| `src/store`            | Bag, saved items and open panels             |
| `src/components/home`  | The home page sections                       |
| `src/app/globals.css`  | Colours, the three cuts and page transitions |

## Photos

All photos come from [Unsplash](https://unsplash.com/?utm_source=croi_demo_store&utm_medium=referral) and are loaded from its servers. Every photographer is credited on the product pages and on the credits page.
