import { readFile, writeFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import App from './.ssr/App.js'

const file = 'dist/index.html'
const html = await readFile(file, 'utf8')
const markup = renderToString(createElement(App))
const root = '<div id="root"></div>'
if (!html.includes(root) || (markup.match(/<h1\b/g) || []).length !== 1 || !markup.includes('<h2')) {
  throw new Error('Invalid landing page markup')
}
await writeFile(file, html.replace(root, () => '<div id="root">' + markup + '</div>'))

import sharp from 'sharp'
const card = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="lime" x2="0.3" y2="1">
      <stop stop-color="#d9ff3d"/><stop offset="1" stop-color="#395604"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#080908"/>
  <circle cx="934" cy="315" r="177" fill="none" stroke="url(#lime)" stroke-width="58"/>
  <g font-family="DejaVu Sans, sans-serif" font-weight="bold" fill="#fff">
    <text x="74" y="106" font-size="26" fill="#a3e635">eugendrky.github.io</text>
    <text x="68" y="256" font-size="82">Евгений</text>
    <text x="68" y="350" font-size="82">Дроздовский</text>
    <text x="72" y="463" font-size="42" fill="#bef264">Внешний директор</text>
    <text x="72" y="517" font-size="42" fill="#bef264">по маркетингу</text>
  </g>
</svg>`
await sharp(Buffer.from(card)).jpeg({ quality: 92 }).toFile('dist/media/social.jpg')
