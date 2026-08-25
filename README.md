# Ina Wa — React app

Vite + React port of the Ina Wa homepage design.

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build     # outputs to dist/
npm run preview
```

## Structure

- `src/App.jsx` — the whole page: loading screen, sticky header nav, four scroll-snap panels (Home, How it works, Packages, Contact)
- `src/components/Logo.jsx` — the Ina Wa mark; `charging` prop animates the bottom-up fill
- `src/components/LoadingScreen.jsx` — charge-fill + phone-flicker intro, fades out after 4.6s
- `src/components/Packages.jsx` — three station cards, highlight auto-cycles every 3.2s
- `src/index.css` — keyframes and resets (all other styling is inline)
- `public/packages/` — station illustrations

## Notes

- Copy in the panels is intentionally blank — fill in the headings, body text and stats.
- The hero image slot is a placeholder `div`; drop a real `<img>` in `App.jsx`.
- Breakpoint for mobile is `window.innerWidth < 900`, handled by the `useNarrow` hook in `App.jsx`.
