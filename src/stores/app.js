import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
  state: () => ({ lang: 'bg', theme: 'dark', drawer: true }),
  actions: {
    setLang (v) { this.lang = v },
    toggleLang () { this.lang = this.lang === 'bg' ? 'en' : 'bg' },
    setTheme (v) { this.theme = v }
  },
  persist: ['lang', 'theme']
})
