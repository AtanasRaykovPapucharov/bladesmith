import { defineStore } from 'pinia'
import { sampleCollection } from '@/data/knives/sampleCollection'
import { removePhotos } from '@/utils/photos'

const sum = (list, f) => list.reduce((a, x) => a + (Number(f(x)) || 0), 0)
const tally = (list, key) => {
  const m = new Map()
  list.forEach(x => { const k = x[key]; if (k) m.set(k, (m.get(k) || 0) + 1) })
  return [...m].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value)
}

export const useCollectionStore = defineStore('collection', {
  state: () => ({ items: sampleCollection(), view: 'grid' }),
  getters: {
    byId: (s) => (id) => s.items.find(k => k.id === id),
    totalValue: (s) => sum(s.items, k => k.value ?? k.price),
    totalPaid: (s) => sum(s.items, k => k.price),
    byMaker: (s) => tally(s.items, 'maker'),
    byCountry: (s) => tally(s.items, 'country'),
    bySteel: (s) => tally(s.items, 'steel'),
    timeline: (s) => [...s.items].filter(k => k.acquired).sort((a, b) => a.acquired.localeCompare(b.acquired)),
    hasSamples: (s) => s.items.some(k => k.sample),
    own: (s) => s.items.filter(k => !k.sample)
  },
  actions: {
    save (data) {
      const i = this.items.findIndex(k => k.id === data.id)
      if (i >= 0) { this.items[i] = { ...this.items[i], ...data, sample: false }; return data.id }
      const id = 'k' + Date.now().toString(36)
      this.items.unshift({ ...data, id, sample: false, created: new Date().toISOString() })
      return id
    },
    remove (id) {
      const k = this.byId(id)
      if (k?.photos?.length) removePhotos(k.photos)
      this.items = this.items.filter(x => x.id !== id)
    },
    toggleFavourite (id) { const k = this.byId(id); if (k) k.favourite = !k.favourite },
    clearSamples () { this.items = this.items.filter(k => !k.sample) },
    restoreSamples () { this.clearSamples(); this.items.push(...sampleCollection()) }
  },
  persist: ['items', 'view']
})
