# Saveur — Testing Report

Labels per QA protocol: **EXECUTED-PASS / EXECUTED-FAIL / REVIEWED-NOT-EXECUTED / MANUAL-REQUIRED**

## Executed in this environment
| Check | Result |
|---|---|
| JS syntax (`node --check`) | EXECUTED-PASS |
| HTML tag balance (parser scan) | EXECUTED-PASS — no unclosed/mismatched tags |
| All `src`/`href` local assets exist on disk | EXECUTED-PASS (11/11 images, css, js) |
| All JS `getElementById` targets exist in HTML | EXECUTED-PASS (13/13 IDs) |
| All in-page anchors resolve to real IDs | EXECUTED-PASS (7/7) |
| HTTP 200 for page, CSS, JS, sample images (local server) | EXECUTED-PASS |
| Alt text on every `<img>` | EXECUTED-PASS (11/11) |
| `loading="lazy"` on all below-fold images | EXECUTED-PASS (11) |
| Heading hierarchy (single h1, logical h2/h3) | EXECUTED-PASS |
| Initial payload (HTML+CSS+JS+hero) | EXECUTED-PASS — ~160 KB |
| Colour contrast of defined text/background pairs | EXECUTED-PASS (computed at design time; gold restricted to large/decorative) |

## Requires manual verification on a real device (not executed here — no visual browser available)
1. **Image↔alt accuracy:** open each gallery image and confirm the photo matches its alt text; adjust either if not. (Subjects were verified by source titles + colour-profile checks only.)
2. Responsive pass at 320 / 360 / 375 / 390 / 430 / 768 / 1024 / 1280 / 1440 px: no horizontal scroll, nav collapses under 768px, menu grid 2→1 col, gallery 3→2 cols, footer stacks.
3. Menu tabs: tap each tab; keyboard ←/→/Home/End moves and activates; only one panel visible.
4. Lightbox: open, prev/next (buttons + arrow keys), Esc close, backdrop-tap close, focus returns to the opening thumbnail.
5. Carousel: auto-advances every 6s; pauses on hover/focus; stops after manual swipe/button; dots update; with "remove animations"/reduced-motion enabled, no auto-advance.
6. WhatsApp links open WhatsApp with the pre-filled text (needs a phone with WhatsApp; number is a placeholder).
7. Maps iframe loads and "Get Directions" opens Google Maps.
8. Sticky WhatsApp button: visible bottom-right under 768px, does not cover footer text, hidden on desktop.
9. Reduced-motion: enable in OS → no fade-ins, no smooth scroll, no hover zoom.
10. Lighthouse run (Chrome desktop or PageSpeed Insights web — free, works from a phone browser at pagespeed.web.dev once deployed).

## Not reviewed
- Legacy browsers (IE, pre-2022 WebView) — out of scope by design.
