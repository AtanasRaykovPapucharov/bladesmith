import { defineStore } from 'pinia'
import { chapters, chapterById, discoveryById, endings } from '@/data/chapters'

/**
 * Story state. Virtues and flags are *derived* from the recorded choices, so replaying
 * a chapter and choosing differently never counts a decision twice.
 */
export const useBookStore = defineStore('book', {
  state: () => ({
    scene: {},        // chapterId -> current scene id
    visited: {},      // chapterId -> [scene ids]
    choices: {},      // 'ch01/scene' -> choice index
    results: {},      // 'ch01/scene' -> { ok, first }
    done: [],         // completed chapter ids
    found: [],        // discovery ids, in order of discovery
    ending: null,
    endingsSeen: [],
    last: null
  }),
  getters: {
    virtues (s) {
      const v = { eye: 0, hand: 0, memory: 0 }
      for (const [key, i] of Object.entries(s.choices)) {
        const [c, sc] = key.split('/')
        const fx = chapterById[c]?.scenes[sc]?.choices?.[i]?.v
        if (fx) for (const k in fx) v[k] += fx[k]
      }
      for (const [key, r] of Object.entries(s.results)) {
        const [c, sc] = key.split('/')
        const scene = chapterById[c]?.scenes[sc]
        if (scene && r.ok) v[scene.type === 'check' ? 'memory' : 'hand'] += 1
      }
      return v
    },
    flags (s) {
      return Object.entries(s.choices).map(([key, i]) => {
        const [c, sc] = key.split('/')
        return chapterById[c]?.scenes[sc]?.choices?.[i]?.flag
      }).filter(Boolean)
    },
    isUnlocked: (s) => (id) => { const i = chapters.findIndex(c => c.id === id); return i === 0 || s.done.includes(chapters[i - 1]?.id) },
    isDone: (s) => (id) => s.done.includes(id),
    currentChapter (s) { return chapters.find(c => !s.done.includes(c.id)) || chapters[chapters.length - 1] },
    percent: (s) => {
      // Scenes on branches not taken do not count against the reader.
      let p = 0
      for (const c of chapters) p += s.done.includes(c.id) ? 1 : Math.min(0.9, (s.visited[c.id]?.length || 0) / c.length)
      return Math.round(p / chapters.length * 100)
    },
    chapterPercent: (s) => (id) => s.done.includes(id) ? 100 : Math.round(Math.min(0.9, (s.visited[id]?.length || 0) / chapterById[id].length) * 100),
    foundItems: (s) => s.found.map(id => discoveryById[id]).filter(Boolean),
    endingData: (s) => endings[s.ending] || null,
    started: (s) => Object.keys(s.visited).length > 0
  },
  actions: {
    enter (chapterId, sceneId) {
      this.scene[chapterId] = sceneId
      this.last = chapterId
      const v = this.visited[chapterId] || []
      if (!v.includes(sceneId)) this.visited[chapterId] = [...v, sceneId]
      const scene = chapterById[chapterId].scenes[sceneId]
      const fresh = (scene.find || []).filter(d => !this.found.includes(d))
      this.found.push(...fresh)
      if (scene.type === 'end') this.complete(chapterId)
      return fresh
    },
    choose (chapterId, sceneId, index) { this.choices[`${chapterId}/${sceneId}`] = index },
    record (chapterId, sceneId, ok, first) {
      const key = `${chapterId}/${sceneId}`
      const prev = this.results[key]
      if (!prev?.ok) this.results[key] = { ok, first: ok && first && !prev }
    },
    complete (id) { if (!this.done.includes(id)) this.done.push(id) },
    setEnding (id) { this.ending = id; if (!this.endingsSeen.includes(id)) this.endingsSeen.push(id) },
    restartChapter (id) {
      this.scene[id] = chapterById[id].start
      this.visited[id] = []
      for (const k of Object.keys(this.choices)) if (k.startsWith(id + '/')) delete this.choices[k]
    },
    restartStory () { const seen = this.endingsSeen; this.$reset(); this.endingsSeen = seen }
  },
  persist: ['scene', 'visited', 'choices', 'results', 'done', 'found', 'ending', 'endingsSeen', 'last']
})
