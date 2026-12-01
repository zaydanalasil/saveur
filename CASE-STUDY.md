# Case Study — Saveur Restaurant Landing Page

**Category:** Restaurant / hospitality landing page · **Status:** Independent concept project (fictional business, clearly labelled) · **Stack:** HTML5, CSS3, vanilla JavaScript · **Build context:** designed and built on a ₦0 budget with mobile-friendly tooling.

## Overview
Saveur is a fictional upscale-casual restaurant in Jabi, Abuja. The project demonstrates a complete studio process — strategy, research assumptions, design system, copywriting, implementation, QA — for the most in-demand small-business site type in the local market.

## Problem
Abuja restaurants largely market through Instagram and word of mouth. A diner deciding where to eat needs four answers fast, on a phone, on mobile data: *what's on the menu, what does it cost, where is it, how do I book?* Most local restaurant pages answer none of these without a PDF download or a DM.

## Audience
Primary: Abuja diners (24–45) on Android phones. Secondary: the portfolio reviewer assessing craft.

## Goals
One page that answers all four diner questions and converts through the channel Nigerians actually use — WhatsApp — with zero hosting or backend cost.

## Constraints
- ₦0 budget: free hosting (GitHub Pages), free fonts, free-licence imagery, no paid APIs.
- Built for maintenance from an Android phone (Acode): no frameworks, no build step, one CSS file of design tokens for re-theming.
- No backend: reservation handled honestly via a pre-filled WhatsApp deep link rather than a fake booking form.

## Key design decisions
- **Palette:** deep burgundy `#722F37`, cream `#FFF8F0`, charcoal `#2D2D2D`, gold `#C9A96E`. Every text/background pair contrast-checked; gold restricted to large or decorative use after failing body-text contrast on cream (1.9:1).
- **Type:** Playfair Display for headings, Lato for body, fluid `clamp()` scale, system-font fallbacks for slow connections.
- **Layout:** left-aligned editorial hero (not the default centred hero), alternating cream/white sections, photography-first gallery, dark footer.
- **Performance:** ~160 KB initial payload; all below-fold images lazy-loaded and compressed; zero JS libraries.

## Implemented features
Sticky header with accessible mobile drawer · ARIA-pattern menu tabs with keyboard support (4 categories, 20 priced items) · masonry-style gallery with a native `<dialog>` lightbox (focus return, Esc/backdrop close, arrow keys) · reviews carousel with scroll-snap, dots, and auto-advance that pauses on interaction and respects `prefers-reduced-motion` · opening-hours table + Google Maps embed + directions link · WhatsApp deep links for reservations and orders, with a mobile-only floating button.

## Challenges & solutions
- *Native CSS masonry isn't cross-browser* → CSS multi-column layout with `break-inside: avoid`; same visual result, zero JS.
- *Auto-scrolling carousels harm accessibility* → auto-advance stops permanently on any manual interaction and never runs under reduced motion.
- *Reservation with no backend* → rejected a fake form; WhatsApp deep link with a structured pre-filled message is the honest, locally-correct pattern.
- *Image licensing at ₦0* → Unsplash-licensed photography for 8 of 11 images; 3 Nigerian-dish photos are credited editorial placeholders flagged for replacement.

## Known limitations
No booking system, no online payment, placeholder contact number and social links, three placeholder dish photos, `<dialog>` requires a modern browser.

## Lessons learned
Locking the design system and all copy before writing code kept the build inside a two-day window; the constraint of "no backend" produced a more honest conversion flow, not a weaker one.

*All testimonials, prices and business details on the site are fictional and internally consistent with the concept.*
