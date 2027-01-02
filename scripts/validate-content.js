/** Checks content integrity: translations, story graph, cross-references, images. Run: npm run test:content */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import bg from '../src/i18n/bg/index.js'
import en from '../src/i18n/en/index.js'
import { chapters, discoveryById, endings, epilogueNotes, meets, nextScenes } from '../src/data/chapters/index.js'
import { knives, knifeById, vocab, categories } from '../src/data/knives/index.js'
import { steels, microstructures, elements } from '../src/data/steels/index.js'
import { materials, damascusPatterns } from '../src/data/materials/index.js'
import * as culture from '../src/data/culture/index.js'
import { glossary } from '../src/data/culture/glossary.js'
import { references } from '../src/data/culture/references.js'
import { articles, articleById } from '../src/data/encyclopedia/index.js'
import { lessons } from '../src/data/academy/index.js'
import { bank, bankById, quizCategories, buildRound } from '../src/data/quizzes/index.js'
import { achievements, ranks } from '../src/data/achievements/index.js'
import * as geometry from '../src/data/geometry.js'

import { currentIndex, storyIndex } from './build-story-index.js'

const errors = []; const bad = (m) => errors.push(m)
const src = new URL('../src/', import.meta.url).pathname

// 1. Interface translations: same keys in both languages
const flat = (o, p = '') => Object.entries(o).flatMap(([k, v]) => typeof v === 'string' ? [p + k] : flat(v, p + k + '.'))
const [kb, ke] = [new Set(flat(bg)), new Set(flat(en))]
kb.forEach(k => ke.has(k) || bad(`en: missing key ${k}`)); ke.forEach(k => kb.has(k) || bad(`bg: missing key ${k}`))

// 2. Every static t('key') used in the code exists
const walk = (d) => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p] })
for (const f of walk(src).filter(f => /\.(vue|js)$/.test(f) && !f.includes('/data/') && !f.includes('/i18n/'))) {
  for (const m of readFileSync(f, 'utf8').matchAll(/\bt\('([a-zA-Z0-9]+\.[a-zA-Z0-9.]+)'(?! \+)/g)) if (!kb.has(m[1])) bad(`${f.slice(src.length)}: unknown key ${m[1]}`)
}

// 3. Bilingual content: no empty or untranslated half; no Latin letters hidden inside Cyrillic words
const visit = (v, path, seen = new Set()) => {
  if (!v || typeof v !== 'object' || seen.has(v)) return; seen.add(v)
  if ('bg' in v && 'en' in v && typeof v.bg === 'string') {
    if (!v.bg.trim() || !v.en.trim()) bad(`${path}: empty translation`)
    if (/[а-я]{3}/i.test(v.en) && !path.startsWith('refs')) bad(`${path}: Cyrillic in English text: ${v.en.slice(0, 50)}`)
    const mixed = v.bg.match(/[а-яА-Я][a-zA-Z]|[a-zA-Z][а-яА-Я]/); if (mixed) bad(`${path}: mixed alphabets near “${v.bg.slice(Math.max(0, mixed.index - 8), mixed.index + 8)}”`)
    if (/\u00ad/.test(v.bg + v.en)) bad(`${path}: soft hyphen`)
    return
  }
  for (const k in v) visit(v[k], `${path}.${k}`, seen)
}
Object.entries({ chapters, discoveryById, endings, epilogueNotes, knives, vocab, categories, steels, microstructures, elements, materials, damascusPatterns, culture: { ...culture }, glossary, articles, lessons, bank, achievements, ranks, geometry: { ...geometry } }).forEach(([k, v]) => visit(v, k))

// 4. Story graph: all links valid, every scene reachable, every path ends, flags exist
const allFlags = new Set(chapters.flatMap(c => Object.values(c.scenes).flatMap(s => (s.choices || []).map(x => x.flag))).filter(Boolean))
for (const c of chapters) {
  const reach = new Set(); const stack = [c.start]
  while (stack.length) { const id = stack.pop(); if (reach.has(id)) continue; reach.add(id); const s = c.scenes[id]; if (!s) { bad(`${c.id}: missing scene ${id}`); continue } const n = nextScenes(s); if (!n.length && s.type !== 'end') bad(`${c.id}/${id}: dead end`); stack.push(...n) }
  Object.keys(c.scenes).forEach(id => reach.has(id) || bad(`${c.id}/${id}: unreachable`))
  if (!knifeById[c.reward]) bad(`${c.id}: reward ${c.reward}`)
  for (const [id, s] of Object.entries(c.scenes)) {
    (s.find || []).forEach(d => discoveryById[d] || bad(`${c.id}/${id}: discovery ${d}`))
    ;(s.variants || []).forEach(v => allFlags.has(v.flag) || bad(`${c.id}/${id}: unused flag ${v.flag}`))
    ;(s.choices || []).forEach(x => { [x.need?.flag, ...(x.need?.any || [])].filter(Boolean).forEach(f => allFlags.has(f) || bad(`${c.id}/${id}: need ${f}`)); if (x.ending && !endings[x.ending]) bad(`${c.id}/${id}: ending ${x.ending}`); if (x.need && !x.hidden && !x.locked) bad(`${c.id}/${id}: locked choice without hint`) })
    if (s.type === 'check' && !s.options[s.a]) bad(`${c.id}/${id}: answer`)
  }
  if (!Object.values(c.scenes).some(s => s.choices?.some(x => !x.need))) bad(`${c.id}: no free choice`)
}
epilogueNotes.forEach(n => [n.flag, n.not, n.also].filter(Boolean).forEach(f => allFlags.has(f) || bad(`epilogue flag ${f}`)))

if (currentIndex() !== await storyIndex()) bad('src/data/chapters/meta.js is out of date: run npm run story:index')

// 5. Cross-references
const img = (k, where) => existsSync(`${src}assets/${k}.webp`) || bad(`${where}: image ${k}`)
chapters.forEach(c => { img(c.img, c.id); Object.entries(c.scenes).forEach(([id, s]) => s.img && img(s.img, c.id + '/' + id)) })
Object.values(discoveryById).forEach(d => img(d.img, 'discovery ' + d.id)); Object.entries(endings).forEach(([k, e]) => img(e.img, 'ending ' + k))
knives.forEach(k => { img(k.img, k.id); for (const f of ['profile', 'grind', 'handle', 'construction', 'steel', 'region', 'use', 'status']) vocab[f][k[f]] || bad(`${k.id}: ${f}=${k[f]}`); categories.some(c => c.id === k.cat) || bad(`${k.id}: category`) })
categories.forEach(c => knives.some(k => k.cat === c.id) || bad(`category ${c.id} is empty`))
;[...materials, ...microstructures, ...damascusPatterns, ...culture.exhibits, ...quizCategories, ...lessons].forEach(x => img(x.img, x.id))
articles.forEach(a => { img(a.img, a.id); a.rel.forEach(r => articleById[r] || bad(`${a.id}: rel ${r}`)); a.knives.forEach(k => knifeById[k] || bad(`${a.id}: knife ${k}`)); a.refs.forEach(r => references[r] || bad(`${a.id}: ref ${r}`)) })
lessons.forEach(x => { x.terms.forEach(g => glossary.some(y => y.id === g) || bad(`${x.id}: term ${g}`)); x.quiz.forEach(q => bankById[q] || bad(`${x.id}: quiz ${q}`)); x.articles.forEach(a => articleById[a] || bad(`${x.id}: article ${a}`)) })
geometry.anatomy.forEach(p => glossary.some(g => g.id === p.term) || bad(`anatomy term ${p.term}`))
culture.traditions.forEach(w => w.knives.forEach(k => knifeById[k] || bad(`${w.id}: ${k}`))); culture.makers.forEach(m => knifeById[m.knife] || bad(`${m.id}: ${m.knife}`))
if (new Set(glossary.map(g => g.id)).size !== glossary.length) bad('duplicate glossary ids')
steels.forEach(s => { const sum = Object.entries(s.comp); sum.forEach(([e]) => elements.some(x => x.id === e) || bad(`${s.id}: element ${e}`)); if (s.hrc[0] >= s.hrc[1]) bad(`${s.id}: hrc`) })
for (const c of ['mixed', ...quizCategories.map(q => q.id)]) for (const l of [1, 2, 3]) for (const q of buildRound(c, l)) { if (!q.options[q.a]) bad(`quiz ${q.id}`); const keys = q.options.map(o => o.bg || o); if (new Set(keys).size !== keys.length) bad(`quiz ${q.id}: duplicate options`) }

// 6. Simulated readers: every ending and the hidden revelation can be reached
const sim = { endings: {}, blind: 0 }
for (let n = 0; n < 2000; n++) {
  const virtues = { eye: 0, hand: 0, memory: 0 }; const flags = []
  for (const c of chapters) {
    let id = c.start
    while (c.scenes[id].type !== 'end') {
      const s = c.scenes[id]
      if (s.choices) { const open = s.choices.filter(x => meets(x.need, { virtues, flags })); const x = open[Math.floor(Math.random() * open.length)]; for (const k in x.v) virtues[k] += x.v[k]; if (x.flag) flags.push(x.flag); if (x.ending) sim.endings[x.ending] = (sim.endings[x.ending] || 0) + 1; id = x.to } else { if (s.type === 'challenge') virtues.hand++; if (s.type === 'check') virtues.memory++; id = s.next }
    }
  }
  if (flags.includes('sawBlindness')) sim.blind++
}
Object.keys(endings).forEach(e => sim.endings[e] || bad(`ending ${e} was never reached by simulated readers`)); if (!sim.blind) bad('hidden revelation unreachable')
console.log(`2000 simulated readers: endings ${JSON.stringify(sim.endings)}, hidden revelation ${Math.round(sim.blind / 20)} %`)

console.log(`${chapters.length} chapters, ${chapters.reduce((a, c) => a + Object.keys(c.scenes).length, 0)} scenes, ${articles.length} articles, ${knives.length} knives, ${steels.length} steels, ${lessons.length} lessons, ${glossary.length} terms, ${kb.size} interface strings per language`)
if (errors.length) { console.error(`\n${errors.length} problem(s):\n- ${errors.join('\n- ')}`); process.exit(1) }
console.log('All content checks passed.')
