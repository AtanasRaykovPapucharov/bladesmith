/**
 * Vite plugin. Tells public/theme.js which hashed files the first screen needs, so the browser asks for them together
 * with the main script instead of finding them one after another.
 */
export function earlyFiles () {
  let base = '/'
  return {
    name: 'bladesmith-early-files',
    apply: 'build',
    configResolved (config) { base = config.base },
    transformIndexHtml: {
      order: 'post',
      handler (html, { bundle }) {
        if (!bundle) return html
        const files = Object.values(bundle)
        const chunk = (end) => files.find(f => f.type === 'chunk' && f.facadeModuleId?.replaceAll('\\', '/').endsWith(end))
        const asset = (start) => files.filter(f => f.type === 'asset' && f.fileName.split('/').pop().startsWith(start)).map(f => f.fileName)
        const entry = files.find(f => f.type === 'chunk' && f.isEntry)
        const withImports = (name, seen = new Set()) => {
          const c = typeof name === 'string' ? bundle[name] : name
          if (!c || c === entry || seen.has(c.fileName)) return seen
          seen.add(c.fileName); c.imports.forEach(i => withImports(i, seen)); return seen
        }
        const js = (...ends) => [...new Set(ends.flatMap(e => [...withImports(chunk(e))]))]
        const early = {
          base,
          bg: [...js('/i18n/bg/index.js'), ...asset('commissioner-cyrillic-wght-normal'), ...asset('vollkorn-cyrillic-wght-normal')],
          en: [...js('/i18n/en/index.js'), ...asset('commissioner-latin-wght-normal'), ...asset('vollkorn-latin-wght-normal')],
          main: js('/layouts/MainLayout.vue'),
          home: [...js('/pages/HomePage.vue'), ...asset('hero-').filter(f => f.endsWith('.webp')).slice(-1)]
        }
        return html.replace(/<script src="?[^ >]*theme\.js"?/, (m) => `${m} data-early='${JSON.stringify(early)}'`)
      }
    }
  }
}
