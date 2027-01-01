import { t } from '../tr.js'
import history from './history.js'
import materials from './materials.js'
import blade from './blade.js'
import handle from './handle.js'
import craft from './craft.js'
import tools from './tools.js'

export const sections = [
  { id: 'history', name: t('История и традиции', 'History and traditions') },
  { id: 'materials', name: t('Материалознание', 'Materials science') },
  { id: 'blade', name: t('Дизайн на острието', 'Blade design') },
  { id: 'handle', name: t('Материали за дръжки', 'Handle materials') },
  { id: 'craft', name: t('Майсторство', 'Craftsmanship') },
  { id: 'tools', name: t('Инструменти и оборудване', 'Tools and equipment') }
]
export const articles = [...history, ...materials, ...blade, ...handle, ...craft, ...tools]
export const articleById = Object.fromEntries(articles.map(x => [x.id, x]))
