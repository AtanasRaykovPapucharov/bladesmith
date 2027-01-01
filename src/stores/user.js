import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    name: '',
    motto: '',
    avatar: 0,
    avatarPhoto: '',
    joined: new Date().toISOString(),
    reading: { size: 1, width: 'normal' },
    seen: { articles: [], knives: [], exhibits: [] }
  }),
  actions: {
    markSeen (kind, id) { if (!this.seen[kind].includes(id)) this.seen[kind].push(id) }
  },
  persist: ['name', 'motto', 'avatar', 'avatarPhoto', 'joined', 'reading', 'seen']
})
