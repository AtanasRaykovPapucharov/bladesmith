import { t } from '../tr.js'

export default {
  id: 'ch11', n: 11, img: 'images/ch11', start: 'auction', reward: 'opinel',
  title: t('Машината и майсторката', 'The Machine and the Maker'),
  era: t('Индустриална епоха', 'The industrial age'),
  period: t('около 1740 – 1950 г.', 'c. 1740 – 1950'),
  scenes: {
    auction: {
      type: 'story', title: t('Каталогът', 'The catalogue'),
      text: [
        t('Стефан ти праща корица за преглед: „Изчезналият майстор. Тайната колекция на Велко Каменаров“. Начална цена: повече, отколкото къщата струва с покрива.',
          'Stefan sends you a cover to approve: “The Vanished Master. The Secret Collection of Velko Kamenarov.” Starting price: more than the house is worth, roof included.'),
        t('„Никой не купува сляп старец и дъщеря му“, казва той по телефона, без да знае колко е близо. „Купуват тайна.“ В единайсетото чекмедже лежи фабричен сгъваем нож и пропуск за завод, неизползван.',
          '“Nobody buys a blind old man and his daughter,” he says on the phone, not knowing how close he is. “They buy a mystery.” In the eleventh drawer lie a factory-made folding knife and a works pass, unused.')
      ],
      choices: [
        { t: t('Казваш му истината за Неда.', 'Tell him the truth about Neda.'), to: 'told', v: { memory: 2 }, flag: 'toldStefan' },
        { t: t('Искаш време до края на месеца.', 'Ask for time until the end of the month.'), to: 'echo', v: { eye: 1 }, flag: 'askedTime' }
      ]
    },
    told: {
      type: 'story', title: t('Тишина по линията', 'Silence on the line'),
      text: [t('Чуваш как оставя чашата. „Значи ятаганът ми е неин“, казва след малко. „Петнайсет години показвам на хората ръката на едно момиче и казвам „той“.“ Пауза. „Каталогът го спирам. Или го сменям. Вие ще кажете.“',
        'You hear him put down his cup. “So my yatagan is hers,” he says after a while. “For fifteen years I have been showing people a young woman’s hand and saying ‘he’.” A pause. “I’ll stop the catalogue. Or change it. You tell me.”')],
      next: 'echo'
    },
    echo: {
      type: 'story', title: t('От бележника на Неда, 1936', 'From Neda’s notes, 1936'), echo: true, kicker: t('Спомен', 'A memory'),
      text: [
        t('Директорът ме разведе сам. Пресата удря веднъж и ножът е готов, шейсет в минута. Хубави ножове, няма да лъжа. Равни. Стоманата им не ръждясва, идва от Шефилд или от Золинген, с хром.',
          'The director showed me round himself. The press strikes once and the knife is done, sixty a minute. Good knives, I won’t lie. Even. Their steel does not rust; it comes from Sheffield or Solingen, with chromium in it.'),
        t('„Ще ви назначим за контрол“, каза. „Вие чувате дефектите.“ Чувах ги. Един на двеста пееше криво. „А кой се подписва на ножа?“, попитах. Той се засмя. „Фабриката.“',
          '“We’ll take you on for inspection,” he said. “You can hear the faults.” I could. One in two hundred sang crooked. “And who signs the knife?” I asked. He laughed. “The factory.”')
      ],
      info: { kind: 'fact', title: t('Три стъпки към модерната стомана', 'Three steps to modern steel'), text: t('Бенджамин Хънтсман развива тигелната стомана в Шефилд през 40-те години на XVIII в. Хенри Бесемер патентова конверторния процес през 1856 г. През 1913 г. Хари Бриърли в Шефилд получава неръждаема стомана с около 12,8 % хром, близо по време с работи в Германия и САЩ.', 'Benjamin Huntsman developed crucible steel in Sheffield in the 1740s. Henry Bessemer patented his converter process in 1856. In 1913 Harry Brearley in Sheffield cast a stainless steel with about 12.8 % chromium, close in time to work in Germany and the USA.') },
      find: ['crucible', 'stainless'],
      choices: [
        { t: t('Неда връща пропуска.', 'Neda returns the pass.'), to: 'temper', v: { hand: 1 }, flag: 'nedaRefused' },
        { t: t('Неда го прибира в чекмеджето „за всеки случай“.', 'Neda puts it in a drawer, “just in case”.'), to: 'temper', v: { eye: 1 }, flag: 'nedaKept' }
      ]
    },
    temper: {
      type: 'challenge', game: 'heat', title: t('Отвръщане', 'Tempering'),
      intro: t('Калоян ти поверява пещта. Спри нагряването в обичайния прозорец за отвръщане на проста въглеродна стомана за кухненски нож.', 'Kaloyan entrusts you with the oven. Stop the heating inside the usual tempering window for a plain carbon-steel kitchen knife.'),
      config: { min: 20, max: 420, lo: 175, hi: 215, unit: '°C', speed: 0.9, temper: true },
      after: t('Ориентировъчен прозорец за прости въглеродни стомани. Всяка марка има своя крива на отвръщане; винаги следвай данните на производителя.', 'An indicative window for plain carbon steels. Every grade has its own tempering curve; always follow the manufacturer’s data.'),
      next: 'check'
    },
    check: {
      type: 'check', title: t('Хромът', 'Chromium'),
      q: t('Как хромът пази неръждаемата стомана?', 'How does chromium protect stainless steel?'),
      options: [t('Прави я по-мека', 'It makes it softer'), t('Образува тънък самовъзстановяващ се оксиден слой', 'It forms a thin, self-healing oxide layer'), t('Отблъсква водата', 'It repels water')],
      a: 1, why: t('Важен е хромът, разтворен в самата стомана. Свързаният в карбиди хром не участва в защитния слой.', 'What matters is chromium dissolved in the steel itself. Chromium tied up in carbides does not contribute to the protective layer.'),
      next: 'end'
    },
    end: {
      type: 'end', title: t('Последният ред', 'The last line'),
      text: [t('Бележникът свършва през 1947. Последният ред: „Ръцете ми вече не държат чука. Дванайсетия го оставям на този, който ще го направи.“',
        'The notes end in 1947. The last line: “My hands no longer hold the hammer. The twelfth I leave to whoever will make it.”')],
      variants: [
        { flag: 'toldStefan', text: t('От Стефан пристига пакет. Вътре е ятаганът, с бележка: „На заем. Докато решите.“', 'A parcel arrives from Stefan. Inside is the yatagan, with a note: “On loan. Until you decide.”') },
        { flag: 'askedTime', text: t('Корицата на Стефан стои отворена на екрана. Изчезналият майстор те гледа с лице, което художникът е измислил.', 'Stefan’s cover is still open on your screen. The vanished master looks at you with a face the artist made up.') }
      ]
    }
  }
}
