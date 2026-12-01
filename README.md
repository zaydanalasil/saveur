# Saveur — Restaurant Landing Page

A single-page restaurant website for **Saveur**, a *fictional* modern-Nigerian restaurant concept in Jabi, Abuja. Built as an independent portfolio project. Pure HTML/CSS/vanilla JS — no frameworks, no build step.

## File structure
```
saveur/
├── index.html          # Entire page (semantic sections + lightbox dialog)
├── css/styles.css      # Design tokens, mobile-first styles, breakpoints 480/768/1024/1280
├── js/main.js          # Nav drawer, ARIA menu tabs, scroll reveal, lightbox, reviews carousel
├── assets/img/         # 11 compressed JPEGs (hero, about, 9 gallery)
└── docs/               # Project specification stages A–D + QA report
```

## Local preview
No tooling required. Options:
1. **Android (Acode):** open the project folder, open `index.html`, use Acode's built-in preview, or open the file in Chrome via `file://`.
2. **Any computer:** double-click `index.html`, or run `python3 -m http.server` in this folder and visit `http://localhost:8000`.

## Deployment (free, works from an Android browser)
**GitHub Pages (recommended):**
1. Create a free account at github.com (works in mobile Chrome; request "Desktop site" if a button is missing).
2. New repository → name it e.g. `saveur` → public.
3. "Upload files" → upload `index.html`, then the `css/`, `js/`, `assets/` folders (upload keeps folder paths if you select the folders; otherwise create folders via "Create new file" with `css/styles.css` style paths and paste content, and upload images into `assets/img/`).
4. Settings → Pages → Source: `main` branch, root. Save.
5. Site appears at `https://<username>.github.io/saveur/` within a few minutes.

**Alternative:** Netlify Drop (app.netlify.com/drop) — drag the folder in a browser; harder on mobile. Free tiers are current as of writing; terms can change.

## Before any real-world use (checklist)
- Replace `2348000000000` / `+234 800 000 0000` with a real WhatsApp/phone number (appears in 5 links — search for `wa.me` and `tel:`).
- Replace the Google Maps embed query `Jabi Lake, Abuja` with the real address.
- Replace footer social `#` placeholders with real profile URLs.
- Replace images marked "replace" in the credits table below.
- Remove the fictional-concept notice in the footer.

## Theming
All colours, fonts and spacing are CSS custom properties at the top of `css/styles.css` (`:root`). Changing `--burgundy`, `--gold`, etc. re-themes the whole site.

## Dependencies
- Google Fonts (Playfair Display, Lato) — free; the site falls back to Georgia/system sans if blocked.
- Google Maps basic iframe embed — free, no API key.
- No JavaScript libraries.

## Privacy note
The page stores no data and has no forms. Third parties contacted: Google Fonts (font files) and Google Maps (map iframe) — both may set cookies/log requests per Google's policies. WhatsApp links open the WhatsApp app; the conversation happens there.

## Image credits
| File | Source | Licence/status |
|---|---|---|
| hero.jpg | unsplash.com/photos/1414235077428-338989a2e8c0 | Unsplash License (free use) |
| about.jpg | unsplash.com/photos/1517248135467-4c7edcad34c4 | Unsplash License |
| g2, g4, g5, g7, g8, g9 | Unsplash (IDs 1550966871, 1577219491135, 1551024709, 1546069901, 1563805042, 1544025162) | Unsplash License |
| g1-suya.jpg | chilipeppermadness.com (recipe blog) | **Demo placeholder — replace before commercial use** |
| g3-fish.jpg | africanbites.com (recipe blog) | **Demo placeholder — replace before commercial use** |
| g6-jollof.jpg | dashofjazz.com (recipe blog) | **Demo placeholder — replace before commercial use** |

## Known limitations
- "Reserve a Table" opens WhatsApp with a pre-filled message — there is no booking system/backend (none was in scope).
- Lightbox reuses gallery-size images (800px) — acceptable quality, no extra downloads; a real deployment could add larger variants.
- `<dialog>` element requires a modern browser (all evergreen browsers since ~2022); gallery buttons simply do nothing on very old browsers — images remain visible.
- Three gallery images are editorially sourced placeholders (see credits).
