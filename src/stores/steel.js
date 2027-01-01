import { defineStore } from 'pinia'
import { steels } from '@/data/steels'
import { materials } from '@/data/materials'

export const useSteelStore = defineStore('steel', {
  state: () => ({ selected: ['1095', 'aebl', 'magnacut'] }),
  getters: {
    all: () => steels,
    materials: () => materials,
    byId: () => (id) => steels.find(s => s.id === id),
    chosen: (s) => s.selected.map(id => steels.find(x => x.id === id)).filter(Boolean)
  },
  actions: {
    toggle (id) {
      const i = this.selected.indexOf(id)
      if (i >= 0) { if (this.selected.length > 1) this.selected.splice(i, 1); return true }
      if (this.selected.length >= 3) return false
      this.selected.push(id); return true
    }
  },
  persist: ['selected']
})
