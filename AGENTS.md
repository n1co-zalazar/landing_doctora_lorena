# AGENTS.md

## Commands (from `package.json`)
- `npm run dev` — start Vite dev server (HMR).
- `npm run build` — production build.
- `npm run preview` — serve the production build locally.
- `npm run lint` — run Oxlint (`oxlint`, configured by `.oxlintrc.json`).

No test script/framework is configured in this repo. There is no CI workflow.

## Project shape
- Small React + Vite single-page app (JS/JSX, ESM; no TypeScript).
- Entry: `index.html` -> `src/main.jsx` -> `src/App.jsx`.
- `src/App.jsx` is the landing page (single large component) with anchor sections: `#servicios`, `#sobre-mi`, `#ubicacion` (`#agendar` is linked from the navbar CTA).
- Static assets: `public/` (`favicon.svg`, `icons.svg`) and `src/assets/` (`hero.png` exists but is not currently referenced by the app; hero/about use placeholders in JSX).
- `src/App.css` is leftover Vite template styling and is not imported by the app.

## Styling / Tailwind
- Tailwind v4 is wired via PostCSS (`postcss.config.js` uses `@tailwindcss/postcss`) and `src/index.css` (`@import "tailwindcss";` + `@theme` tokens).
- Theme tokens used in JSX (`medicalDark`, `medicalMint`, `medicalBg`, `medicalCardBg`, etc.) are defined in `src/index.css` under `@theme`.
- `tailwind.config.js` also defines some of the same color names with different hex values; when changing theme colors, update/check `src/index.css` first and keep `tailwind.config.js` consistent to avoid confusion.

## Content / behavior notes
- WhatsApp CTA links are hardcoded in multiple places in `src/App.jsx` (form submit, service/contact buttons, floating button). The floating button currently uses a different number than the other CTAs—confirm before changing.
- `README.md` is the generic Vite template and is not a reliable source of project-specific behavior.
