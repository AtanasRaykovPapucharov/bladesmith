import { defineConfig } from '#q-app'
import { fileURLToPath } from 'node:url'
import { earlyFiles } from './scripts/early-files.js'
import { writeStoryIndex } from './scripts/build-story-index.js'

// PUBLIC_PATH  address prefix, default "/"
// ROUTER_MODE  "history" (default, needs the rewrite in vercel.json) or "hash" for hosts without rewrite rules
// DIST_DIR     output folder, default dist/spa
// EMBEDDED     "1" for a build in three files that lives inside a sandboxed frame
const env = process.env
const embedded = env.EMBEDDED === '1'
const routerMode = embedded || env.ROUTER_MODE === 'hash' ? 'hash' : 'history'

export default defineConfig(() => ({
  boot: ['i18n', 'progress'],
  css: ['app.scss'],
  extras: [],
  build: {
    vueRouterMode: routerMode,
    publicPath: env.PUBLIC_PATH || '/',
    ...(env.DIST_DIR ? { distDir: env.DIST_DIR } : {}),
    beforeDev: writeStoryIndex,
    beforeBuild: writeStoryIndex,
    // Interface texts are compiled at build time, so the browser needs neither the compiler nor eval.
    vitePlugins: [['@intlify/unplugin-vue-i18n/vite', { include: [fileURLToPath(new URL('./src/i18n/*/index.js', import.meta.url))], runtimeOnly: true, compositionOnly: true }]],
    extendViteConf: () => ({
      plugins: embedded ? [] : [earlyFiles()],
      build: embedded
        ? { assetsInlineLimit: 1e9, cssCodeSplit: false, rolldownOptions: { output: { codeSplitting: false } } }
        // Small pictures stay separate files: inlined, they would all load with the first page.
        : { assetsInlineLimit: (file) => file.endsWith('.webp') ? false : undefined },
      define: {
        __EMBEDDED__: JSON.stringify(embedded),
        __HASH_ROUTER__: JSON.stringify(routerMode === 'hash'),
        __VUE_I18N_LEGACY_API__: 'false',
        __VUE_I18N_FULL_INSTALL__: 'false',
        __INTLIFY_PROD_DEVTOOLS__: 'false'
      }
    })
  },
  devServer: { open: false },
  framework: {
    iconSet: 'svg-material-symbols-outlined',
    lang: 'bg',
    config: {
      dark: true,
      notify: { position: 'bottom-right', timeout: 3200 }
    },
    plugins: ['Notify', 'Meta']
  },
  animations: []
}))
