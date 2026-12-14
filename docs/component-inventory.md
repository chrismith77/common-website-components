# Component inventory

A draft list of wireframe components for Gallo brand sites (wine, spirits, ready-to-drink). Content components come first; ecommerce is a smaller set. Everything is plain HTML/CSS, restyled through CSS custom properties and variant classes, with no structural HTML changes per brand.

Source patterns: barefootwine.com, blackboxwines.com, lamarcaprosecco.com (full sites), aucourantwines.com (minimal presence) and highnoonspirits.com (ready-to-drink). Spirits are out of scope for now.

Priority: **P1** build first, **P2** next, **P3** later. "Seen" means the pattern appears on a reference site; the rest are proposed additions for variety.

## Global

| Component | Variants | Priority | Notes |
|---|---|---|---|
| Age gate | modal; full-page; dropdown vs. typed date | P1 | Seen on all full sites |
| Notice bar | cookie banner; JS-off notice; promo bar (slim) | P1 | Seen |
| Location / ship-to selector | state dropdown in header; browse-only state flag | P2 | Seen (High Noon) |
| Header | logo-left; logo-centered; split nav; minimal (logo + one link) | P1 | Seen; mega-menu is P2 |
| Footer | full (nav, newsletter, social, legal); compact legal-only; centered | P1 | Seen |
| Skip links / back to top | one each | P2 | Seen |

## Hero

| Component | Variants | Priority | Notes |
|---|---|---|---|
| Hero carousel | rotating full-bleed slides with CTA; desktop/mobile image swap; with pause control | P1 | Seen (High Noon) |
| Hero | full-bleed image; split (text/image); video background; centered logo and tagline; product-led | P1 | Seen (Barefoot, La Marca, Au Courant) |
| Tagline strip | text only; with icon; marquee | P2 | Seen (La Marca) |

## Content

| Component | Variants | Priority | Notes |
|---|---|---|---|
| Feature block (text + image) | image left; image right; alternating stack; overlap | P1 | Seen as promos |
| Feature cards | 2-up audience split; 3-up; 4-up; icon cards | P1 | Seen (Barefoot "New to wine / Wine whiz") |
| Brand story | single column; timeline; values grid | P1 | Proposed |
| Recipe / cocktail cards | carousel; grid; featured plus list | P1 | Seen |
| Article / content promo cards | 2-up; 3-up; list with thumbnails | P1 | Seen |
| Social / UGC photo grid | row of 4–5; masonry; with handle captions | P1 | Seen |
| Awards and stats strip | logos row; big numbers; quote | P2 | Seen (award line) |
| Pull quote / testimonial | single; slider | P2 | Proposed |
| Video / media block | inline player; lightbox trigger | P2 | Seen (La Marca "Watch Video") |
| FAQ / accordion | single; two-column | P3 | Proposed |
| Newsletter sign-up | inline; full-width band; with image | P2 | Seen (footer) |
| Pairing / how-to steps | numbered steps; icon steps | P3 | Proposed |
| Promo banner (large) | image plus CTA; seasonal/partner | P2 | Seen (NFL, NHL, Emily in Paris) |

## Ready-to-drink (custom-section candidates)

RTD brands mostly use standard components and request custom sections, so these are shaped to be reusable.

| Component | Variants | Priority | Notes |
|---|---|---|---|
| Large statement heading + intro | centered; left-aligned with side image | P1 | Seen (High Noon tagline block) |
| Category tiles | 3x2 grid; icon/label row; image tiles | P1 | Seen (High Noon product categories) |
| Flavor / variety showcase | alternating pack rows; row with carousel arrows; flavor chips | P1 | Seen (High Noon) |
| Pack-size / new-release announcement | feature tile; badge callout | P2 | Seen (High Noon 16oz) |
| Flavor finder | filter chips; quiz-style steps | P3 | Proposed |
| Occasion / lifestyle promo banners | full-width; half-width pair | P2 | Seen (High Noon) |
| Responsible-drinking notice | footer line; standalone band | P1 | Seen |

## Product and ecommerce (smaller set)

| Component | Variants | Priority | Notes |
|---|---|---|---|
| Product grid | 3-up; 4-up; 5-up; with category tabs | P1 | Seen |
| Product feature | single hero product; size/pack options | P2 | Seen (Mini Box, Tetra, Reserve) |
| Where to buy | retailer locator CTA; retailer/delivery logos | P1 | Seen on all four sites |
| Product detail summary | wireframe only | P3 | Proposed |
| Cart / mini-cart | wireframe only | P3 | Proposed |

## Page templates (gallery samples)

1. **Content-led** brand site.
2. **Ecommerce** brand site.
3. **Minimal presence**: hero, where to buy, footer (the Au Courant case).

## Build status

P1 components are built. P2 components are built too: skip links and back to top, tagline strip, ship-to selector, awards and stats strip, testimonial, video block, newsletter sign-up, promo banner (covers new pack-size and occasion banners), product feature, and the header mega-menu variant. P3 components are built as well: FAQ accordion, pairing/how-to steps, flavor finder (filters results with a small script), product detail summary and cart/mini-cart. These are wireframes only, with no real commerce logic.

## Open questions for Chris

- Which of the P1 items are missing from SFCC today? That decides what we polish and what we redo.
- Are there brands in the portfolio, such as spirits or RTD, whose needs differ from the wine sites?
