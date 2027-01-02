import { shallowRef } from 'vue'

/** The question on screen, shown by ConfirmDialog in App.vue. */
export const question = shallowRef(null)

/** confirm({ title, message, ok, danger }, onOk) */
export function confirm (options, onOk) { question.value = { ...options, onOk } }
