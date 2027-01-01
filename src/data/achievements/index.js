import { t } from '../tr.js'
import { lessons } from '../academy/index.js'

/** Guild ranks used by Bulgarian crafts. */
export const ranks = [
  { xp: 0, name: t('Гост на работилницата', 'Workshop guest') }, { xp: 150, name: t('Чирак', 'Apprentice') }, { xp: 500, name: t('Калфа', 'Journeyman') },
  { xp: 1100, name: t('Майстор', 'Master') }, { xp: 2200, name: t('Първомайстор', 'Guild master') }, { xp: 3800, name: t('Пазител на огъня', 'Keeper of the fire') }
]
const A = (id, icon, xp, name, text, test, goal) => ({ id, icon, xp, name, text, test, goal })
const lv = (c, n) => lessons.filter(l => l.level === n).every(l => l.id in c.academy.done)

/** `goal(ctx)` returns [current, target] for the progress bar. */
export const achievements = [
  A('first-key', 'book', 30, t('Ключът', 'The key'), t('Завърши първата глава.', 'Finish the first chapter.'), c => c.book.done.length >= 1, c => [c.book.done.length, 1]),
  A('four-drawers', 'book', 60, t('Четири чекмеджета', 'Four drawers'), t('Завърши четири глави.', 'Finish four chapters.'), c => c.book.done.length >= 4, c => [c.book.done.length, 4]),
  A('eight-drawers', 'book', 90, t('Осем чекмеджета', 'Eight drawers'), t('Завърши осем глави.', 'Finish eight chapters.'), c => c.book.done.length >= 8, c => [c.book.done.length, 8]),
  A('legacy', 'medal', 200, t('Наследството', 'The legacy'), t('Завърши цялата история.', 'Finish the whole story.'), c => c.book.done.length >= 12, c => [c.book.done.length, 12]),
  A('listener', 'eye', 80, t('Слушащият', 'The listener'), t('Разбери сам кой разказва приказките.', 'Work out for yourself who tells the tales.'), c => c.book.flags.includes('sawBlindness'), c => [c.book.flags.includes('sawBlindness') ? 1 : 0, 1]),
  A('honest', 'memory', 60, t('Честен купувач', 'An honest buyer'), t('Кажи истината, когато мълчанието е по-изгодно.', 'Tell the truth when silence pays better.'), c => c.book.flags.includes('toldTruth') || c.book.flags.includes('toldStefan'), c => [c.book.flags.some(f => ['toldTruth', 'toldStefan'].includes(f)) ? 1 : 0, 1]),
  A('two-endings', 'replay', 100, t('Друг път', 'Another way'), t('Открий два различни финала.', 'Discover two different endings.'), c => c.book.endingsSeen.length >= 2, c => [c.book.endingsSeen.length, 2]),
  A('finder', 'search', 60, t('Намиращият', 'The finder'), t('Събери дванайсет находки.', 'Collect twelve discoveries.'), c => c.book.found.length >= 12, c => [c.book.found.length, 12]),
  A('steady-hand', 'hand', 70, t('Сигурна ръка', 'A steady hand'), t('Достигни Ръка 12.', 'Reach Hand 12.'), c => c.book.virtues.hand >= 12, c => [c.book.virtues.hand, 12]),
  A('reader', 'article', 40, t('Читател', 'Reader'), t('Прочети десет статии.', 'Read ten articles.'), c => c.user.seen.articles.length >= 10, c => [c.user.seen.articles.length, 10]),
  A('scholar', 'article', 120, t('Книжник', 'Scholar'), t('Прочети четиридесет статии.', 'Read forty articles.'), c => c.user.seen.articles.length >= 40, c => [c.user.seen.articles.length, 40]),
  A('apprentice', 'school', 60, t('Чирашко свидетелство', 'Apprentice’s certificate'), t('Завърши ниво 1 в Академията.', 'Complete Level 1 of the Academy.'), c => lv(c, 1), c => [lessons.filter(l => l.level === 1 && l.id in c.academy.done).length, 5]),
  A('graduate', 'school', 200, t('Майсторско писмо', 'Master’s letter'), t('Завърши цялата Академия.', 'Complete the whole Academy.'), c => Object.keys(c.academy.done).length >= lessons.length, c => [Object.keys(c.academy.done).length, lessons.length]),
  A('first-quiz', 'quiz', 20, t('Първа проба', 'First test'), t('Завърши един тест.', 'Finish one quiz.'), c => c.quiz.played >= 1, c => [c.quiz.played, 1]),
  A('perfect', 'quiz', 80, t('Без мустак', 'No burr'), t('Отговори вярно на всички въпроси в един тест.', 'Answer every question in a quiz correctly.'), c => c.quiz.perfect >= 1, c => [c.quiz.perfect, 1]),
  A('streak', 'fire', 60, t('Нажежен', 'Red hot'), t('Десет верни отговора подред.', 'Ten correct answers in a row.'), c => c.quiz.bestStreak >= 10, c => [c.quiz.bestStreak, 10]),
  A('hundred', 'quiz', 100, t('Сто искри', 'A hundred sparks'), t('Сто верни отговора общо.', 'A hundred correct answers in total.'), c => c.quiz.correct >= 100, c => [c.quiz.correct, 100]),
  A('collector', 'collection', 40, t('Първи експонат', 'First exhibit'), t('Добави свой нож в колекцията.', 'Add a knife of your own to the collection.'), c => c.collection.own.length >= 1, c => [c.collection.own.length, 1]),
  A('curator', 'collection', 120, t('Уредник', 'Curator'), t('Опиши десет свои ножа.', 'Document ten knives of your own.'), c => c.collection.own.length >= 10, c => [c.collection.own.length, 10]),
  A('journal', 'journal', 30, t('Мастило и масло', 'Ink and oil'), t('Запиши три бележки в дневника.', 'Write three journal entries.'), c => c.journal.own.length >= 3, c => [c.journal.own.length, 3]),
  A('visitor', 'museum', 50, t('Тих посетител', 'A quiet visitor'), t('Разгледай всички експонати в Кабинета.', 'View every exhibit in the Cabinet.'), c => c.user.seen.exhibits.length >= 14, c => [c.user.seen.exhibits.length, 14]),
  A('connoisseur', 'search', 80, t('Познавач', 'Connoisseur'), t('Разгледай двайсет ножа в каталога.', 'Look at twenty knives in the catalogue.'), c => c.user.seen.knives.length >= 20, c => [c.user.seen.knives.length, 20])
]
