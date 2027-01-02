import { globSync, readFileSync } from 'node:fs'
import purgecss from '@fullhuman/postcss-purgecss'

// Quasar ships styles for about 80 components; the app uses a quarter of them.
// Only Quasar's own stylesheet is trimmed, and only in production builds.
const src = globSync('src/**/*.{vue,js}').filter(f => !/src\/(data|i18n)\//.test(f.replaceAll('\\', '/')))
const tags = new Set(src.flatMap(f => [...readFileSync(f, 'utf8').matchAll(/<q-([a-z]+)/g)].map(m => m[1])))
// Parts that the components above and the Dialog and Notify plugins build themselves.
const inner = ['field', 'btn', 'item', 'list', 'chip', 'virtual', 'spinner', 'notification', 'notifications', 'dialog', 'transition', 'position', 'anchor', 'focus', 'focusable', 'hoverable', 'ripple', 'textarea', 'option', 'loading', 'body', 'separator', 'pa', 'layout']
const block = new RegExp(`^q-(${[...tags, ...inner].join('|')})([-_]|$)`)

const purge = purgecss({
  content: [...src, 'index.html'],
  safelist: { standard: [block, /^body--/, /^(platform|native|touch|no-touch|mobile|desktop|within-iframe)/, /^(no|all|non)-/, /^(absolute|fixed|relative|row|column|col|flex|items|justify|self|content|inline|block|cursor|full|fit|ellipsis|scroll|overflow|text-(left|right|center|negative|positive|white|dark)|bg-(dark|negative|positive|white))/] },
  keyframes: false,
  variables: false
})

export default {
  plugins: process.env.NODE_ENV === 'production' || process.argv.includes('build')
    ? [{ postcssPlugin: 'trim-quasar', OnceExit: (root, api) => (root.source?.input?.file || '').replaceAll('\\', '/').includes('/quasar/dist/') ? purge.OnceExit(root, api) : undefined }]
    : []
}
