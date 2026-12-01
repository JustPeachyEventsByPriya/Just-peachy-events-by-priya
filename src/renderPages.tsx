/// <reference types="node" />

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { renderToString } from 'react-dom/server'
import App from './App'
import { workCategories, workHref } from './data/workNavigation'

const site = 'https://justpeachyeventsbypriya.com'
const template = await readFile('dist/index.html', 'utf8')
const pages = [
  { path: '/' },
  {
    path: workHref(),
    title: 'Event Décor Gallery',
    description: 'Browse wedding, milestone, traditional celebration, and styling photos by Just Peachy Events by Priya across Durham Region and the GTA.',
  },
  ...workCategories.map(([category, label]) => ({
    path: workHref(category),
    title: `${label} Décor Gallery`,
    description: `See ${label.toLowerCase()} décor by Just Peachy Events by Priya in Durham Region and the Greater Toronto Area.`,
  })),
]

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
}

for (const { path, title, description } of pages) {
  let html = template.replace('<div id="root"></div>', () => (
    `<div id="root">${renderToString(<App path={path} />)}</div>`
  ))

  if (title && description) {
    html = html
      .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)} | Just Peachy Events by Priya</title>`)
      .replace(/<meta name="description" content="[^"]*"[^>]*>/, `<meta name="description" content="${escapeHtml(description)}" />`)
      .replace(/<link rel="canonical" href="[^"]*"[^>]*>/, `<link rel="canonical" href="${site}${path}" />`)
  }

  const directory = `dist${path}`
  await mkdir(directory, { recursive: true })
  await writeFile(`${directory}index.html`, html)
}

const urls = pages.map(({ path }) => `  <url><loc>${site}${path}</loc></url>`).join('\n')
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
