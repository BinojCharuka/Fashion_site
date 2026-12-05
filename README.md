# FORM. — Off Script
A responsive Next.js App Router / React / TypeScript concept store with a cobalt-and-lime streetwear identity, original campaign imagery and interactive styling. Sri Lankan rupee pricing. Frontend-only; no database, authentication service or payment provider.

## Run
```sh
npm install
npm run dev
```
Open http://localhost:3000. Production: `npm run build && npm start`.

## Verify
```sh
npm run typecheck
npm run lint
npm test
npm run build
```

## Included
Split campaign homepage, scroll-highlighted statement, sticky category story, GSAP entrances and scroll-linked imagery, Lenis smooth scrolling, six-look spring runway, mobile diagonal queue, swipe/keyboard/arrows/autoplay controls, product hotspots, full-look size selection and real local 10% bundle calculations. Thirty products, browse/filter/sort, product detail/zoom, debounced search, persistent wishlist/variant bag, stock validation, guest demonstration checkout and session confirmation, demonstration account, support and policy pages. Modal focus is managed by native dialog. Reduced-motion removes spatial animations and autoplay.

## Structure
- `src/config/brand.ts`: name, announcement, delivery demo configuration.
- `src/data/catalog.ts`: typed catalog, runway relationships and catalog service boundary.
- `src/lib/store.ts`: Zustand persistence, variant stock, atomic adds and bundle totals.
- `src/components`: storefront features, shared UI and runway.
- `src/app/[[...path]]`: validated storefront routes and metadata.
- `tests/cart.test.ts`: catalog integrity, stock and discount regression checks.

## Before launch
Replace temporary photography and sample inventory/prices. Approve all shipping/exchange/terms text. Connect catalog, stock, authentication, order, email and payment services. No real card credentials are collected. Contact and newsletter forms show explicit demonstration states and do not send messages. Personal delivery fields are not persisted; session order confirmation retains only destination city and purchased-item summary. Clear site storage to reset the local bag and wishlist.

See DESIGN.md, ASSETS.md and IMPLEMENTATION_PLAN.md. Full product photography variants, actual customer addresses and backend order history require production integration. Image sources are documented in ASSETS.md.
