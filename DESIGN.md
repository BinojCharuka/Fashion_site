# FORM. / Off Script

The December 5 redesign replaces the screenshot-led neutral editorial with an independent streetwear identity. The homepage is rebuilt around a split cobalt campaign, new-drop shopping, a lime type statement, interactive styling, a sticky category story and a city campaign. The previous eleven-section order is removed.

## System
- Cobalt #263fee, acid lime #d5ff57, near-black #131513, paper #f4f4f0.
- Impact / Arial Narrow display stack; Arial / Helvetica for shopping UI.
- Oversized uppercase headings, compact product information, pill actions and square photographic fields.
- Shared styling covers catalog, product detail, bag, dialogs, checkout, account, lookbook and support routes. `src/app/redesign.css` deliberately layers the new art direction over the existing responsive functional styles.

## Motion
- GSAP masked-style headline rise and campaign image settle on entry; Lenis smooth wheel scrolling.
- The supplied design-taste word-highlight module drives the lime statement. Vendor sources remain unmodified, with a React lifecycle wrapper and cleanup.
- Native sticky category heading stays in view while three collections pass. It becomes ordinary flow on mobile; this adapts the dealt pinned-chapters idea to product browsing without extra scroll distance.
- Existing Motion runway, swipe, autoplay controls, hotspot dialog and cart interactions remain usable. Reduced-motion disables spatial animation and autoplay.

## Assets and limits
The new campaign is AI-generated and stored locally in `public/images/campaign-v2.webp`. The existing product images remain demo catalog imagery. Checkout, account and newsletter are still demonstrations, not live payments, authentication or email delivery.
