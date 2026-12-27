// Writes complete English (dist/index.html) and Japanese (dist/ja/index.html) pages,
// so text, links and search data are there before JavaScript runs.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const ssrDir = '.portfolio-ssr'
await build({
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.tsx', outDir: ssrDir, emptyOutDir: true, copyPublicDir: false, minify: false, rolldownOptions: { output: { entryFileNames: '[name].mjs' } } },
})
const { renderPortfolio } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.mjs')).href)
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
try {
  const template = readFileSync('dist/index.html', 'utf8')
  if (!template.includes('<!--portfolio-head-->') || !template.includes('<!--portfolio-content-->')) throw Error('The page template is missing its placeholders')
  for (const locale of ['en', 'ja']) {
    const { html, seo } = renderPortfolio(locale, '/')
    const metas = {
      description: seo.description, robots: seo.robots, author: 'Uddin Sahab', 'theme-color': '#101d24',
      'og:type': 'profile', 'og:site_name': 'Uddin Sahab — Portfolio', 'og:locale': seo.locale,
      'og:title': seo.title, 'og:description': seo.description, 'og:url': seo.canonical,
      'og:image': seo.image, 'og:image:alt': seo.imageAlt, 'og:image:type': 'image/png', 'og:image:width': '1254', 'og:image:height': '1254',
      'twitter:card': 'summary_large_image', 'twitter:title': seo.title, 'twitter:description': seo.description, 'twitter:image': seo.image, 'twitter:image:alt': seo.imageAlt,
    }
    const head = [
      `<title>${escape(seo.title)}</title>`,
      ...Object.entries(metas).map(([key, value]) => `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${escape(value)}" />`),
      `<link rel="canonical" href="${escape(seo.canonical)}" />`,
      ...Object.entries(seo.alternatives).map(([lang, href]) => `<link rel="alternate" hreflang="${lang}" href="${escape(href)}" data-portfolio-alternate />`),
      `<script id="page-structured-data" type="application/ld+json">${JSON.stringify(seo.schema).replaceAll('<', '\\u003c')}</script>`,
    ].join('\n    ')
    const page = template.replace('<html lang="en">', `<html lang="${locale}">`).replace('<!--portfolio-head-->', head).replace('<!--portfolio-content-->', html)
    const path = locale === 'ja' ? 'dist/ja/index.html' : 'dist/index.html'
    mkdirSync('dist/ja', { recursive: true })
    writeFileSync(path, page)
    if (locale === 'en') writeFileSync('dist/404.html', page)
    console.log(`Pre-rendered ${path} (${Buffer.byteLength(page)} bytes)`)
  }
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['', 'ja/'].map(path => `  <url><loc>https://sushihabse.github.io/${path}</loc><xhtml:link rel="alternate" hreflang="en" href="https://sushihabse.github.io/"/><xhtml:link rel="alternate" hreflang="ja" href="https://sushihabse.github.io/ja/"/><xhtml:link rel="alternate" hreflang="x-default" href="https://sushihabse.github.io/"/></url>`).join('\n')}
</urlset>
`)
  writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: https://sushihabse.github.io/sitemap.xml\n')
} finally { rmSync(ssrDir, { recursive: true, force: true }) }
