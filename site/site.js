const $ = s => document.querySelector(s)
const $$ = s => [...document.querySelectorAll(s)]

// Copying
const said = $('#said')
let hide
function say(text) {
  said.textContent = text
  said.classList.add('on')
  clearTimeout(hide)
  hide = setTimeout(() => said.classList.remove('on'), 4000)
}
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const box = Object.assign(document.createElement('textarea'), { value: text })
    document.body.append(box)
    box.select()
    const ok = document.execCommand('copy')
    box.remove()
    return ok
  }
}
document.addEventListener('click', async event => {
  const button = event.target.closest('[data-copy], [data-copy-from]')
  if (!button) return
  const { copy: text, copyFrom } = button.dataset
  if (!await copy(copyFrom ? document.getElementById(copyFrom).value : text)) return say('Copying is blocked here. Select the text and copy it by hand.')
  say(text?.startsWith('npx') ? 'Copied. Run it in your terminal.' : 'Copied. Paste it to your AI with your request.')
  button.dataset.label ??= button.textContent
  button.textContent = 'Copied'
  clearTimeout(button.reset)
  button.reset = setTimeout(() => { button.textContent = button.dataset.label }, 2000)
})

// The poster on the home page
const thumbs = $$('.thumbs button')
for (const thumb of thumbs) thumb.addEventListener('click', () => {
  const { name, title, bg, ink, alt } = thumb.dataset
  for (const t of thumbs) t.setAttribute('aria-pressed', t === thumb)
  Object.assign($('#poster'), { src: `/posters/${name}.webp`, alt })
  $('#hero').style.cssText = `--bg:${bg};--on:${ink}`
  $('meta[name=theme-color]').content = bg
  Object.assign($('#pick-title'), { textContent: title, href: `/${name}` })
  $('#pick-link').textContent = `${name}.md`
  const button = $('#pick-copy')
  button.dataset.copy = button.dataset.copy.replace(/[^/]+$/, `${name}.md`)
  button.textContent = 'Copy link'
})

// Search and art forms
const find = $('#find')
if (find) {
  const cards = $$('.card')
  const groups = $$('.groups button')
  let group = ''
  const filter = () => {
    const words = find.value.toLowerCase().split(/\s+/).filter(Boolean)
    let count = 0
    for (const card of cards) {
      const show = (!group || card.dataset.group === group) && words.every(w => card.dataset.find.includes(w))
      card.hidden = !show
      count += show
    }
    $('#nothing').hidden = count > 0
  }
  find.addEventListener('input', filter)
  for (const button of groups) button.addEventListener('click', () => {
    group = button.dataset.g
    for (const b of groups) b.setAttribute('aria-pressed', b === button)
    filter()
  })
  filter()
}

// Sharing a taste: open GitHub's form with the answers already in it
$('#share')?.addEventListener('submit', async event => {
  event.preventDefault()
  const answers = Object.fromEntries(new FormData(event.target))
  const address = fields => `/share?${new URLSearchParams({ title: `Taste: ${answers.what}`, ...fields })}`
  let url = address(answers)
  // GitHub refuses very long addresses, so long answers travel on the clipboard instead.
  if (url.length > 6000) {
    const labels = Object.fromEntries($$('#share label').map(l => [l.htmlFor.slice(2), l.textContent]))
    const copied = await copy(Object.entries(answers).map(([id, text]) => `${labels[id]}\n${text}`).join('\n\n'))
    if (!copied) return say('Your answers are too long to carry over. Please copy them by hand first.')
    say('Your answers are long, so we copied them. Paste them into the boxes on GitHub.')
    url = address({ what: answers.what })
    return setTimeout(() => { location.href = url }, 3500)
  }
  location.href = url
})
