import { t } from './tr.js'

export const grindInfo = {
  flat: { name: t('Пълен плосък', 'Full flat grind'), good: t('Лек ход през материала, предвидим, лесен за изтъняване', 'Moves easily through material, predictable, easy to thin'), weak: t('По-малко материал зад ръба', 'Less material behind the edge'), text: t('Страните са прави от гърба до ръба. Понякога „плосък“ се използва и за скос, който започва по-ниско; тогава говорим за висок плосък или саблен шлайф.', 'The sides are straight from spine to edge. “Flat” is sometimes also used for a bevel that starts lower; that is then a high flat or saber grind.') },
  hollow: { name: t('Вдлъбнат', 'Hollow grind'), good: t('Много тънък и остър ръб, остава тънък при точене', 'A very thin, keen edge that stays thin as it is sharpened'), weak: t('По-уязвим при страничен натиск', 'More vulnerable to sideways load'), text: t('Скосът се шлайфа на контактно колело и е вдлъбнат. Класика при бръсначите и ловните ножове.', 'The bevel is ground on a contact wheel and is concave. Classic on razors and hunting knives.') },
  convex: { name: t('Изпъкнал', 'Convex grind'), good: t('Здрав ръб, добре отделя материала', 'A strong edge that parts material well'), weak: t('По-труден за точене на плосък камък', 'Harder to sharpen on a flat stone'), text: t('Страните са леко изпъкнали. Естествен резултат от свободна лента и от много традиционни методи.', 'The sides bulge slightly. The natural result of a slack belt and of many traditional methods.') },
  scandi: { name: t('Скандинавски', 'Scandi grind'), good: t('Отличен контрол при дърворезба, сам води камъка', 'Excellent control in carving; guides the stone by itself'), weak: t('Дебел за кухненско рязане', 'Thick for kitchen cutting'), text: t('Един нисък широк скос без вторичен ръб. Над него острието е с пълна дебелина.', 'A single low, wide bevel with no secondary edge. Above it the blade keeps its full thickness.') },
  saber: { name: t('Саблен', 'Saber grind'), good: t('Здравина и твърд връх', 'Strength and a solid tip'), weak: t('Повече съпротивление при дълбок срез', 'More resistance in deep cuts'), text: t('Плоският скос започва около средата на острието и оставя гръб с пълна дебелина.', 'The flat bevel starts around mid-blade and leaves a full-thickness spine.') },
  chisel: { name: t('Едностранен', 'Chisel grind'), good: t('Изключително остър, чист срез от едната страна', 'Extremely keen, with a clean face on one side'), weak: t('Увлича се встрани, различен е за лява и дясна ръка', 'Steers to one side; differs for left and right hands'), text: t('Скосът е само от едната страна. При японските ножове обратната страна е и леко вдлъбната.', 'Only one side is bevelled. On Japanese knives the other side is also slightly hollow.') }
}

export const profileInfo = {
  drop: t('Гръбната линия слиза плавно. Здрав, управляем връх и най-универсалният силует.', 'The spine descends gently. A strong, controllable tip and the most versatile silhouette.'),
  straight: t('Прав гръб и извит ръб. Прост, стар и ефективен.', 'Straight spine and curved edge. Simple, old and effective.'),
  clip: t('Част от гърба е „изрязана“, за да изтънее върхът.', 'Part of the spine is “clipped” to thin the tip.'),
  trailing: t('Върхът е над линията на гърба, а ръбът е дълъг и извит.', 'The tip rises above the spine line and the edge is long and curved.'),
  sheepsfoot: t('Прав ръб и спуснат връх: контрол без пробождане.', 'Straight edge and lowered tip: control without piercing.'),
  french: t('Дълбоко острие с корем за люлеещо рязане и място за кокалчетата.', 'A deep blade with belly for rocking cuts and knuckle clearance.'),
  spear: t('Симетричен силует с връх по оста.', 'A symmetrical silhouette with the tip on the axis.'),
  recurve: t('S-линия: вдлъбната до дръжката, изпъкнала напред. Характерна за балканските ножове.', 'An S-line: concave by the handle, convex ahead. Typical of Balkan knives.'),
  wharncliffe: t('Гърбът пада към правия ръб. Сродна линия има саксът със „счупен“ гръб.', 'The spine drops to a straight edge. The broken-back seax has a related line.'),
  curved: t('Острието се извива навътре и дърпа материала към себе си.', 'The blade curves inwards and draws material towards itself.')
}
export const tipNames = { centred: t('Централен', 'Centred'), high: t('Висок', 'High'), raised: t('Издигнат над гърба', 'Raised above the spine'), low: t('Спуснат', 'Lowered') }

export const tangs = [
  { id: 'full', name: t('Цяла опашка', 'Full tang'), d: 'M190 24 L190 72 C160 78 138 66 104 66 C74 66 54 80 26 80 C10 80 4 62 8 42 C12 26 30 22 60 24 C110 28 150 22 190 24 Z', pins: [[150, 46], [100, 46], [46, 52]], text: t('Стоманата следва целия контур. Най-здрава и най-лесна за проверка с око.', 'Steel follows the whole outline. Strongest, and easiest to inspect by eye.') },
  { id: 'hidden', name: t('Скрита опашка', 'Hidden tang'), d: 'M190 36 L190 60 L70 54 C62 53 62 43 70 42 Z', pins: [], text: t('Тясна опашка, залепена вътре. По-лека, топла за ръката и красива за цели парчета дърво или рог.', 'A narrow tang glued inside. Lighter, warm to the hand and beautiful for whole pieces of wood or antler.') },
  { id: 'through', name: t('Проходна опашка', 'Through tang'), d: 'M190 38 L190 58 L4 52 L4 44 Z', pins: [], text: t('Минава през цялата дръжка и се занитва или затяга в края с помел.', 'Runs through the whole handle and is peened or tightened at the end with a pommel.') },
  { id: 'rat', name: t('„Миша опашка“', 'Rat-tail tang'), d: 'M190 42 L190 54 L40 50 L40 46 Z', pins: [], text: t('Много тънка, често заварена. Издържа леки задачи, но е слабото място на евтините ножове.', 'Very thin, often welded on. Fine for light work, but the weak point of cheap knives.') }
]
export const spineDesigns = [
  { id: 'plain', name: t('Чист', 'Plain'), d: 'M0 20 L260 20', text: t('Тих и лесен за поддръжка.', 'Quiet and easy to maintain.') },
  { id: 'crowned', name: t('Заоблен', 'Crowned'), d: 'M0 24 Q130 14 260 24', text: t('Удобен за показалеца при кухненски захват.', 'Comfortable for the finger in a pinch grip.') },
  { id: 'swedge', name: t('Фалшив ръб', 'Swedge'), d: 'M0 20 L150 20 L260 30', text: t('Изтънява предната част, без да я заточва.', 'Thins the front without sharpening it.') },
  { id: 'jimping', name: t('Насечки', 'Jimping'), d: 'M0 20 ' + Array.from({ length: 11 }, (_, i) => `L${i * 8 + 4} 25 L${i * 8 + 8} 20`).join(' ') + ' L260 20', text: t('Къси нарези за палеца.', 'Short notches for the thumb.') },
  { id: 'filework', name: t('Орнамент с пила', 'Filework'), d: 'M0 20 ' + Array.from({ length: 13 }, (_, i) => `q5 9 10 0 q5 -5 10 0`).join(' '), text: t('Декоративен ритъм, изрязан на ръка.', 'A decorative rhythm cut by hand.') }
]

/** Hotspots on the 520 × 130 anatomy drawing (handle 20–210, blade 210–500). */
export const anatomy = [
  { id: 'edge', x: 340, y: 92, lx: 340, ly: 122, term: 'edge' },
  { id: 'spine', x: 330, y: 38, lx: 330, ly: 10, term: 'spine' },
  { id: 'tip', x: 486, y: 74, lx: 500, ly: 46, term: 'tip' },
  { id: 'belly', x: 430, y: 89, lx: 440, ly: 120, term: 'belly' },
  { id: 'heel', x: 246, y: 92, lx: 262, ly: 122, term: 'heel' },
  { id: 'bevel', x: 380, y: 78, lx: 395, ly: 10, term: 'bevel' },
  { id: 'grind-line', x: 300, y: 62, lx: 272, ly: 10, term: 'grind-line' },
  { id: 'ricasso', x: 228, y: 58, lx: 226, ly: 10, term: 'ricasso' },
  { id: 'choil', x: 234, y: 90, lx: 214, ly: 122, term: 'choil' },
  { id: 'bolster', x: 204, y: 60, lx: 184, ly: 10, term: 'bolster' },
  { id: 'scales', x: 120, y: 58, lx: 120, ly: 10, term: 'scales' },
  { id: 'pin', x: 84, y: 60, lx: 70, ly: 10, term: 'pin' },
  { id: 'tang', x: 110, y: 82, lx: 120, ly: 122, term: 'tang' }
]
