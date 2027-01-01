<template>
  <figure class="hc"><svg viewBox="0 0 620 290" role="img" :aria-label="title">
    <path d="M52 20V250H610" class="ax" /><text x="52" y="13" class="lb">{{ bg ? 'Температура' : 'Temperature' }}</text><text x="608" y="272" text-anchor="end" class="lb">{{ bg ? 'Време' : 'Time' }}</text>
    <path d="M52 104H610" class="cr" /><text x="606" y="98" text-anchor="end" class="lb">{{ bg ? 'критична област' : 'critical range' }}</text>
    <path d="M52 250 L98 72 L122 72 L172 236 L196 236 L246 54 L286 54 L298 240 L336 240 L366 178 L428 178 L452 240 L474 178 L536 178 L560 240 L600 240" class="cv" />
    <g v-for="(s, i) in steps" :key="i"><circle :cx="s.x" :cy="s.y" r="11" /><text :x="s.x" :y="s.y + 4.5" text-anchor="middle" class="n">{{ i + 1 }}</text></g></svg>
    <ol><li v-for="(s, i) in steps" :key="i">{{ l(s.t) }}</li></ol><figcaption class="caption">{{ bg ? 'Схема без мащаб. Конкретните стойности са в листа с данни на стоманата.' : 'Schematic, not to scale. Actual values are in the steel’s datasheet.' }}</figcaption></figure>
</template>
<script setup>
import { computed } from 'vue'
import { useContent } from '@/composables/useContent'
import { t as tr } from '@/data/tr'
const { l, locale } = useContent(); const bg = computed(() => locale.value === 'bg'); const title = computed(() => bg.value ? 'Схема на термообработка' : 'Heat treatment diagram')
const steps = [{ x: 110, y: 52, t: tr('Нормализиране: изравнява структурата', 'Normalising: evens the structure') }, { x: 266, y: 34, t: tr('Аустенизиране: въглеродът се разтваря', 'Austenitising: carbon dissolves') }, { x: 312, y: 150, t: tr('Закаляване: образува се мартензит', 'Quenching: martensite forms') }, { x: 397, y: 158, t: tr('Първо отвръщане', 'First temper') }, { x: 505, y: 158, t: tr('Второ отвръщане', 'Second temper') }]
</script>
<style scoped>.hc { margin: 26px 0; } .ax { stroke: var(--mute); fill: none; } .cr { stroke: var(--copper); stroke-dasharray: 6 5; } .cv { stroke: var(--brass); stroke-width: 2.6; fill: none; stroke-linejoin: round; } .lb { fill: var(--mute); font: 400 12.5px var(--sans); } circle { fill: var(--bg); stroke: var(--ink); } .n { fill: var(--ink); font: 600 12px var(--sans); } ol { margin: 8px 0; padding-left: 22px; font-size: .96rem; columns: 2; column-gap: 32px; } @media (max-width: 560px) { ol { columns: 1; } }</style>
