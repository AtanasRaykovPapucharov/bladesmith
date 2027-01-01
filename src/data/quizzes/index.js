import { t } from '../tr.js'
import { bank } from './bank.js'
import { knives, vocab, knifeById } from '../knives/index.js'
import { steels } from '../steels/index.js'
import { materials } from '../materials/index.js'
import { makers } from '../culture/index.js'

export { bank }
export const bankById = Object.fromEntries(bank.map(q => [q.id, q]))

export const quizCategories = [
  { id: 'type', name: t('Разпознай ножа', 'Identify the knife'), img: 'knives/gyuto' },
  { id: 'geometry', name: t('Геометрия на острието', 'Blade geometry'), img: 'knives/puukko' },
  { id: 'steel', name: t('Разпознай стоманата', 'Identify the steel'), img: 'materials/micro-martensite' },
  { id: 'tradition', name: t('Майстори и традиции', 'Makers and traditions'), img: 'images/ch8' },
  { id: 'period', name: t('Исторически периоди', 'Historical periods'), img: 'images/ch4' },
  { id: 'handle', name: t('Материали за дръжки', 'Handle materials'), img: 'materials/antler' },
  { id: 'metallurgy', name: t('Металургия', 'Metallurgy'), img: 'materials/micro-carbides' },
  { id: 'workshop', name: t('В работилницата', 'In the workshop'), img: 'materials/anvil' },
  { id: 'tf', name: t('Вярно или невярно', 'True or false'), img: 'materials/files' }
]

export const shuffle = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]] } return r }
const textKey = (o) => typeof o === 'string' ? o : o.bg

/** Builds a question with one right answer and distinct distractors. */
function make (id, cat, lvl, q, right, pool, why, media, n = 4) {
  const seen = new Set([textKey(right)])
  const wrong = []
  for (const o of shuffle(pool)) { const k = textKey(o); if (!seen.has(k)) { seen.add(k); wrong.push(o) } if (wrong.length === n - 1) break }
  const options = shuffle([right, ...wrong])
  return { id, cat, lvl, q, options, a: options.indexOf(right), why, media }
}

const grindNames = Object.fromEntries(Object.entries(vocab.grind).filter(([k]) => k !== 'knapped'))
const easy = ['chef', 'karakulak', 'santoku', 'puukko', 'yatagan', 'bowie', 'hunting', 'opinel', 'superblade', 'paring']
const hard = ['kiridashi', 'deba', 'yanagiba', 'sica', 'machaira', 'rhomphaia', 'leuku', 'integral']

/** Image and data questions are generated from the same records the catalogue uses. */
export function generate (cat) {
  switch (cat) {
    case 'type': return knives.filter(k => k.id !== 'customdrop').map(k => make('type-' + k.id, cat, easy.includes(k.id) ? 1 : hard.includes(k.id) ? 3 : 2, t('Кой нож е на изображението?', 'Which knife is shown?'), k.name, knives.map(x => x.name), k.design, { img: k.img }))
    case 'geometry': return Object.entries(grindNames).map(([id, name]) => make('grind-' + id, cat, ['scandi', 'flat'].includes(id) ? 1 : 2, t('Кой шлайф показва това сечение?', 'Which grind does this cross-section show?'), name, Object.values(grindNames), t('Гледай къде започва скосът и дали страната е права, вдлъбната или изпъкнала.', 'Look at where the bevel begins and whether the side is straight, hollow or bulging.'), { grind: id }))
    case 'steel': return steels.map(s => make('steel-' + s.id, cat, ['1095', 'd2', 'magnacut'].includes(s.id) ? 2 : 3, t('Коя стомана има този номинален състав?', 'Which steel has this nominal composition?'), s.name, steels.map(x => x.name), s.note, { comp: s.comp }))
    case 'tradition': return [
      ...makers.map(m => make('maker-' + m.id, cat, ['masamune', 'moran', 'metyo'].includes(m.id) ? 1 : 2, { bg: `С кое място се свързва ${m.name.bg}?`, en: `Which place is ${m.name.en} associated with?` }, m.place, makers.map(x => x.place), m.text, { img: knifeById[m.knife]?.img })),
      ...knives.filter(k => k.status === 'living').map(k => make('origin-' + k.id, cat, 1, { bg: `Откъде е традицията „${k.name.bg}“?`, en: `Where does the “${k.name.en}” tradition come from?` }, vocab.region[k.region], Object.values(vocab.region), k.sig, { img: k.img }))
    ]
    case 'period': return knives.filter(k => k.status === 'historical').map(k => make('period-' + k.id, cat, 2, { bg: `От кой период е „${k.name.bg}“?`, en: `Which period does the “${k.name.en}” belong to?` }, k.period, knives.filter(x => x.status === 'historical').map(x => x.period), k.sig, { img: k.img }))
    case 'handle': return materials.map(m => make('handle-' + m.id, cat, ['walnut', 'carbon', 'antler', 'bone', 'stabilized'].includes(m.id) ? 1 : 2, t('Кой материал е на изображението?', 'Which material is shown?'), m.name, materials.map(x => x.name), m.text, { img: m.img }))
    default: return []
  }
}

/** level 1–3: a round mostly contains questions up to that level, hardest last. */
export function buildRound (cat, level, size = 10) {
  const cats = cat === 'mixed' ? quizCategories.map(c => c.id) : [cat]
  const pool = cats.flatMap(c => [...bank.filter(q => q.cat === c), ...generate(c)])
  const fit = shuffle(pool.filter(q => q.lvl <= level))
  const main = fit.filter(q => q.lvl === level)
  const rest = fit.filter(q => q.lvl !== level)
  const picked = [...main.slice(0, Math.ceil(size * 0.7)), ...rest, ...main.slice(Math.ceil(size * 0.7))].slice(0, size)
  if (picked.length < size) picked.push(...shuffle(pool.filter(q => !picked.includes(q))).slice(0, size - picked.length))
  return picked.sort((a, b) => a.lvl - b.lvl).map(q => (q.media || q.cat === 'tf') ? q : reorder(q))
}
export function reorder (q) { const right = q.options[q.a]; const options = shuffle(q.options); return { ...q, options, a: options.indexOf(right) } }
