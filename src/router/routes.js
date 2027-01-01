const p = (path, name, component, extra = {}) => ({ path, name, component, ...extra })

export default [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      p('', 'home', () => import('@/pages/HomePage.vue')),
      p('book', 'book', () => import('@/pages/BookPage.vue')),
      p('encyclopedia', 'encyclopedia', () => import('@/pages/EncyclopediaPage.vue')),
      p('encyclopedia/:id', 'article', () => import('@/pages/ArticlePage.vue'), { props: true }),
      p('collection', 'collection', () => import('@/pages/CollectionPage.vue')),
      p('collection/:id', 'collectionItem', () => import('@/pages/CollectionItemPage.vue'), { props: true }),
      p('catalogue', 'catalogue', () => import('@/pages/KnifeCataloguePage.vue')),
      p('catalogue/:id', 'knife', () => import('@/pages/KnifeDetailsPage.vue'), { props: true }),
      p('compare', 'compare', () => import('@/pages/ComparePage.vue')),
      p('steel-lab', 'steelLab', () => import('@/pages/SteelLabPage.vue')),
      p('materials', 'materials', () => import('@/pages/MaterialsPage.vue')),
      p('geometry', 'geometry', () => import('@/pages/GeometryStudioPage.vue')),
      p('academy', 'academy', () => import('@/pages/AcademyPage.vue')),
      p('academy/:id', 'lesson', () => import('@/pages/LessonPage.vue'), { props: true }),
      p('quiz', 'quiz', () => import('@/pages/QuizPage.vue')),
      p('cabinet', 'cabinet', () => import('@/pages/MastersCabinetPage.vue')),
      p('makers', 'makers', () => import('@/pages/MakersPage.vue')),
      p('timeline', 'timeline', () => import('@/pages/TimelinePage.vue')),
      p('world', 'world', () => import('@/pages/WorldPage.vue')),
      p('dictionary', 'dictionary', () => import('@/pages/DictionaryPage.vue')),
      p('photography', 'photography', () => import('@/pages/PhotographyPage.vue')),
      p('journal', 'journal', () => import('@/pages/JournalPage.vue')),
      p('profile', 'profile', () => import('@/pages/ProfilePage.vue')),
      p('sources', 'sources', () => import('@/pages/SourcesPage.vue'))
    ]
  },
  {
    path: '/read/:id',
    component: () => import('@/layouts/ReaderLayout.vue'),
    children: [p('', 'read', () => import('@/pages/ReaderPage.vue'), { props: true })]
  },
  {
    path: '/museum/:index?',
    component: () => import('@/layouts/ReaderLayout.vue'),
    children: [p('', 'museum', () => import('@/pages/MuseumPage.vue'), { props: true })]
  },
  { path: '/:catchAll(.*)*', component: () => import('@/pages/ErrorNotFound.vue') }
]
