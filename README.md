# Portfolio

Personal career portfolio of Aseem Mehta, a backend software engineer.

Live site: https://aseemmehta.github.io/portfolio/

## Stack
- React, React Router (hash routing) and Vite
- Plain CSS with light and dark themes
- GitHub Actions deploys to GitHub Pages on every push to `main`
- Optional Google Analytics 4, loaded only after the visitor accepts

## Tools dropdown
The **Tools** item in the header reads `public/tools.json` at runtime. Add another
entry to the `tools` array to link to another site; no code change is needed:

```json
{ "label": "My tool", "url": "https://aseemmehta.github.io/my-tool/", "description": "Short blurb" }
```

Only HTTPS URLs on `aseemmehta.github.io` are shown. Edit `tools.json` directly in
the deployed repo to add or remove links.

## Shared theme
All apps on `https://aseemmehta.github.io/` use the same `localStorage` key, `theme`.
Its value is `light` or `dark`; when it is unset the browser's system preference is
used. Changing the theme in any connected app updates the others, including tabs
that are already open. The other apps are FileSecure, the Job Application Tracker
and Tasker.

## Run locally
Requires Node 22 or newer.

    npm install
    npm run dev

Build for production with `npm run build`. The output is in `dist/`.
