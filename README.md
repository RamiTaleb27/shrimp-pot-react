# Shrimp Pot — Al Nahyan, Abu Dhabi

A React + Tailwind CSS + Framer Motion rebuild of the Shrimp Pot restaurant site.

## Stack

- **React 18** + **Vite** — app shell and dev server
- **Tailwind CSS** — utility-first styling, with the brand's design tokens (colors, fonts) added in `tailwind.config.js`
- **Framer Motion** — the hero bucket-pour animation, scroll-reveal on every section, and hover micro-interactions

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  App.jsx              # composes every section
  data.js               # menu, sauces, reviews, hours — edit content here
  index.css             # Tailwind entry + a few custom utilities (torn edge, dot grid)
  components/
    Nav.jsx
    Hero.jsx             # bucket-pour animation (Framer Motion)
    Marquee.jsx          # scrolling ticker
    SectionHead.jsx      # shared eyebrow + heading layout
    Steps.jsx            # "How it works" 4-step ritual
    CatchSection.jsx     # seafood grid
    Sauces.jsx           # sauce swatches
    Extras.jsx           # sides & menu extras
    Reviews.jsx          # rating badge + testimonials
    Visit.jsx            # hours, address, directions
    Footer.jsx
    Icons.jsx            # hand-drawn SVG icon set (logo, bucket, seafood icons)
```

## Editing content

Nearly everything text-based — menu items, sauces, sides, reviews, hours, address,
rating — lives in `src/data.js`. Update it there and every section re-renders
automatically.

## Notes

- Fonts (Anton / Work Sans / Space Mono) load from Google Fonts in `index.html`.
- Colors and fonts are defined as Tailwind theme extensions in `tailwind.config.js`
  (`charcoal`, `paper`, `sauce`, `curry`, `shell`, `ink`, `cream`, etc.) so they're
  available as utility classes (`bg-sauce`, `text-curry`, `font-display`, ...).
- All animations respect `prefers-reduced-motion` where practical (the hero pour
  skips straight to its end state; scroll-reveals still fade gently).
# shrimp-pot-react
