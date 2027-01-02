const files = import.meta.glob('../assets/{images,knives,materials}/*.webp', { eager: true, query: '?url', import: 'default' })
const map = {}
for (const [path, url] of Object.entries(files)) {
  const [, dir, name] = path.match(/assets\/(\w+)\/(.+)\.webp$/)
  map[`${dir}/${name}`] = url
}
// 480 px copies made by scripts/make-thumbs.js. The single-file preview build does without them.
const small = {}
if (!__EMBEDDED__) {
  for (const [path, url] of Object.entries(import.meta.glob('../assets/thumbs/*/*.webp', { eager: true, query: '?url', import: 'default' }))) {
    small[path.slice('../assets/thumbs/'.length, -5)] = url
  }
}
const width = { knives: 900, materials: 780, images: 1120 }

/** image('knives/chef') -> bundled url */
export const image = (key) => map[key] || ''

/** Attributes for a picture in a list: <img v-bind="pic('knives/chef', '300px')">. Small screens get the small file. */
export function pic (key, sizes = '(max-width: 600px) 92vw, 320px') {
  const src = image(key)
  return {
    src,
    ...(small[key] && { srcset: `${small[key]} 480w, ${src} ${width[key.split('/')[0]]}w`, sizes }),
    loading: 'lazy',
    decoding: 'async'
  }
}
