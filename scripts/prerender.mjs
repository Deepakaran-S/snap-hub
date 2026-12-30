// Runs after `vite build`: writes a finished HTML file for every page, plus sitemap.xml and robots.txt.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

const { ALL_PATHS, metaFor, render, SITE, structuredData } = await import('../dist-ssr/prerender.js')
const template = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const page = (path, head) =>
  template
    .replace(/<title>.*?<\/title>/s, '')
    .replace(/<meta name="description".*?>/s, '')
    .replace('</head>', () => `${head}</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`)

for (const path of ALL_PATHS) {
  const m = metaFor(path)
  const url = SITE + path
  const image = `${SITE}/share/${m.image}.jpg`
  const html = page(path, `
    <title>${esc(m.title)}</title>
    <meta name="description" content="${esc(m.description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="${m.product ? 'product' : 'website'}" />
    <meta property="og:site_name" content="Snap Hubz" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:title" content="${esc(m.title)}" />
    <meta property="og:description" content="${esc(m.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(structuredData(path, m)).replace(/</g, '\\u003c')}</script>
  `)
  const file = path === '/' ? 'dist/index.html' : `dist${path}.html`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

writeFileSync('dist/404.html', page('/404', '<title>Page not found | Snap Hubz</title><meta name="robots" content="noindex" />'))
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${ALL_PATHS.map((p) => `  <url><loc>${SITE}${p}</loc>${p.startsWith('/posters/') ? `<image:image><image:loc>${SITE}${p}.webp</image:loc></image:image>` : ''}</url>`).join('\n')}
</urlset>
`)
rmSync('dist-ssr', { recursive: true })
console.log(`Wrote ${ALL_PATHS.length} pages, sitemap.xml and robots.txt`)
