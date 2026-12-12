# Anirudh Dhagate's portfolio

React renders the eight main pages to static HTML at build time. GitHub Pages
serves the generated files from the repository root, using the existing URLs.
No server, API, or client-side routing is required. The legacy theme still
handles its mobile menu, scrolling and animations in the browser.

```sh
npm ci
npm run build
npm test
python -m http.server 8000
```

Edit the shared layout in `src/Portfolio.jsx`, project content in
`src/projects.jsx`, and page titles in `src/pages.json`. Rebuild and commit
the generated root HTML alongside source changes. The theme reference page
and published R notebook are unchanged. See `LICENSE.txt` and `README.txt`
for the original theme attribution.
