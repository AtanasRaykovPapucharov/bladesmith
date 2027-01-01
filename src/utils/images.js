const files = import.meta.glob('../assets/{images,knives,materials,illustrations}/*.webp', { eager: true, query: '?url', import: 'default' })
const map = {}
for (const [path, url] of Object.entries(files)) {
  const [, dir, name] = path.match(/assets\/(\w+)\/(.+)\.webp$/)
  map[`${dir}/${name}`] = url
}
/** image('knives/chef') -> bundled url */
export const image = (key) => map[key] || ''
