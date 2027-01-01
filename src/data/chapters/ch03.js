import { t } from '../tr.js'

export default {
  id: 'ch03', n: 3, img: 'images/ch3', start: 'collector', reward: 'egypt',
  title: t('Ножът на царя', 'The King’s Knife'),
  era: t('Египет и Месопотамия', 'Egypt and Mesopotamia'),
  period: t('около 3500 – 1070 г. пр. Хр.', 'c. 3500 – 1070 BCE'),
  scenes: {
    collector: {
      type: 'story',
      title: t('Стефан Дамянов', 'Stefan Damyanov'),
      text: [
        t('Поканата е на плътна хартия. Стефан Дамянов колекционира остриета от трийсет години и говори за тях нежно, като за роднини, които са се оженили добре.',
          'The invitation is on heavy paper. Stefan Damyanov has collected blades for thirty years and speaks of them tenderly, like relatives who married well.'),
        t('„Египет, Средно царство“, казва той и слага пред теб меден нож. „Купих го с документи.“ Зеленината по него е равна и матова като боя. В ъгълчето на дръжката, където никоя ръка не стига, няма нито следа от време.',
          '“Egypt, Middle Kingdom,” he says, and sets a copper knife before you. “I bought it with papers.” The green on it is even and matt, like paint. In the corner by the handle, where no hand reaches, there is no trace of time at all.'),
        t('„А вашият шкаф“, добавя той, „купувам веднага. Целия.“', '“And your cabinet,” he adds, “I will buy right now. All of it.”')
      ],
      find: ['copper'],
      choices: [
        { t: t('„Патината е фалшива.“', '“The patina is fake.”'), to: 'truth', v: { eye: 1, memory: 1 }, flag: 'toldTruth' },
        { t: t('Премълчаваш и искаш да видиш документите.', 'Say nothing, and ask to see the papers.'), to: 'papers', v: { eye: 1 } },
        { t: t('Продаваш му третото чекмедже. Покривът тече.', 'Sell him the third drawer. The roof leaks.'), to: 'sale', v: { hand: 1 }, flag: 'soldDrawer' }
      ]
    },
    truth: {
      type: 'story', title: t('Мълчание', 'Silence'),
      text: [t('Той не се обижда. Обръща ножа под лампата, дълго, и накрая кимва. „Двайсет души са го хвалили на тази маса“, казва. „Ти си първият човек, който ми спестява пари.“ После налива още чай. Чаят е по-топъл от преди.',
        'He is not offended. He turns the knife under the lamp for a long time and finally nods. “Twenty people have praised it at this table,” he says. “You are the first to save me money.” Then he pours more tea. It is warmer than before.')],
      next: 'echo'
    },
    papers: {
      type: 'story', title: t('Документите', 'The papers'),
      text: [t('Папката е дебела и красива. Печат от търг, снимка, подпис. Само че първата дата е от 1987 г. Всичко преди нея е изречение: „От стара частна колекция“. Хиляди години история, и точно онази дупка, която има значение.',
        'The folder is thick and handsome. An auction stamp, a photograph, a signature. But the first date is 1987. Everything before it is a single phrase: “From an old private collection”. Thousands of years of history, and exactly the gap that matters.')],
      info: { kind: 'craft', title: t('Произход (провенанс)', 'Provenance'), text: t('Документираният път на предмета от откриването му насам е толкова важен, колкото и самият предмет. Липсата му е предупреждение и за фалшификат, и за незаконни разкопки.', 'The documented path of an object since its discovery matters as much as the object. A gap is a warning sign for both forgery and illegal digging.') },
      next: 'echo'
    },
    sale: {
      type: 'story', title: t('Разписка', 'A receipt'),
      text: [t('Парите стигат за покрива и за още нещо. Чекмеджето си отива с малкото нещо в него: медно шило и лист, сгънат на четири, който дори не си разгънал докрай. Стефан го разгръща пред теб, прочита го и за пръв път не казва нищо.',
        'The money covers the roof and a little more. The drawer leaves with its small contents: a copper awl and a sheet folded in four that you never quite unfolded. Stefan opens it in front of you, reads it, and for the first time says nothing.')],
      next: 'echo'
    },
    echo: {
      type: 'story', echo: true,
      title: t('Приказка от тефтера: Желязото от небето', 'A tale from the notebook: Iron from the Sky'),
      text: [
        t('В двора на храма металът пее различно. Медта е ниска и добродушна. Но днес са донесли бучка, която отговаря на чука с висок, сърдит звук и не иска да се огъне. Носят я в ленен плат и никой не смее да я назове на глас.',
          'In the temple court, metals sing differently. Copper is low and good-natured. But today they have brought a lump that answers the hammer with a high, angry note and will not bend. They carry it in linen, and nobody dares name it aloud.'),
        t('„Паднало е“, прошепва писарят. Ковачът слага длан върху него. Студено е като нощен пясък. Три пъти го връща в жарта, три пъти то се оплаква. Ако го напука, няма второ.',
          '“It fell,” whispers the scribe. The smith lays his palm on it. It is as cold as night sand. Three times he returns it to the coals, three times it complains. If he cracks it, there is no other.')
      ],
      info: { kind: 'fact', title: t('Кинжалът на Тутанкамон', 'Tutankhamun’s dagger'), text: t('Анализ от 2016 г. (Comelli и др.) показва, че желязното острие от гробницата на Тутанкамон съдържа никел и кобалт в съотношение, характерно за метеоритно желязо.', 'A 2016 analysis (Comelli et al.) found that the iron blade from Tutankhamun’s tomb contains nickel and cobalt in a ratio characteristic of meteoritic iron.') },
      find: ['meteorite'],
      choices: [
        { t: t('Кове с малки удари и често нагряване.', 'He forges with small blows and frequent heating.'), to: 'match', v: { hand: 1 } },
        { t: t('Първо отделя късче и го изпробва.', 'First he detaches a sliver and tests it.'), to: 'match', v: { eye: 1 } }
      ]
    },
    match: {
      type: 'challenge', game: 'pairs',
      title: t('Какво казва веществото', 'What the material tells us'),
      intro: t('Свържи всяко наблюдение с извода, който позволява.', 'Match each observation with the conclusion it supports.'),
      config: {
        pairs: [
          [t('Никел и кобалт в желязото', 'Nickel and cobalt in the iron'), t('Вероятно метеоритен произход', 'Probably meteoritic origin')],
          [t('Равна „патина“ без дълбочина', 'Even “patina” with no depth'), t('Възможно изкуствено стареене', 'Possible artificial ageing')],
          [t('Микроследи по ръба', 'Microscopic wear on the edge'), t('Предметът е бил използван', 'The object was used')],
          [t('Липсващи данни преди търга', 'No records before the auction'), t('Неясен произход', 'Unclear provenance')]
        ]
      },
      after: t('Нито едно наблюдение само по себе си не е доказателство. Изследователите търсят няколко независими знака, които сочат в една посока.', 'No single observation is proof. Researchers look for several independent signs pointing the same way.'),
      next: 'check'
    },
    check: {
      type: 'check', title: t('Преди Желязната епоха', 'Before the Iron Age'),
      q: t('Защо желязото е било по-ценно от злато в някои дворове на бронзовата епоха?', 'Why was iron worth more than gold at some Bronze Age courts?'),
      options: [t('Било рядко, защото добиването му от руда още не е било разпространено', 'It was rare, because smelting it from ore was not yet widespread'), t('Било по-твърдо от всеки бронз', 'It was harder than any bronze'), t('Не ръждясвало', 'It did not rust')],
      a: 0,
      why: t('Мекото желязо всъщност не превъзхожда добрия бронз. Ценността идва от рядкостта и, при метеоритите, от небесния произход.', 'Soft iron is not actually better than good bronze. Its value came from rarity and, with meteorites, from its heavenly origin.'),
      next: 'end'
    },
    end: {
      type: 'end', title: t('По пътя надолу', 'On the way down'),
      text: [t('В колата отваряш тефтера на приказката за падналото желязо. Прочиташ я на глас, както би трябвало да се чете. Нещо ти убягва. Като стая, в която някой е преместил един стол.',
        'In the car you open the notebook at the tale of the fallen iron. You read it aloud, the way it ought to be read. Something escapes you. Like a room in which someone has moved a single chair.')],
      variants: [
        { flag: 'soldDrawer', text: t('Мястото на третото чекмедже зее като изваден зъб.', 'The place of the third drawer gapes like a pulled tooth.') },
        { flag: 'toldTruth', text: t('Телефонът звънва: „Ако някога ви трябва честен купувач, сега знаете къде съм.“', 'The phone rings: “If you ever need an honest buyer, now you know where I am.”') }
      ]
    }
  }
}
