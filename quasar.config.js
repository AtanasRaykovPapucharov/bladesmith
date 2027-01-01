import { defineConfig } from '#q-app'

export default defineConfig(() => ({
  boot: ['i18n', 'progress'],
  css: ['app.scss'],
  extras: [],
  build: {
    // Hash routing works on any static host without rewrite rules.
    vueRouterMode: 'hash',
    publicPath: process.env.PUBLIC_PATH || '/',
    ...(process.env.DIST_DIR ? { distDir: process.env.DIST_DIR } : {}),
    extendViteConf: () => ({ define: { __EMBEDDED__: JSON.stringify(process.env.EMBEDDED === '1') } })
  },
  devServer: { open: false },
  framework: {
    iconSet: 'svg-material-symbols-outlined',
    lang: 'bg',
    config: {
      dark: true,
      notify: { position: 'bottom-right', timeout: 3200 }
    },
    plugins: ['Dialog', 'Notify', 'Meta', 'LoadingBar']
  },
  animations: []
}))
