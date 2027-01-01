import { t } from '../tr.js'

export const categories = [
  ['chef', t('Готварски', 'Chef knives')], ['santoku', t('Сантоку', 'Santoku')], ['gyuto', t('Гюто', 'Gyuto')], ['nakiri', t('Накири', 'Nakiri')],
  ['petty', t('Пети', 'Petty knives')], ['paring', t('За белене', 'Paring knives')], ['hunting', t('Ловни', 'Hunting knives')], ['bushcraft', t('Бушкрафт', 'Bushcraft knives')],
  ['outdoor', t('Туристически', 'Outdoor knives')], ['balkan', t('Традиционни балкански', 'Traditional Balkan')], ['scandinavian', t('Скандинавски', 'Scandinavian')],
  ['european', t('Исторически европейски', 'Historical European')], ['japanese', t('Японски традиционни', 'Japanese traditional')], ['ancient', t('Древни остриета', 'Ancient blades')], ['custom', t('Авторски', 'Custom handmade')]
].map(([id, name]) => ({ id, name }))

const v = (o) => Object.fromEntries(Object.entries(o).map(([k, [bg, en]]) => [k, t(bg, en)]))

export const vocab = {
  status: v({ historical: ['Исторически образец', 'Historical type'], living: ['Жива традиция', 'Living tradition'], modern: ['Съвременна интерпретация', 'Modern interpretation'] }),
  profile: v({ drop: ['Спусната гръбна линия (drop point)', 'Drop point'], straight: ['Прав гръб', 'Straight back'], clip: ['Скосен връх (clip point)', 'Clip point'], trailing: ['Издигнат връх (trailing point)', 'Trailing point'], sheepsfoot: ['Овнешко копито (sheepsfoot)', 'Sheepsfoot'], french: ['Готварски профил', 'Chef profile'], spear: ['Копиевиден', 'Spear point'], recurve: ['S-образен (рекурва)', 'Recurve'], wharncliffe: ['Уорнклиф / скосен гръб', 'Wharncliffe / broken back'], curved: ['Сърповиден', 'Inward curved'] }),
  grind: v({ flat: ['Плосък', 'Full flat'], hollow: ['Вдлъбнат', 'Hollow'], convex: ['Изпъкнал', 'Convex'], scandi: ['Скандинавски', 'Scandi'], saber: ['Саблен', 'Saber'], chisel: ['Едностранен', 'Chisel'], knapped: ['Отчупен (камък)', 'Knapped stone'] }),
  handle: v({ scales: ['Чирени (плочки) с нитове', 'Riveted scales'], eared: ['Ушата', 'Eared'], wa: ['Японска „уа“', 'Japanese “wa”'], barrel: ['Бъчвовидна', 'Barrel-shaped'], guard: ['С гард', 'With guard'], stick: ['Проста цилиндрична', 'Plain cylindrical'], wrap: ['Обвита', 'Wrapped'], none: ['Без дръжка', 'None'], folding: ['Сгъваема', 'Folding'] }),
  construction: v({ full: ['Цяла опашка', 'Full tang'], hidden: ['Скрита опашка', 'Hidden tang'], integral: ['Интегрална', 'Integral'], hafted: ['Захваната със смола и връв', 'Hafted with resin and cord'], folder: ['Сгъваем', 'Folder'], cast: ['Лята', 'Cast'], single: ['Един къс', 'One piece'] }),
  steel: v({ carbon: ['Въглеродна стомана', 'Carbon steel'], stainless: ['Неръждаема стомана', 'Stainless steel'], laminated: ['Ламинирана', 'Laminated'], damascus: ['Дамаск (заварен)', 'Pattern-welded'], iron: ['Желязо / ранна стомана', 'Iron / early steel'], bronze: ['Мед или бронз', 'Copper or bronze'], stone: ['Камък', 'Stone'] }),
  region: v({ balkans: ['Балкани', 'Balkans'], japan: ['Япония', 'Japan'], nordic: ['Скандинавия', 'Nordic countries'], west: ['Западна Европа', 'Western Europe'], mediterranean: ['Средиземноморие', 'Mediterranean'], africa: ['Египет', 'Egypt'], america: ['Северна Америка', 'North America'] }),
  use: v({ kitchen: ['Кухня', 'Kitchen'], field: ['Лов и природа', 'Hunting and outdoors'], herding: ['Овчарство и бит', 'Herding and daily life'], craft: ['Занаят и дърворезба', 'Craft and carving'], status: ['Престиж и ритуал', 'Prestige and ritual'], martial: ['Исторически военна', 'Historically martial'] })
}
