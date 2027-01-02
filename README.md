# Наследството на ножаря · The Bladesmith's Legacy

Интерактивна книга-игра, енциклопедия, академия и колекционерска платформа за ножарството.
An interactive gamebook, encyclopedia, academy and collection platform about knife making.

Bulgarian is the default language; English is one click away.

## Start / Стартиране

Node.js 22.22 or newer (even-numbered release).

```bash
npm install
npm run dev            # development server with hot reload
npm run build          # production build in dist/spa
npm run preview        # serves that build locally
npm run test:content   # checks translations, story graph, links and images
```

## Deploy / Публикуване

**Vercel:** import the repository. `vercel.json` already sets the build command, the output folder, the rewrite that makes addresses such as `/catalogue/karakulak` open directly, long-term caching for hashed files and the security headers. Nothing has to be configured in the dashboard.

The Content Security Policy allows only the site's own files. If you add analytics, external fonts or an API, extend `script-src`, `font-src` or `connect-src` in `vercel.json`.

**Other hosts:** send every address without a file to `/index.html`. If the host has no rewrite rules, build with hash addresses:

```bash
ROUTER_MODE=hash npm run build
PUBLIC_PATH=/my-folder/ npm run build     # when the site is not at the root of the domain
```

Old `/#/…` bookmarks are redirected automatically.

## What is inside

| Module | Route |
| --- | --- |
| Workshop (home), daily features | `/` |
| Gamebook: 12 chapters, 89 scenes, 4 endings | `/book`, `/read/:id` |
| Encyclopedia, 62 articles | `/encyclopedia` |
| Catalogue, 36 knives; identify and compare | `/catalogue`, `/compare` |
| Steel Lab, 14 steels; Materials Library | `/steel-lab`, `/materials` |
| Geometry Studio, anatomy explorer, design gallery | `/geometry` |
| Academy, 21 lessons; quizzes in 9 categories | `/academy`, `/quiz` |
| Master's Cabinet and Museum mode | `/cabinet`, `/museum/:index` |
| Makers, timeline, world map, dictionary, photography | `/makers` `/timeline` `/world` `/dictionary` `/photography` |
| My Collection, Journal and projects, Profile | `/collection`, `/journal`, `/profile` |
| Evidence labels and references | `/sources` |

## Architecture

- **Vue 3** `<script setup>`, **Quasar 2**, **Pinia**, **Vue Router**, **Vue I18n**. No other runtime libraries: charts, diagrams and mini-games are hand-written SVG and CSS.
- `src/i18n/{bg,en}/index.js` hold every interface string with identical keys.
- Long content (story, articles, knives…) lives in `src/data` as `{ bg, en }` pairs, so a text and its translation are edited side by side. `useContent().l()` resolves them with the active i18n locale.
- `src/stores/index.js` contains a small persistence plugin. A store lists the keys it wants saved: `persist: ['items']`.
- Photographs are downscaled and stored in IndexedDB, because localStorage is limited to about 5 MB. *Profile → Data* makes a full JSON backup including photographs.
- Story virtues and flags are derived from recorded choices, so replaying a chapter never counts a decision twice.

- **Loading.** The stores use a light story index (`src/data/chapters/meta.js`, generated before every dev or build run); the text of a chapter loads when it is opened. Search, achievements, the lower half of the home page and the second language load on demand.
- **First screen.** `scripts/early-files.js` writes the hashed names of the files it needs into `index.html`, and `public/theme.js` requests them early and applies the saved theme before the first paint.
- **Styles.** `postcss.config.js` removes the parts of Quasar's stylesheet the app does not use. It reads the templates, so a new `<q-…>` component is picked up by itself. Scrollbars, sliders and edge fades are in `src/css/scroll.scss`; give a sideways-scrolling block the class `scroll-x`.
- **Pictures in lists** use `v-bind="pic('knives/chef')"`, which adds a 480 px version for small screens.

### Adding content

- **Chapter scene:** edit `src/data/chapters/chNN.js`. Scene types: `story`, `challenge` (`angle`, `heat`, `pairs`, `order`, `design`), `check`, `end`. Choices may set a `flag`, add virtues with `v`, and require something with `need`. `variants` show text only when a flag is set.
- **Knife:** add a record in `src/data/knives/index.js` and a picture `src/assets/knives/<id>.webp`. It appears in the catalogue, search, comparison and quizzes. Then make the small copies: `npm install --no-save sharp && npm run thumbs`.
- Run `npm run test:content` afterwards. After changing chapters while the dev server runs, also `npm run story:index`.

## Images

All pictures are original 3D reconstructions and procedural illustrations made for this project, and the interface labels them as such. To use photographs, replace the `.webp` file of the same name in `src/assets` and adjust `common.render` in the translations.

## Accuracy

Claims carry a label: fact, typical value, manufacturer data, craft experience, interpretation, legend or fiction. Steel ratings are those published by Larrin Thomas (Knife Steel Nerds) as reproduced by Knife Informer, and MagnaCut shows the rating of the original Crucible version; 12C27 has no published rating there and is shown without one. Ease of sharpening and handle-material scores are editorial estimates. The Kamenarov family and the present-day characters are fictional.

Take heat-treatment temperatures from your steel's datasheet, not from this app.
