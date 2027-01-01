import { defineStore } from 'pinia'
import { sampleJournal } from '@/data/knives/sampleCollection'
import { removePhotos } from '@/utils/photos'

export const useJournalStore = defineStore('journal', {
  state: () => ({ entries: sampleJournal() }),
  getters: {
    byId: (s) => (id) => s.entries.find(e => e.id === id),
    sorted: (s) => [...s.entries].sort((a, b) => b.date.localeCompare(a.date)),
    projects: (s) => s.entries.filter(e => e.type === 'project'),
    own: (s) => s.entries.filter(e => !e.sample)
  },
  actions: {
    save (data) {
      const i = this.entries.findIndex(e => e.id === data.id)
      if (i >= 0) { this.entries[i] = { ...this.entries[i], ...data, sample: false }; return data.id }
      const id = 'j' + Date.now().toString(36)
      this.entries.push({ ...data, id, sample: false })
      return id
    },
    remove (id) {
      const e = this.byId(id)
      if (e?.photos?.length) removePhotos(e.photos)
      this.entries = this.entries.filter(x => x.id !== id)
    },
    setStage (id, stage) { const e = this.byId(id); if (e) e.stage = stage }
  },
  persist: ['entries']
})
