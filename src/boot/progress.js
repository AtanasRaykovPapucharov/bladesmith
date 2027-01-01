import { defineBoot } from '#q-app'
import { watch } from 'vue'
import { Notify } from 'quasar'
import { i18n } from './i18n'
import { icons } from '@/icons'
import { useAchievementStore } from '@/stores/achievement'
import { useBookStore } from '@/stores/book'
import { useAcademyStore } from '@/stores/academy'
import { useQuizStore } from '@/stores/quiz'
import { useCollectionStore } from '@/stores/collection'
import { useJournalStore } from '@/stores/journal'
import { useUserStore } from '@/stores/user'
import { useKnivesStore } from '@/stores/knives'

/** Re-evaluates achievements whenever any progress store changes. */
export default defineBoot(() => {
  const ach = useAchievementStore()
  const stores = [useBookStore(), useAcademyStore(), useQuizStore(), useCollectionStore(), useJournalStore(), useUserStore(), useKnivesStore()]
  let timer
  const check = () => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      ach.evaluate().forEach(a => Notify.create({
        icon: icons.medal, color: 'dark', message: a.name[i18n.global.locale.value], caption: i18n.global.t('achievements.unlocked', { xp: a.xp }), timeout: 4500
      }))
    }, 250)
  }
  stores.forEach(s => watch(() => s.$state, check, { deep: true }))
  check()
})
