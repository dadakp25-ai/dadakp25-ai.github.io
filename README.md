# Portfolio v3 — Minimal / Professional

A clean, editorial portfolio for Dada Khalandar Puletipalli. Restrained
near-monochrome palette with a single warm accent, serif display type
(Fraunces) + Inter, and **scroll-open reveal animations that replay in both
directions** (content "opens" as it enters and re-closes as it leaves, so it
re-animates whether you scroll down or back up).

Built with plain HTML, CSS & vanilla JS — no framework, no build step.
Automatically adapts to light/dark via `prefers-color-scheme`.

## View locally
```bash
# from the project root
python3 -m http.server 8000
# then open http://localhost:8000/v3/
```

## Deploy
Drag the `v3` folder into Netlify/Vercel, or push to GitHub Pages. No build step.

## Customize
- Content: `index.html`
- Palette & type: CSS variables in `:root` (and the dark `@media` block) of `styles.css`
- Accent color: `--accent`
- Animations: the `[data-anim]` blocks in `styles.css` + `script.js`
