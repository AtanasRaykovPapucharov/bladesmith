import { t } from '../tr.js'

export default {
  id: 'ch05', n: 5, img: 'images/ch5', start: 'call', reward: 'sica',
  title: t('Извивката', 'The Curve'),
  era: t('Траки и Балкани', 'Thracians and the Balkans'),
  period: t('около 600 г. пр. Хр. – 100 г.', 'c. 600 BCE – 100 CE'),
  scenes: {
    call: {
      type: 'story', title: t('Нощно обаждане', 'A late call'),
      text: [
        t('Телефонът звъни в един без десет. „Имам нещо тракийско“, казва непознат глас. „Криво, с жлеб. Вчера беше в земята. Чувам, че вие разбирате от ножове.“',
          'The phone rings at ten to one. “I have something Thracian,” says a stranger. “Curved, with a groove. Yesterday it was in the ground. I hear you know about knives.”'),
        t('В петото чекмедже лежи точно такава извивка, изрязана от липова дъсчица, и бележка: „Кривото не е по-лошо от правото. Само знае друг път.“ Гласът чака. Чува се кучешки лай и работещ двигател.',
          'In the fifth drawer lies exactly such a curve, cut from a thin limewood board, and a note: “Curved is no worse than straight. It just knows another way.” The voice waits. A dog barks, an engine idles.')
      ],
      choices: [
        { t: t('Записваш номера и сутринта отиваш в полицията с Ирина.', 'Write down the number and go to the police with Irina in the morning.'), to: 'report', v: { memory: 2 }, flag: 'reported' },
        { t: t('Затваряш. Не е твоя работа.', 'Hang up. It is none of your business.'), to: 'silent', v: { eye: 1 }, flag: 'stayedSilent' },
        { t: t('Отиваш на срещата, само да погледнеш.', 'Go to the meeting, just to look.'), to: 'meet', v: { hand: 1, eye: 1 }, flag: 'wentLooking' }
      ]
    },
    report: {
      type: 'story', title: t('Празната яма', 'The empty pit'),
      text: [t('Намират могилата до обед. Ямата е прясна, с отпечатъци от лопата и фас. Острието е там, хвърлено в бързането. Ирина коленичи и не го пипа. „Виждаш ли как е лежало? Върхът към изток. Това е изречението. Без пръстта около него остава само една дума.“',
        'They find the mound by noon. The pit is fresh, with spade marks and a cigarette end. The blade is there, dropped in the rush. Irina kneels and does not touch it. “See how it was lying? Point to the east. That is the sentence. Without the soil around it you are left with a single word.”')],
      info: { kind: 'fact', title: t('Защо иманярството е престъпление', 'Why looting is a crime'), text: t('Археологическите обекти в България са публична държавна собственост по Закона за културното наследство. Изваден без документация, предметът губи контекста си завинаги.', 'Archaeological objects in Bulgaria are public state property under the Cultural Heritage Act. Removed without documentation, an object loses its context for ever.') },
      next: 'museum'
    },
    silent: {
      type: 'story', title: t('Вестникът', 'The newspaper'),
      text: [t('След седмица четеш три реда във вестника: разбита могила край реката, неизвестни извършители. Снимката показва дупка. Гледаш я дълго. Дупките в земята и дупките в един разказ си приличат.',
        'A week later you read three lines in the newspaper: a mound broken open by the river, persons unknown. The photograph shows a hole. You look at it for a long time. Holes in the ground and holes in a story resemble each other.')],
      next: 'museum'
    },
    meet: {
      type: 'story', title: t('Паркинг край магистралата', 'A car park off the motorway'),
      text: [t('Острието е в найлонов плик, с още влажна пръст. Истинско е. Усещаш го по тежестта и по срама. „Петстотин“, казва човекът. Ти записваш само номера на колата и на връщане ръцете ти миришат на гроб. Сутринта все пак се обаждаш на Ирина.',
        'The blade is in a plastic bag, the soil on it still damp. It is real. You can tell by the weight, and by the shame. “Five hundred,” the man says. You only note down the number plate, and on the way back your hands smell of a grave. In the morning you ring Irina after all.')],
      next: 'museum'
    },
    museum: {
      type: 'story', title: t('Витрината', 'The display case'),
      text: [
        t('В залата с тракийските оръжия има извити ножове с плитки жлебове, дълги ромфеи с тесни остриета и надпис, в който думата „вероятно“ се среща четири пъти. Харесва ти. Четири пъти някой е бил честен.',
          'The Thracian gallery has curved knives with shallow grooves, long narrow-bladed rhomphaias, and a label in which the word “probably” appears four times. You like that. Four times, someone was honest.'),
        t('„Ромфеята в България се брои на пръсти“, казва Ирина. „Всяка нова находка променя картата. А каракулакът на овчарите? Всички искат да е внук на махайрата. Приликата е истинска. Родословието не е доказано.“',
          '“You can almost count the rhomphaias found in Bulgaria on your fingers,” says Irina. “Every new one changes the map. And the shepherd’s karakulak? Everyone wants it to be the machaira’s grandson. The resemblance is real. The family tree is unproven.”')
      ],
      info: { kind: 'legend', title: t('От махайрата до каракулака', 'From machaira to karakulak'), text: t('Популярна е представата, че балканските овчарски ножове пряко наследяват тракийската махайра. Формите си приличат, но между тях има повече от хилядолетие без непрекъсната верига от находки.', 'It is popularly held that Balkan shepherd knives descend directly from the Thracian machaira. The shapes are alike, but over a thousand years separate them without an unbroken chain of finds.') },
      find: ['curve'],
      next: 'echo'
    },
    echo: {
      type: 'story', echo: true, title: t('Приказка от тефтера: Сърпът и ножът', 'A tale from the notebook: The Sickle and the Knife'),
      text: [
        t('Жената на ковача реже клони за огъня. Кривото острие само дърпа клона към себе си и го пуска с пукот. Тя не го стиска. Оставя го да си намери пътя.',
          'The smith’s wife cuts branches for the fire. The curved blade draws each branch to itself and lets it go with a crack. She does not grip it. She lets it find its way.'),
        t('„Правият нож пита“, казва тя на сина си. „Кривият кани.“ Момчето хваща студената дръжка и опитва. Първият клон го одрасква. Вторият пада.',
          '“A straight knife asks,” she tells her son. “A curved one invites.” The boy takes the cold handle and tries. The first branch scratches him. The second one falls.')
      ],
      next: 'sort'
    },
    sort: {
      type: 'challenge', game: 'pairs', title: t('Факт, тълкуване или легенда', 'Fact, interpretation or legend'),
      intro: t('Свържи всяко твърдение с вида му.', 'Match each claim with its kind.'),
      config: {
        pairs: [
          [t('Ромфеи са намирани при разкопки в България', 'Rhomphaias have been excavated in Bulgaria'), t('Установен факт', 'Established fact')],
          [t('Жлебовете може да са украса, облекчение или и двете', 'Grooves may be decoration, weight relief, or both'), t('Научно тълкуване', 'Scholarly interpretation')],
          [t('Каракулакът е пряк внук на махайрата', 'The karakulak is the direct heir of the machaira'), t('Популярно, но недоказано', 'Popular but unproven')],
          [t('Ножът, който „сам кани“', 'The knife that “invites”'), t('Художествена измислица', 'Fiction')]
        ]
      },
      after: t('В платформата всяко твърдение от този вид носи етикет. Търси го.', 'Throughout this platform, claims of this kind carry a label. Look for it.'),
      next: 'check'
    },
    check: {
      type: 'check', title: t('Контекст', 'Context'),
      q: t('Какво губи завинаги предмет, изваден от иманяри?', 'What does an object lose for ever when looters dig it up?'),
      options: [t('Пазарната си цена', 'Its market price'), t('Археологическия си контекст', 'Its archaeological context'), t('Остротата си', 'Its sharpness')],
      a: 1, why: t('Положението, пластът и съседните предмети датират и обясняват находката. Веднъж разрушени, те не могат да се възстановят.', 'Position, layer and neighbouring objects date and explain a find. Once destroyed, they cannot be recovered.'),
      next: 'end'
    },
    end: {
      type: 'end', title: t('Липовата дъсчица', 'The limewood board'),
      text: [t('Вечерта притискаш дъсчицата до ръката си. Извивката ѝ следва палеца ти, сякаш е правена по него. Не по окото. По ръката.',
        'In the evening you press the little board against your hand. Its curve follows your thumb as if it had been made to it. Not to the eye. To the hand.')],
      variants: [
        { flag: 'reported', text: t('Ирина пише: „Ножът е в лабораторията. На табелката ще има и твоето име. Като човека, който е попитал.“', 'Irina writes: “The knife is in the lab. Your name will be on the label. As the person who asked.”') }
      ]
    }
  }
}
