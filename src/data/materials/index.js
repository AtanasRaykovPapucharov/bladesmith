import { t } from '../tr.js'

/* scores 1…5: water resistance, stability, warmth in the hand, ease of work – editorial, for orientation */
const m = (id, img, group, name, density, [water, stable, warm, work], text, tip) => ({ id, img: `materials/${img}`, group, name, density, water, stable, warm, work, text, tip })

export const materialGroups = { wood: t('Дърво', 'Wood'), natural: t('Природни материали', 'Natural materials'), synthetic: t('Композити', 'Composites') }

export const materials = [
  m('walnut', 'walnut', 'wood', t('Орех', 'Walnut'), '0,55–0,70', [3, 4, 5, 5], t('Топло кафяво, умерена твърдост и спокойна текстура. Класика в Европа и България.', 'Warm brown, moderately hard, calm grain. A classic in Europe and Bulgaria.'), t('Поема добре ленено масло и восък.', 'Takes linseed oil and wax well.')),
  m('oak', 'oak', 'wood', t('Дъб', 'Oak'), '0,65–0,80', [3, 3, 4, 4], t('Едри пори и танини. Хубав, но реагира с желязото и го оцветява в черно при влага.', 'Open pores and tannins. Handsome, but it reacts with iron and stains black when wet.'), t('Изолирай метала от дървото с лепило или покритие.', 'Seal the metal from the wood with adhesive or finish.')),
  m('olive', 'olive', 'wood', t('Маслина', 'Olive'), '0,80–0,95', [4, 3, 5, 4], t('Плътна, с мазна повърхност и драматична шарка.', 'Dense, oily to the touch, with dramatic figure.'), t('Обезмасли преди лепене.', 'Degrease before gluing.')),
  m('birch', 'birch', 'wood', t('Карелска бреза', 'Curly birch'), '0,60–0,70', [2, 3, 5, 5], t('Светла, с вълниста шарка. Сърцето на скандинавските дръжки.', 'Pale with a wavy figure. The heart of Nordic handles.'), t('Ленено масло на много тънки слоеве.', 'Linseed oil in many thin coats.')),
  m('boxwood', 'boxwood', 'wood', t('Чемшир', 'Boxwood'), '0,90–1,00', [3, 4, 4, 3], t('Много фина и плътна структура, любима за малки дръжки и резба.', 'Very fine and dense, loved for small handles and carving.'), t('Суши бавно, иначе се напуква.', 'Dry it slowly or it will check.')),
  m('ebony', 'ebony', 'wood', t('Абанос', 'Ebony'), '1,00–1,20', [4, 3, 4, 2], t('Черен и тежък. Част от видовете са застрашени, затова произходът е важен.', 'Black and heavy. Some species are threatened, so provenance matters.'), t('Проверявай документи по CITES.', 'Check CITES paperwork.')),
  m('plum', 'plum', 'wood', t('Слива', 'Plum'), '0,70–0,80', [3, 2, 5, 4], t('Топли червено-виолетови тонове от българския двор.', 'Warm red-violet tones from Bulgarian backyards.'), t('Остави я да отлежи няколко години.', 'Let it season for several years.')),
  m('stabilized', 'stab', 'synthetic', t('Стабилизирано дърво', 'Stabilised wood'), '0,90–1,20', [5, 5, 4, 3], t('Дърво, напоено под вакуум със смола и втвърдено. Запазва шарката и губи капризите.', 'Wood impregnated with resin under vacuum and cured. Keeps the figure, loses the moods.'), t('Полира се до блясък без лак.', 'Polishes to a shine without varnish.')),
  m('micarta', 'micarta', 'synthetic', t('Микарта', 'Micarta'), '1,35–1,45', [5, 5, 4, 4], t('Платно или хартия, пресовани с фенолна смола. Става по-захватлива, когато е мокра.', 'Canvas or paper pressed with phenolic resin. Grips better when wet.'), t('Прахът е вреден: респиратор и аспирация.', 'The dust is harmful: respirator and extraction.')),
  m('g10', 'g10', 'synthetic', t('G10', 'G10'), '1,80–1,90', [5, 5, 2, 3], t('Стъклотекстолит с епоксидна смола. Почти неразрушим.', 'Glass-cloth laminate with epoxy. Nearly indestructible.'), t('Стъкленият прах изисква мокра обработка и FFP3/P100.', 'Glass dust calls for wet work and an FFP3/P100 respirator.')),
  m('carbon', 'carbon', 'synthetic', t('Въглеродни влакна', 'Carbon fibre'), '1,50–1,60', [5, 5, 2, 2], t('Лек и твърд, с техническа красота.', 'Light and stiff, with a technical beauty.'), t('Влакната дразнят кожата и са електропроводими.', 'Fibres irritate skin and conduct electricity.')),
  m('bone', 'bone', 'natural', t('Кост', 'Bone'), '1,70–2,00', [3, 3, 3, 3], t('Най-старият „пластмасов“ материал: плътен, полируем, с топъл цвят.', 'The oldest “plastic”: dense, polishable, warm in colour.'), t('Обезмаслява се внимателно; не се вари дълго.', 'Degrease gently; do not boil for long.')),
  m('antler', 'antler', 'natural', t('Еленов рог', 'Antler'), '1,60–1,90', [3, 3, 4, 3], t('Естествена грапавина и сигурен захват. Пада всяка година, без да се убива животното.', 'Natural texture and sure grip. Shed every year, without killing the animal.'), t('Порестата сърцевина се подсилва със смола.', 'Reinforce the porous core with resin.')),
  m('horn', 'horn', 'natural', t('Биволски рог', 'Buffalo horn'), '1,25–1,35', [3, 2, 4, 4], t('Кератин, който се оформя с топлина. Материалът на каракулака и на японските пръстени.', 'Keratin, shaped by heat. The material of the karakulak and of Japanese ferrules.'), t('Пази го от пряко слънце и сухота.', 'Keep it from direct sun and dry air.'))
]

export const damascusPatterns = [
  { id: 'random', img: 'materials/pattern-random', name: t('Свободна шарка', 'Random pattern'), text: t('Слоевете само се коват и шлайфат. Шарката идва от неравностите на ударите.', 'Layers are simply forged and ground. The pattern comes from uneven blows.') },
  { id: 'twist', img: 'materials/pattern-twist', name: t('Усукан', 'Twist'), text: t('Прътът се усуква горещ и се сплесква: появяват се звезди и дъги.', 'The bar is twisted hot and flattened: stars and arcs appear.') },
  { id: 'ladder', img: 'materials/pattern-ladder', name: t('Стълба', 'Ladder'), text: t('Напречни канали, изравнени с коване, дават редуващи се ивици.', 'Cross grooves forged flat produce alternating bands.') },
  { id: 'raindrop', img: 'materials/pattern-raindrop', name: t('Дъждовни капки', 'Raindrop'), text: t('Плитки ями, сплескани отново, разкриват концентрични кръгове.', 'Shallow pits flattened again reveal concentric rings.') }
]
