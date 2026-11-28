# AgroIA – Landing page

Marketing landing page of AgroIA, an offline-first mobile system that detects pests in coffee and cocoa crops. It helps cooperatives understand the product, compare plans and request a demo, and it includes an interactive demo of the app's main flow. **It is not the mobile app**: the app is designed and prototyped separately in Figma.

Course project for 1ASI0385 Human-Computer Interaction and Mobile Technologies (UPC), team 3.

## Authors

- Aranibar Campos, Alex (U201914295)
- Caldas García, Sergio Rubén (U202411274)
- Labio Quispe, Gricel Nohely (U202523306)
- Lazo Sánchez, Marco Antonio (U20241H996)
- López Mogollon, Luhis Álvaro (U202112223)
- Rengifo Del Castillo, River Martín (U20231B003)

## Target segments

- Coffee and cocoa cooperatives and farmer associations in San Martín, Peru (institutional plan customers).
- Farmers and field technicians (app users).

## What it includes

Plain HTML and CSS, with basic JavaScript for the menu, form validation, language switching and the interactive demo. No frameworks.

| Section | User story |
|---|---|
| Value proposition, how it works, benefits and detected pests | US45 |
| Use cases and testimonial | US46 |
| Licensing plans | US47 |
| Demo request form | US48 |
| PDF datasheet | US49 |
| Responsive design | US50 |
| Newsletter | US51 |
| Frequently asked questions | US52 |
| Interactive demo (`demo.html`): diagnosis, history, alerts and map, treatment, cooperative dashboard | EP01 to EP05 |

The Gherkin acceptance tests for the user stories are in the [agroia-features](https://github.com/agroia-grupo3/agroia-features) repository.

## Live site

https://agroia-grupo3.github.io/agroia-landing-page/ (GitHub Pages, deployed from `public/` with GitHub Actions).

Language links: [Español](https://agroia-grupo3.github.io/agroia-landing-page/?lang=es) · [English](https://agroia-grupo3.github.io/agroia-landing-page/?lang=en) · [Runasimi](https://agroia-grupo3.github.io/agroia-landing-page/?lang=qu)

## Run locally

Open `public/index.html` in a browser, or from this folder run:

```bash
python -m http.server 8765 --directory public
```

and go to http://localhost:8765.

## Project structure

```
public/
  index.html            landing page
  demo.html             interactive demo
  favicon.ico
  assets/
    images/             photos and logo (English kebab-case names)
    styles/             styles.css (landing), demo.css (demo)
    scripts/            i18n.js (translations), main.js (menu and forms), demo.js (demo)
    docs/               agroia-datasheet.pdf
.github/workflows/      GitHub Pages deployment
CONTRIBUTING.md         branches, commits and coding conventions
PROTOTYPE.md            links to the mobile prototype (Figma and videos)
```

## Internationalization (i18n)

The site is available in **Spanish (default), English and Quechua (runasimi)**. Spanish and Quechua serve the farmers of San Martín; English serves partners and evaluators outside Peru.

- The **ES / EN / QU** buttons in the header switch the language without reloading. The choice is remembered in `localStorage`, and `?lang=es|en|qu` in the URL opens a page in a given language.
- Every text lives in `assets/scripts/i18n.js`. HTML elements point to a key with `data-i18n` (text), `data-i18n-html` (text with markup) or `data-i18n-attr` (attributes such as `placeholder`, `alt`, `aria-label` and the meta description). Scripts call `i18n.t(key, params)`.
- The `lang` attribute of `<html>` changes with the language, so screen readers use the right pronunciation, and each page declares its versions with `<link rel="alternate" hreflang>`.
- Dates follow the locale (`es-PE`, `en-US`). Messages already on screen (form errors, confirmations) are re-translated when the language changes.
- The Quechua translation covers the whole landing page and the main labels of the demo; keys without a Quechua translation fall back to Spanish. It was prepared by the team and **should be reviewed by a native speaker**.

## Accessibility

Target: WCAG 2.1 level AA.

- "Skip to content" link, semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page and an ordered heading hierarchy.
- Text alternatives on informative images; decorative images use `alt=""`.
- Forms: visible labels, `autocomplete`, errors linked to their field with `aria-describedby` and `aria-invalid`, focus moved to the first invalid field, and confirmations announced with `role="status"`.
- Keyboard: visible focus (`:focus-visible`), the mobile menu closes with Escape, and the demo tabs follow the ARIA tabs pattern (arrows, Home, End).
- **A+** button for large text (all sizes are in `rem`, so the whole page scales) and support for `prefers-reduced-motion`.
- Severity is never shown by color alone: it also has an icon and a text label. Touch targets are at least 44–48 px.
- The demo can read the diagnosis aloud (speech synthesis) for users with limited literacy.

## Responsive design

Mobile-first layout tested at 375 px and desktop width. Grids collapse to one column below 800 px, the navigation becomes a menu button, and below 480 px buttons take the full width. Headings use fluid sizes with `clamp()` and there is no horizontal scrolling.

## Conventions

- **Naming in English** for code, files, branches and commits: kebab-case for files, ids and CSS classes (`demo-form`, `frosty-pod-rot.jpg`), camelCase for JavaScript variables and functions (`setupDemoRequestForm`), UPPER_SNAKE_CASE for constants (`SEVERITY`).
- HTML and CSS follow the [Google HTML/CSS Style Guide](https://google.github.io/styleguide/htmlcssguide.html) and the [W3Schools HTML Style Guide](https://www.w3schools.com/html/html5_syntax.asp): lowercase elements and attributes, double quotes, 2-space indentation, no inline styles.
- JavaScript in strict mode, wrapped in an IIFE so nothing leaks to the global scope except `window.i18n`.
- GitFlow branches (`main`, `develop`, `feature/*`, `release/*`, `hotfix/*`), [Conventional Commits](https://www.conventionalcommits.org/) and [Semantic Versioning](https://semver.org/). Details in [CONTRIBUTING.md](CONTRIBUTING.md).

## Photo credits

Wikimedia Commons images with free licenses (Scot Nelson, CC0; Smartse, CC BY-SA 3.0); the full attributions are in the project report.
