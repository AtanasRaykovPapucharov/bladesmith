// Complete story for the scripts in /scripts. The app itself uses meta.js and load.js, so text is fetched per chapter.
import ch01 from './ch01.js'
import ch02 from './ch02.js'
import ch03 from './ch03.js'
import ch04 from './ch04.js'
import ch05 from './ch05.js'
import ch06 from './ch06.js'
import ch07 from './ch07.js'
import ch08 from './ch08.js'
import ch09 from './ch09.js'
import ch10 from './ch10.js'
import ch11 from './ch11.js'
import ch12 from './ch12.js'

export { endings, epilogueNotes } from './endings.js'
export { discoveries, discoveryById } from './discoveries.js'

export const nextScenes = (s) => [...(s.choices || []).map(c => c.to), s.next].filter(Boolean)

/** Longest path through a chapter: the honest denominator for a progress bar. */
function longest (scenes, id) {
  return 1 + Math.max(0, ...nextScenes(scenes[id]).map(n => longest(scenes, n)))
}

export const chapters = [ch01, ch02, ch03, ch04, ch05, ch06, ch07, ch08, ch09, ch10, ch11, ch12]
  .map(c => ({ ...c, length: longest(c.scenes, c.start) }))
export const chapterById = Object.fromEntries(chapters.map(c => [c.id, c]))

export { meets } from './rules.js'
