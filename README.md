# Наследството на ножаря · The Bladesmith's Legacy

Интерактивна книга-игра, енциклопедия, академия и колекционерска платформа за ножарството.
An interactive gamebook, encyclopedia, academy and collection platform about knife making.

Bulgarian is the default language; English is one click away.

## Start / Стартиране

Node.js 22.22 or newer (even-numbered release).

```bash
npm install
npm run dev            # development server with hot reload
npm run build          # production build in dist/spa (any static host)
npm run test:content   # checks translations, story graph, links and images
```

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

### Adding content

- **Chapter scene:** edit `src/data/chapters/chNN.js`. Scene types: `story`, `challenge` (`angle`, `heat`, `pairs`, `order`, `design`), `check`, `end`. Choices may set a `flag`, add virtues with `v`, and require something with `need`. `variants` show text only when a flag is set.
- **Knife:** add a record in `src/data/knives/index.js` and a picture `src/assets/knives/<id>.webp`. It appears in the catalogue, search, comparison and quizzes.
- Run `npm run test:content` afterwards.

## Images

All pictures are original 3D reconstructions and procedural illustrations made for this project, and the interface labels them as such. To use photographs, replace the `.webp` file of the same name in `src/assets` and adjust `common.render` in the translations.

## Accuracy

Claims carry a label: fact, typical value, manufacturer data, craft experience, interpretation, legend or fiction. Steel ratings are those published by Larrin Thomas (Knife Steel Nerds) as reproduced by Knife Informer; 12C27 has no published rating there and is shown without one. Ease of sharpening and handle-material scores are editorial estimates. The Kamenarov family and the present-day characters are fictional.

Take heat-treatment temperatures from your steel's datasheet, not from this app.
