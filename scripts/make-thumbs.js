/** Makes 480 px copies of every picture in src/assets/{images,knives,materials}. Run after adding pictures:
 *  npm install --no-save sharp && npm run thumbs */
import { mkdirSync, readdirSync } from 'node:fs'
import sharp from 'sharp'

const assets = new URL('../src/assets/', import.meta.url).pathname
for (const dir of ['images', 'knives', 'materials']) {
  mkdirSync(`${assets}thumbs/${dir}`, { recursive: true })
  for (const f of readdirSync(assets + dir).filter(f => f.endsWith('.webp'))) {
    await sharp(`${assets}${dir}/${f}`).resize({ width: 480 }).webp({ quality: 74, effort: 6 }).toFile(`${assets}thumbs/${dir}/${f}`)
  }
}
