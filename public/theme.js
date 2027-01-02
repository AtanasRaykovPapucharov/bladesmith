// Runs before the first paint. 1: applies the saved theme, so nothing flashes. 2: asks early for the files of the
// first screen; their hashed names are written into data-early by scripts/early-files.js during the build.
(function () {
  var theme = 'dark'
  var lang = 'bg'
  try {
    var app = JSON.parse(localStorage.getItem('bladesmith:app')) || {}
    theme = app.theme || theme
    lang = app.lang === 'en' ? 'en' : 'bg'
  } catch { /* storage is closed: keep the defaults */ }
  if (theme === 'auto') theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  var html = document.documentElement
  html.lang = lang
  html.style.background = theme === 'light' ? '#e7e6e1' : '#15120f'
  html.style.colorScheme = theme

  var early = JSON.parse(document.currentScript.getAttribute('data-early') || 'null')
  if (!early) return
  var path = location.pathname.slice(early.base.length - 1)
  var reader = /^\/(read|museum)\b/.test(path)
  var home = path === '/' && (!location.hash || location.hash === '#/')
  early[lang].concat(reader ? [] : early.main, home ? early.home : []).forEach(function (file) {
    var link = document.createElement('link')
    var type = file.split('.').pop()
    link.rel = type === 'js' ? 'modulepreload' : 'preload'
    if (type === 'woff2') { link.as = 'font'; link.type = 'font/woff2'; link.crossOrigin = '' }
    if (type === 'webp') { link.as = 'image'; link.fetchPriority = 'high' }
    link.href = early.base + file
    document.head.appendChild(link)
  })
})()
