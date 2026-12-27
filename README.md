# Uddin Sahab — Portfolio

Live: https://sushihabse.github.io/ (English) · https://sushihabse.github.io/ja/ (日本語)

React + Vite. Both language pages are pre-rendered at build time, so the text is in the HTML.
Every push to `main` publishes the site through GitHub Actions (`.github/workflows/pages.yml`).

```
npm install
npm run dev      # local preview
npm run build    # dist/ with index.html, ja/index.html, sitemap.xml, robots.txt
```

Content: `src/content.ts` (English), `src/content.ja.ts` (Japanese), `src/ui.ts` (labels).
