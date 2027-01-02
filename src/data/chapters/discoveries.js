import { t } from '../tr.js'

/** kind: tool | material | technique | artefact */
export const discoveries = [
  { id: 'notebook', kind: 'artefact', img: 'images/workshop', name: t('Тефтерът на Каменарови', 'The Kamenarov notebook'), text: t('Дванайсет приказки за ковачи, подписани с три искри. Измислен предмет.', 'Twelve tales of smiths, signed with three sparks. A fictional object.') },
  { id: 'flint', kind: 'material', img: 'knives/superblade', name: t('Кремък', 'Flint'), text: t('Скрита кристална структура и раковиден лом: най-острият природен ръб на праисторията.', 'Cryptocrystalline structure and conchoidal fracture: prehistory’s sharpest natural edge.') },
  { id: 'tin', kind: 'material', img: 'images/ch2', name: t('Калай', 'Tin'), text: t('Рядкото вещество, което превръща медта в бронз и създава далечна търговия.', 'The scarce ingredient that turns copper into bronze and creates long-distance trade.') },
  { id: 'copper', kind: 'material', img: 'knives/egypt', name: t('Уякчена мед', 'Work-hardened copper'), text: t('Студеното коване на ръба го прави по-твърд, отгряването го омекотява отново.', 'Cold hammering hardens the edge; annealing softens it again.') },
  { id: 'meteorite', kind: 'material', img: 'images/ch3', name: t('Метеоритно желязо', 'Meteoritic iron'), text: t('Желязо с никел, ползвано хилядолетия преди да се усвои топенето на руда.', 'Nickel-bearing iron, used millennia before smelting was mastered.') },
  { id: 'quench', kind: 'technique', img: 'images/ch7', name: t('Закаляване', 'Quenching'), text: t('Бързото охлаждане превръща аустенита в твърд мартензит.', 'Rapid cooling turns austenite into hard martensite.') },
  { id: 'curve', kind: 'technique', img: 'knives/sica', name: t('Извито острие', 'The curved blade'), text: t('Вдлъбнатата дъга дърпа материала към ръба, изпъкналата го отвежда.', 'A concave curve draws material into the edge; a convex one leads it away.') },
  { id: 'chest', kind: 'artefact', img: 'images/ch6', name: t('Сандъкът от Местермюр', 'The Mästermyr chest'), text: t('Най-богатият набор инструменти от епохата на викингите, Готланд, около 1000 г.', 'The richest Viking-Age tool set known, Gotland, c. 1000 CE.') },
  { id: 'hammer', kind: 'tool', img: 'materials/hammers', name: t('Ковашки чук', 'Forging hammer'), text: t('Формата на петата решава накъде ще потече металът.', 'The shape of the peen decides which way the metal flows.') },
  { id: 'forging', kind: 'technique', img: 'materials/anvil', name: t('Коване', 'Forging'), text: t('Пластична деформация на нагрят метал, при която се оформя, а не се отнема материал.', 'Plastic deformation of hot metal: material is moved, not removed.') },
  { id: 'ledger', kind: 'artefact', img: 'images/workshop', name: t('Еснафски тефтер', 'The guild ledger'), text: t('Такси, клейма, спорове: най-честният портрет на един занаят. Този е измислен.', 'Dues, marks, disputes: the most honest portrait of a craft. This one is fictional.') },
  { id: 'waterstone', kind: 'tool', img: 'materials/stones', name: t('Воден камък', 'Waterstone'), text: t('Меката връзка отделя нови зърна и реже бързо, но се износва и трябва да се изравнява.', 'The soft bond sheds fresh grit and cuts fast, but it wears and must be flattened.') },
  { id: 'tamahagane', kind: 'material', img: 'images/ch8', name: t('Тамахагане', 'Tamahagane'), text: t('Стомана от железен пясък и дървени въглища, получена в глинена пещ татара.', 'Steel from iron sand and charcoal, made in a clay tatara furnace.') },
  { id: 'ears', kind: 'artefact', img: 'knives/karakulak', name: t('Ушата дръжка', 'The eared handle'), text: t('Разперени чирени от рог, които спират ръката да се плъзне.', 'Spread horn scales that stop the hand from slipping.') },
  { id: 'letter', kind: 'artefact', img: 'images/ch10', name: t('Писмото на Неда', 'Neda’s letter'), text: t('Истината за 1911, скрита под чирен с месингов нит. Измислен предмет.', 'The truth about 1911, hidden under a scale with a brass rivet. A fictional object.') },
  { id: 'gabrovoknives', kind: 'artefact', img: 'knives/gabrovo', name: t('Габровските ножове', 'The knives of Gabrovo'), text: t('Над 150 вида, с имена по материал, пазар и предназначение.', 'Over 150 kinds, named after material, market and purpose.') },
  { id: 'bellows', kind: 'tool', img: 'materials/forge', name: t('Ковашки мях', 'Forge bellows'), text: t('В „Етър“ е запазен мях от цяла биволска кожа.', 'A bellows made from a whole buffalo hide survives at Etar.') },
  { id: 'crucible', kind: 'technique', img: 'images/ch11', name: t('Тигелна стомана', 'Crucible steel'), text: t('Напълно разтопена и затова по-еднородна стомана. Шефилд, 40-те години на XVIII век.', 'Fully melted and therefore more uniform steel. Sheffield, 1740s.') },
  { id: 'stainless', kind: 'material', img: 'knives/petty', name: t('Неръждаема стомана', 'Stainless steel'), text: t('Достатъчно разтворен хром образува пасивен слой, който се възстановява сам.', 'Enough dissolved chromium forms a passive layer that heals itself.') },
  { id: 'twelfth', kind: 'artefact', img: 'knives/customdrop', name: t('Дванайсетият нож', 'The twelfth knife'), text: t('Твоят. Още топъл от маслото.', 'Yours. Still warm from the oil.') }
]

export const discoveryById = Object.fromEntries(discoveries.map(d => [d.id, d]))
