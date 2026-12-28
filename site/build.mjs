// Builds the website into dist/ from the files in tastes/. No install needed.
// Usage: node site/build.mjs
// Links to GitHub go through /github, /share, /correct, /wanted and /contributing. Their addresses live in vercel.json.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const SITE = 'https://taste.thellmshop.com'
const HOST = SITE.replace('https://', '')
const UNSIGNED = ['prathmesh-garule', 'TheLLMshop'] // starter files were drafted with AI help, so they carry no byline here

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
rmSync(dist, { recursive: true, force: true })
const read = path => readFileSync(join(root, path), 'utf8').replace(/\r\n/g, '\n')
const write = (path, text) => {
  mkdirSync(dirname(join(dist, path)), { recursive: true })
  writeFileSync(join(dist, path), text)
}

// The six posters in examples/barsaat, with the colours the page takes on beside each one.
const posters = [
  { name: 'matchbox-label', bg: '#F6C231', ink: '#1B1B1B', alt: 'A stern green frog holding a red umbrella and a glass of tea, on a red matchbox label' },
  { name: 'truck-art', bg: '#0057B8', ink: '#FFFFFF', alt: 'Painted eyes, lotuses and big Hindi letters in bright bordered panels' },
  { name: 'ukiyo-e', bg: '#1F3A5F', ink: '#F4EBD8', alt: 'A person sheltering under a leaf in slanting rain by the sea' },
  { name: 'risograph-zine', bg: '#FF48B0', ink: '#1A0F3C', alt: 'A huge pink cup printed slightly out of register in pink and blue' },
  { name: 'swiss-grid', bg: '#D81F18', ink: '#FFFFFF', alt: 'The word Barsaat running up the page beside a red half circle and black bars of rain' },
  { name: 'film-noir', bg: '#111111', ink: '#F1EFE9', alt: 'A figure in silhouette taking a cup under a single lamp in the rain' },
]

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

// ---------- Read the tastes. They can sit in tastes/ or in one folder per art form.

const tastes = []
for (const entry of readdirSync(join(root, 'tastes'), { withFileTypes: true })) {
  const paths = entry.isDirectory()
    ? readdirSync(join(root, 'tastes', entry.name)).map(f => `${entry.name}/${f}`)
    : [entry.name]
  for (const path of paths) {
    if (!path.endsWith('.md') || path === 'INDEX.md') continue
    const text = read(`tastes/${path}`)
    const front = text.match(/^---\n([\s\S]*?)\n---\n/)
    if (!front) throw new Error(`tastes/${path}: no block between --- lines at the top`)
    const meta = Object.fromEntries(front[1].split('\n').filter(l => l.includes(':'))
      .map(l => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]))
    if (!/^[a-z0-9-]+$/.test(meta.name || '')) throw new Error(`tastes/${path}: name should be lowercase letters, numbers and dashes`)
    tastes.push({
      ...meta,
      group: path.includes('/') ? path.split('/')[0] : '',
      by: (meta.by || '').split(',').map(s => s.trim()).filter(s => s && !UNSIGNED.includes(s)),
      palette: ((meta.palette || '').match(/#[0-9a-f]{6}\b/gi) || []).slice(0, 6),
      body: text.slice(front[0].length),
      text,
    })
  }
}
tastes.sort((a, b) => a.title.localeCompare(b.title))
const byName = new Map(tastes.map(t => [t.name, t]))
const reserved = ['index', 'skill', 'slop', 'template', 'github', 'share', 'correct', 'wanted', 'contributing', '404']
if (byName.size !== tastes.length) throw new Error('two tastes have the same name')
for (const t of tastes) if (reserved.includes(t.name)) throw new Error(`"${t.name}" is an address the website already uses`)

// ---------- Colour

const light = hex => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a, b) => (Math.max(light(a), light(b)) + 0.05) / (Math.min(light(a), light(b)) + 0.05)
// Text takes a colour from the taste's own palette when one is readable, and black or white when none is.
const inkOn = (bg, palette = []) => {
  const best = [...palette].sort((a, b) => contrast(bg, b) - contrast(bg, a))[0]
  if (best && contrast(bg, best) >= 5) return best
  return contrast(bg, '#111111') > contrast(bg, '#FFFFFF') ? '#111111' : '#FFFFFF'
}
const field = t => {
  const bg = t.palette[0] || '#FFFFFF'
  return { bg, ink: inkOn(bg, t.palette) }
}
const strips = t => t.palette.slice(1).map(c => `<i style="background:${c}"></i>`).join('')

// ---------- Markdown. Only what the taste files use, and everything is escaped first.

const target = href => {
  if (/^https?:\/\//.test(href)) return href
  const name = href.split('/').pop().replace(/\.md$/, '')
  return byName.has(name) ? `/${name}` : null
}
const inline = s => esc(s)
  .replace(/\[([^\]]+)\]\(([^()\s]*(?:\([^()\s]*\)[^()\s]*)*)\)/g, (_, label, href) => {
    const to = target(href)
    return to ? `<a href="${to}"${to.startsWith('/') ? '' : ' rel="noopener nofollow"'}>${label}</a>` : label
  })
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/(^|[^\w*])\*([^*]+)\*/g, '$1<em>$2</em>')
  .replace(/`([^`]+)`/g, '<code>$1</code>')

const blocks = md => md.trim().split(/\n{2,}/).map(block => {
  if (/^- /.test(block)) return `<ul>${block.split(/\n(?=- )/).map(li => `<li>${inline(li.slice(2).replace(/\n\s*/g, ' '))}</li>`).join('')}</ul>`
  if (/^### /.test(block)) return `<h3>${inline(block.slice(4))}</h3>`
  return `<p>${inline(block.replace(/\n/g, ' '))}</p>`
}).join('\n')

// ---------- What an AI reads: plain text at /<name>.md

const absolute = md => md.replace(/\]\((?!https?:)([^)]*?)([^/)]+)\.md\)/g, (_, dir, file) => `](${SITE}/${file.toLowerCase()}.md)`)
const plain = t => absolute(t.text.replace(/^by:.*\n/m, t.by.length ? `by: ${t.by.join(', ')}\n` : ''))

// ---------- Pages

const page = ({ path, title, description, body, theme }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="${theme}">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Taste">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE}/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="One tea stall poster made in six different tastes">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">
<script src="/site.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${body}
<footer class="band">
  <p><strong>Taste</strong> is open source under the MIT License. Free for anyone to use, in anything.</p>
  <nav aria-label="Footer"><a href="/#library">All tastes</a><a href="/#contribute">Contribute</a><a href="/github">GitHub</a><a href="https://thellmshop.com">The LLM Shop</a></nav>
</footer>
<p id="said" role="status"></p>
</body>
</html>
`

const nav = `<header class="top band"><a class="mark" href="/">Taste</a><nav aria-label="Main"><a href="/#library">Library</a><a href="/#use">Use it</a><a href="/#contribute">Contribute</a></nav></header>`
const link = name => `${SITE}/${name}.md`

const card = t => {
  const { bg, ink } = field(t)
  return `<li class="card" data-group="${esc(t.group)}" data-find="${esc([t.title, t.feeling, t.from, t.domain, t.group].join(' ').toLowerCase())}">
  <a href="/${t.name}"><span class="shade${t.palette.length ? '' : ' none'}" style="--bg:${bg};--on:${ink}"><b>${esc(t.title)}</b>${t.palette.length
    ? `<span class="strips">${strips(t)}</span></span>\n  <span class="feel">${esc(t.feeling)}</span>`
    : `<span class="big">${esc(t.feeling)}</span></span>`}</a>
  <button type="button" data-copy="${link(t.name)}" aria-label="Copy the link for ${esc(t.title)}">Copy link</button>
</li>`
}

// Only names that could be GitHub usernames become links.
const profile = name => /^[a-z\d][a-z\d-]{0,38}$/i.test(name) ? `<a href="https://github.com/${name}" rel="noopener nofollow">${name}</a>` : esc(name)
const people = [...new Set(tastes.flatMap(t => t.by))].sort((a, b) => a.localeCompare(b))

const groups = [...new Set(tastes.map(t => t.group).filter(Boolean))].sort()
const shown = posters.filter(p => byName.has(p.name)).map(p => ({ ...p, title: byName.get(p.name).title }))
const first = shown[0]

const questions = [
  ['what', 'What is it?', "The narrower the better. A place, a craft, an era, a habit of your grandmother's.", 1],
  ['feeling', 'How does it feel to be near it?', '', 2],
  ['do', 'What does it always do?', '', 3],
  ['refuse', 'What would ruin it?', 'What do bad imitations get wrong?', 3],
  ['look', 'Where can we see it?', 'Real works, places or people. Links are welcome.', 2],
]

write('index.html', page({
  path: '/',
  title: 'Taste: give your AI a point of view',
  description: `An open library of ${tastes.length} human tastes. Copy one link, give it to any AI, and it stops making the same thing as everyone else.`,
  theme: first.bg,
  body: `<div class="hero" id="hero" style="--bg:${first.bg};--on:${first.ink}">
${nav}
<main id="main" class="band">
  <div class="pitch">
    <h1>Give your AI some taste.</h1>
    <p class="lead">This is an open library of human taste. Copy one link, give it to any AI, and your website, poster or video gets a point of view.</p>
    <div class="copybox">
      <p id="pick-label">This poster follows <a id="pick-title" href="/${first.name}">${esc(first.title)}</a></p>
      <div><code>${HOST}/<wbr><span id="pick-link">${first.name}.md</span></code><button type="button" id="pick-copy" data-copy="${link(first.name)}">Copy link</button></div>
    </div>
  </div>
  <div class="show">
    <img id="poster" src="/posters/${first.name}.webp" width="800" height="1000" alt="${esc(first.alt)}">
    <div class="thumbs" role="group" aria-label="See the same poster in another taste">
      ${shown.map((p, i) => `<button type="button" aria-pressed="${i === 0}" aria-label="${esc(p.title)}" data-name="${p.name}" data-title="${esc(p.title)}" data-bg="${p.bg}" data-ink="${p.ink}" data-alt="${esc(p.alt)}"><img src="/posters/${p.name}.webp" width="800" height="1000" alt=""></button>`).join('\n      ')}
    </div>
    <p class="note">One brief, six tastes: a poster for a made-up tea stall that opens only when it rains. Claude made each one by following a file from this library.</p>
  </div>
</main>
</div>

<section id="library" class="band">
  <div class="head"><h2>Pick a taste</h2><p>${tastes.length} so far. Choose by how it feels, not by what you are making. A website can take its taste from a quilt.</p></div>
  <div class="tools"><label for="find">Search</label><input id="find" type="search" placeholder="rain, Mumbai, film, quiet" autocomplete="off">
  ${groups.length ? `<div class="groups" role="group" aria-label="Art form"><button type="button" data-g="" aria-pressed="true">All</button>${groups.map(g => `<button type="button" data-g="${esc(g)}" aria-pressed="false">${esc(g[0].toUpperCase() + g.slice(1))}</button>`).join('')}</div>` : ''}</div>
  <ul class="cards" id="cards">
${tastes.map(card).join('\n')}
  </ul>
  <p id="nothing" hidden>Nothing here matches that yet. <a href="#contribute">Add it yourself</a>.</p>
</section>

<section id="use" class="band">
  <h2>Three ways to use it</h2>
  <div class="ways">
    <div><h3>Any AI that can open links</h3><p>Copy a taste's link and paste it with your request.</p>
      <blockquote>Read ${HOST}/${first.name}.md and follow it. Make a menu for my café.</blockquote></div>
    <div><h3>Image and video tools</h3><p>Most of them can't open links. Open a taste, press “Copy full text” and paste that instead. The “In practice” part has wording for image prompts.</p></div>
    <div><h3>Claude Code, Codex, Cursor</h3><p>Install the whole library once, then ask for a taste by name.</p>
      <div class="cmd"><code>npx skills add <span>TheLLMshop/taste</span></code><button type="button" data-copy="npx skills add TheLLMshop/taste">Copy</button></div></div>
  </div>
</section>

<section id="contribute" class="band">
  <div class="ask">
    <h2>Add your taste</h2>
    <p class="lead">You don't need to code, and you don't need to be an artist. You need to care about something specific.</p>
    <p>What does a good wedding card look like in your town? Why is your aunt's kitchen more beautiful than any kitchen on the internet? Answer five questions in any language, and someone will turn them into a file and credit you.</p>
    <p>Most of the library was drafted with AI help to get it started. If you practise one of these traditions, correcting it is the most useful thing you can do.</p>
    <ul class="also"><li><a href="/wanted">See which tastes we are looking for</a></li><li><a href="/correct">Fix something we got wrong</a></li><li><a href="/contributing">Write the file yourself and open a pull request</a></li><li><a href="/github">See the project on GitHub</a></li></ul>
  </div>
  <form id="share" action="/share" method="get">
    ${questions.map(([id, label, hint, rows]) => `<div><label for="q-${id}">${label}</label>${hint ? `<small id="h-${id}">${esc(hint)}</small>` : ''}${rows === 1
      ? `<input id="q-${id}" name="${id}" required maxlength="120"${hint ? ` aria-describedby="h-${id}"` : ''}>`
      : `<textarea id="q-${id}" name="${id}" rows="${rows}" required${hint ? ` aria-describedby="h-${id}"` : ''}></textarea>`}</div>`).join('\n    ')}
    <button type="submit">Continue on GitHub</button>
    <small>This opens GitHub with your answers filled in, and you press the last button there. You need a free GitHub account, and your username will show next to your taste.</small>
  </form>
</section>${people.length ? `

<section id="people" class="band">
  <h2>People who added to it</h2>
  <ul class="people">
${people.map(p => `<li>${profile(p)} ${tastes.filter(t => t.by.includes(p)).map(t => `<a href="/${t.name}">${esc(t.title)}</a>`).join(', ')}</li>`).join('\n')}
  </ul>
</section>` : ''}`,
}))

tastes.forEach((t, i) => {
  const { bg, ink } = field(t)
  const poster = shown.find(p => p.name === t.name)
  const next = tastes[(i + 1) % tastes.length]
  const nextField = field(next)
  const [, ...parts] = t.body.split(/^## /m)
  const sections = parts.map(p => ({ title: p.slice(0, p.indexOf('\n')).trim(), md: p.slice(p.indexOf('\n')) }))
  write(`${t.name}.html`, page({
    path: `/${t.name}`,
    title: `${t.title} | Taste`,
    description: `${t.title}: ${t.feeling}. Copy the link and give it to your AI.`,
    theme: bg,
    body: `<div class="hero one${t.palette.length ? '' : ' none'}" style="--bg:${bg};--on:${ink}">
${nav}
<div class="band${poster ? ' with' : ''}">
  <div class="pitch">
    <h1>${esc(t.title)}</h1>
    <p class="lead">${esc(t.feeling)}</p>
    <p class="from">From ${esc(t.from)}${t.after ? `<br>After ${inline(t.after)}` : ''}${t.by.length ? `<br>Written by ${t.by.map(profile).join(', ')}` : ''}</p>
    <div class="copybox"><div><code>${HOST}/<wbr>${t.name}.md</code><button type="button" data-copy="${link(t.name)}">Copy link</button></div>
    <button type="button" class="second" data-copy-from="raw">Copy full text</button></div>
  </div>
  ${poster ? `<img src="/posters/${t.name}.webp" width="800" height="1000" alt="${esc(poster.alt)}">` : ''}
</div>
<div class="strips">${strips(t)}</div>
</div>
<main id="main" class="band taste">
${sections.map(s => `<section${/^(What it believes|Check)$/.test(s.title) ? ' class="wide"' : ''}><h2>${esc(s.title)}</h2>${blocks(s.md)}</section>`).join('\n')}
<p class="wide honest">${t.status === 'reviewed'
      ? 'Someone who knows this tradition has checked this file.'
      : 'This one was drafted with AI help and nobody who practises the tradition has checked it yet.'} <a href="/correct?title=${encodeURIComponent(`Correction: ${t.title}`)}&amp;which=${encodeURIComponent(t.title)}">Tell us what is wrong with it</a></p>
</main>
<a class="next band" href="/${next.name}" style="--bg:${nextField.bg};--on:${nextField.ink}"><small>Next</small><b>${esc(next.title)}</b><span>${esc(next.feeling)}</span></a>
<textarea id="raw" hidden readonly aria-label="Full text">
${esc(plain(t))}</textarea>`,
  }))
  write(`${t.name}.md`, plain(t))
})

write('404.html', page({
  path: '/404', title: 'Not found | Taste', description: 'That page is not here.', theme: '#F6C231',
  body: `<div class="hero one" style="--bg:#F6C231;--on:#1B1B1B">${nav}<main id="main" class="band"><div class="pitch"><h1>That taste isn't here.</h1><p class="lead"><a href="/#library">Look through the library</a>, or <a href="/#contribute">add it yourself</a>.</p></div></main></div>`,
}))

// ---------- The whole library, for agents

const index = `# Taste: index

${tastes.length} tastes. Choose by the feeling, then open that one link and follow it.

${tastes.map(t => `- [${t.title}](${link(t.name)}): ${t.feeling} (${t.domain}; ${t.from})`).join('\n')}
`
write('index.md', index)
write('slop.md', absolute(read('SLOP.md')))
write('template.md', absolute(read('TEMPLATE.md')))
const skill = read('SKILL.md')
write('skill.md', absolute(skill)
  .replaceAll('`tastes/INDEX.md`', `${SITE}/index.md`)
  .replaceAll('`SLOP.md`', `${SITE}/slop.md`)
  .replaceAll('`TEMPLATE.md`', `${SITE}/template.md`)
  .replace(/This folder holds a library of tastes\. Each file in `[^`]+`/, 'This is a library of tastes. Each one'))
write('llms.txt', `# Taste

> An open library of human tastes that AI tools read before making a website, poster, image, video or piece of writing.

To use one taste, open its link and follow it. To choose from all of them, read ${SITE}/skill.md first.

${index.split('\n').slice(2).join('\n')}`)

// `npx skills add https://taste.thellmshop.com` reads this folder.
const pack = '.well-known/skills'
const files = ['SKILL.md', 'SLOP.md', 'TEMPLATE.md', 'tastes/INDEX.md']
for (const f of files) write(`${pack}/taste/${f}`, read(f))
for (const t of tastes) {
  const f = `tastes/${t.group ? `${t.group}/` : ''}${t.name}.md`
  files.push(f)
  write(`${pack}/taste/${f}`, t.text.replace(/^by:.*\n/m, t.by.length ? `by: ${t.by.join(', ')}\n` : ''))
}
write(`${pack}/index.json`, JSON.stringify({ skills: [{ name: 'taste', description: skill.match(/^description: (.*)$/m)[1], files }] }))

write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`)
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', ...tastes.map(t => `/${t.name}`)].map(p => `<url><loc>${SITE}${p || '/'}</loc></url>`).join('')}</urlset>\n`)

for (const p of shown) cpSync(join(root, `examples/barsaat/${p.name}.webp`), join(dist, `posters/${p.name}.webp`))
for (const f of ['style.css', 'site.js', 'favicon.svg', 'og.jpg', 'fonts']) cpSync(join(root, 'site', f), join(dist, f), { recursive: true })

console.log(`Built ${tastes.length} tastes into dist/`)
