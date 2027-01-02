import { t } from '../tr.js'

/**
 * comp   – nominal composition in wt. % (typical mid-points of datasheet ranges).
 * hrc    – working hardness range commonly used for knives.
 * rating – 0…10 relative ratings by metallurgist Larrin Thomas (Knife Steel Nerds), as reproduced by
 *          Knife Informer. null = not published there. They describe steel, not finished knives.
 * sharpen – editorial 1…5 estimate derived from carbide type and volume (5 = easiest).
 */
const s = (id, name, cls, origin, comp, hrc, edge, tough, rust, sharpen, note, best, src) => ({ id, name, cls, origin, comp, hrc, rating: { edge, tough, rust }, sharpen, note, best, src })

export const steelClasses = {
  carbon: t('Въглеродна', 'Carbon'), tool: t('Инструментална', 'Tool steel'), stainless: t('Неръждаема', 'Stainless'), powder: t('Прахова неръждаема', 'Powder stainless')
}

export const steels = [
  s('1095', '1095', 'carbon', t('САЩ (AISI)', 'USA (AISI)'), { C: 0.95, Mn: 0.4 }, [56, 62], 1.5, 4.5, 0, 5,
    t('Почти само желязо и въглерод. Иска бързо охлаждане и дава красива линия хамон.', 'Almost pure iron and carbon. Demands a fast quench and can show a beautiful hamon.'), t('Традиционни ножове, обучение', 'Traditional knives, learning'), 'aisi'),
  s('52100', '52100', 'carbon', t('САЩ, лагерна стомана', 'USA, bearing steel'), { C: 1.0, Cr: 1.45, Mn: 0.35, Si: 0.25 }, [58, 63], 2, 8.5, 0.5, 4,
    t('Лагерна стомана с изключително дребни карбиди. Един от най-добрите избори сред нисколегираните.', 'A bearing steel with very fine carbides, among the best low-alloy choices.'), t('Кухненски и ловни ножове', 'Kitchen and hunting knives'), 'aisi'),
  s('o1', 'O1', 'tool', t('САЩ, маслено закаляване', 'USA, oil-hardening'), { C: 0.95, Mn: 1.2, Cr: 0.5, W: 0.5, V: 0.2 }, [57, 62], 2, 4.5, 0.5, 4,
    t('Прощава грешки при закаляване и затова е любима на домашните работилници.', 'Forgiving to harden, and so a favourite of home workshops.'), t('Бушкрафт, инструменти', 'Bushcraft, tools'), 'aisi'),
  s('d2', 'D2', 'tool', t('САЩ, матрична стомана', 'USA, die steel'), { C: 1.55, Cr: 11.8, Mo: 0.8, V: 0.8 }, [58, 62], 5, 3.5, 4.5, 2,
    t('Много хром, но голяма част от него е вързана в едри карбиди, затова не е истински неръждаема.', 'Plenty of chromium, but much of it is tied up in large carbides, so it is not truly stainless.'), t('Туристически и работни ножове', 'Outdoor and work knives'), 'aisi'),
  s('aebl', 'AEB-L', 'stainless', t('Швеция, за бръсначи', 'Sweden, razor steel'), { C: 0.67, Cr: 13, Mn: 0.6, Si: 0.4 }, [58, 63], 3, 9, 7, 5,
    t('Създадена за бръснарски ножчета: малки карбиди, тънък и здрав ръб.', 'Made for razor blades: small carbides and a thin, stable edge.'), t('Кухненски ножове', 'Kitchen knives'), 'uddeholm'),
  s('14c28n', '14C28N', 'stainless', t('Швеция, Alleima', 'Sweden, Alleima'), { C: 0.62, Cr: 14, N: 0.11, Mn: 0.6, Si: 0.2 }, [55, 62], 3, 9, 8.5, 5,
    t('Азотът замества част от въглерода и подобрява защитата от ръжда, без да губи твърдост.', 'Nitrogen replaces some carbon and improves rust resistance without losing hardness.'), t('Кухня, джобни ножове', 'Kitchen, pocket knives'), 'alleima'),
  s('12c27', '12C27', 'stainless', t('Швеция, Alleima', 'Sweden, Alleima'), { C: 0.6, Cr: 13.5, Mn: 0.4, Si: 0.4 }, [54, 61], null, null, null, 5,
    t('Чиста, добре позната стомана с фина структура. Няма публикувана оценка в използвания източник.', 'A clean, well-known steel with fine structure. The source used here publishes no rating for it.'), t('Скандинавски и ловни ножове', 'Scandinavian and hunting knives'), 'alleima'),
  s('440c', '440C', 'stainless', t('САЩ (AISI)', 'USA (AISI)'), { C: 1.05, Cr: 17, Mo: 0.5, Mn: 0.5, Si: 0.5 }, [57, 60], 4.5, 3.5, 7.5, 3,
    t('Класиката на ранното авторско ножарство. Едри хромови карбиди.', 'The classic of early custom knives. Coarse chromium carbides.'), t('Ловни ножове', 'Hunting knives'), 'aisi'),
  s('vg10', 'VG-10', 'stainless', t('Япония, Takefu', 'Japan, Takefu'), { C: 1.0, Cr: 15, Mo: 1.0, V: 0.2, Co: 1.5 }, [59, 61], 4.5, 4, 7.5, 3,
    t('Най-разпространената сърцевина на японските ламинирани ножове.', 'The most common core of laminated Japanese knives.'), t('Японски кухненски ножове', 'Japanese kitchen knives'), 'takefu'),
  s('aus8', 'AUS-8', 'stainless', t('Япония, Aichi', 'Japan, Aichi'), { C: 0.73, Cr: 13.8, Mo: 0.2, V: 0.18 }, [57, 59], 3, 6, 7, 4,
    t('Балансирана и достъпна, лесна за точене.', 'Balanced, affordable and easy to sharpen.'), t('Серийни ножове', 'Production knives'), 'aichi'),
  s('80crv2', '80CrV2', 'carbon', t('Германия (1.2235)', 'Germany (1.2235)'), { C: 0.8, Cr: 0.5, V: 0.2, Mn: 0.4, Si: 0.3 }, [56, 61], 1.5, 8, 0, 5,
    t('Жилава и предвидима. Добра първа стомана за ковачи.', 'Tough and predictable. A good first steel for bladesmiths.'), t('Бушкрафт, големи ножове', 'Bushcraft, large knives'), 'din'),
  s('s30v', 'CPM S30V', 'powder', t('САЩ, Crucible; от 2025 г. Erasteel', 'USA, Crucible; Erasteel since 2025'), { C: 1.45, Cr: 14, V: 4, Mo: 2 }, [58, 61], 6, 4, 7.5, 2,
    t('Една от първите прахови стомани, създадени специално за ножове.', 'One of the first powder steels designed specifically for knives.'), t('Ловни и джобни ножове', 'Hunting and pocket knives'), 'crucible'),
  s('magnacut', 'CPM MagnaCut', 'powder', t('Дизайн Ларин Томас; САЩ, Crucible, от 2025 г. Erasteel', 'Designed by Larrin Thomas; USA, Crucible, Erasteel since 2025'), { C: 1.15, Cr: 10.7, V: 4, Mo: 2, Nb: 2, N: 0.2 }, [60, 64], 5, 7, 9.5, 3,
    t('Без хромови карбиди след термообработка: затова 10,7 % хром пазят по-добре от 18 % другаде.', 'No chromium carbides after heat treatment, which is why its 10.7 % chromium protects better than 18 % elsewhere.'), t('Универсални авторски ножове', 'All-round custom knives'), 'nsm'),
  s('elmax', 'Elmax', 'powder', t('Швеция / Австрия, Uddeholm', 'Sweden / Austria, Uddeholm'), { C: 1.7, Cr: 18, V: 3, Mo: 1, Mn: 0.3, Si: 0.8 }, [58, 62], 5.5, 4, 8, 2,
    t('Прахова стомана за форми, приета бързо от ножарите.', 'A powder mould steel quickly adopted by knife makers.'), t('Ловни и туристически ножове', 'Hunting and outdoor knives'), 'uddeholm')
]

export const elements = [
  { id: 'C', name: t('Въглерод', 'Carbon'), text: t('Дава твърдост и образува карбиди. Над определена граница повече въглерод значи повече карбиди и по-малка жилавост.', 'Provides hardness and forms carbides. Beyond a point, more carbon means more carbides and less toughness.') },
  { id: 'Cr', name: t('Хром', 'Chromium'), text: t('Разтворен в матрицата, пази от ръжда. Вързан в карбиди, пази от износване. Не може да върши и двете наведнъж.', 'Dissolved in the matrix it resists rust; bound in carbides it resists wear. It cannot do both at once.') },
  { id: 'V', name: t('Ванадий', 'Vanadium'), text: t('Образува много твърди, дребни карбиди: силна износоустойчивост, по-трудно точене.', 'Forms very hard, small carbides: high wear resistance, harder sharpening.') },
  { id: 'Mo', name: t('Молибден', 'Molybdenum'), text: t('Подобрява прокаляемостта и устойчивостта на питинг.', 'Improves hardenability and pitting resistance.') },
  { id: 'Mn', name: t('Манган', 'Manganese'), text: t('Позволява по-бавно охлаждане при закаляване и свързва сярата.', 'Allows slower quenching and ties up sulphur.') },
  { id: 'W', name: t('Волфрам', 'Tungsten'), text: t('Твърди карбиди и топлоустойчивост.', 'Hard carbides and heat resistance.') },
  { id: 'N', name: t('Азот', 'Nitrogen'), text: t('Дава твърдост като въглерода, но помага и срещу корозия.', 'Hardens like carbon, but also helps against corrosion.') },
  { id: 'Nb', name: t('Ниобий', 'Niobium'), text: t('Дребни, изключително стабилни карбиди, които спират растежа на зърното.', 'Small, extremely stable carbides that halt grain growth.') },
  { id: 'Co', name: t('Кобалт', 'Cobalt'), text: t('Не образува карбиди; леко повишава постижимата твърдост.', 'Forms no carbides; slightly raises attainable hardness.') },
  { id: 'Si', name: t('Силиций', 'Silicon'), text: t('Отнема кислорода от стоманата и укрепва матрицата.', 'Deoxidises the steel and strengthens the matrix.') }
]

/** Rockwell C reference points for the interactive scale. */
export const hrcScale = [
  { at: 20, text: t('Долна граница на скалата HRC', 'Lower end of the HRC scale') },
  { at: 45, text: t('Пружини', 'Springs') },
  { at: 52, text: t('Мачете, брадви, отвертки', 'Machetes, axes, screwdrivers') },
  { at: 56, text: t('Европейски кухненски ножове', 'European kitchen knives') },
  { at: 60, text: t('Повечето авторски ножове', 'Most custom knives') },
  { at: 63, text: t('Японски ножове от Shirogami, фини ръбове', 'Shirogami Japanese knives, fine edges') },
  { at: 66, text: t('Пили, бързорежещи стомани', 'Files, high-speed steels') }
]

export const microstructures = [
  { id: 'ferrite', img: 'materials/micro-ferrite', name: t('Ферит', 'Ferrite'), text: t('Почти чисто желязо: меко и пластично. Преобладава в ковкото желязо.', 'Nearly pure iron: soft and ductile. Dominant in wrought iron.') },
  { id: 'pearlite', img: 'materials/micro-pearlite', name: t('Перлит', 'Pearlite'), text: t('Редуващи се пластинки ферит и циментит, получени при бавно охлаждане.', 'Alternating plates of ferrite and cementite formed on slow cooling.') },
  { id: 'martensite', img: 'materials/micro-martensite', name: t('Мартензит', 'Martensite'), text: t('Иглеста, силно напрегната структура след закаляване. Твърда и крехка, докато не се отвърне.', 'A needle-like, highly strained structure after quenching. Hard and brittle until tempered.') },
  { id: 'carbides', img: 'materials/micro-carbides', name: t('Карбиди в матрица', 'Carbides in a matrix'), text: t('Твърди частици, които пазят ръба от износване. Едрите от тях намаляват жилавостта.', 'Hard particles that protect the edge from wear. Large ones reduce toughness.') }
]
