import { t } from '../tr.js'

export default {
  id: 'ch12', n: 12, img: 'images/ch12', start: 'empty', reward: 'customdrop',
  title: t('Дванайсетият нож', 'The Twelfth Knife'),
  era: t('Съвременно ръчно ножарство', 'Contemporary custom knife making'),
  period: t('около 1970 г. – днес', 'c. 1970 – today'),
  scenes: {
    empty: {
      type: 'story', title: t('Празното чекмедже', 'The empty drawer'),
      text: [
        t('Последното чекмедже е празно. На дъното, изгорени с шило, са само две думи: „Твоят ред.“',
          'The last drawer is empty. On the bottom, burned in with an awl, are only two words: “Your turn.”'),
        t('Калоян е поправил меха. Хана е изпратила камък. Ирина носи кутия, на която пише „определено не е шлака“. Баба Рада сяда на мястото зад преградата. „Ще слушам“, казва. „Някой трябва.“',
          'Kaloyan has mended the bellows. Hana has sent a stone. Irina brings a box labelled “definitely not slag”. Rada sits down in the place behind the partition. “I’ll listen,” she says. “Somebody has to.”')
      ],
      variants: [
        { flag: 'learnedForge', text: t('На тезгяха слагаш стоманата, която Калоян ти даде. „За дванайсетото.“ Знаел е.', 'You lay the bar Kaloyan gave you on the bench. “For the twelfth.” He knew.') },
        { flag: 'nameMatters', text: t('Ингрид пише: „Името е дълг. Плати го.“', 'Ingrid writes: “A name is a debt. Pay it.”') },
        { flag: 'handMatters', text: t('Ингрид пише: „Покажи ни ръката си.“', 'Ingrid writes: “Show us your hand.”') }
      ],
      next: 'design'
    },
    design: {
      type: 'challenge', game: 'design', title: t('Твоят замисъл', 'Your design'),
      intro: t('Универсален нож за кухня и планина, който собственикът ще ползва всеки ден и ще точи сам. Избери така, че частите да си помагат.', 'An all-round knife for kitchen and mountain, used daily and sharpened by its owner. Choose so that the parts help each other.'),
      config: {
        slots: [
          { label: t('Стомана', 'Steel'), options: [[t('CPM MagnaCut, балансирана и неръждаема', 'CPM MagnaCut, balanced and stainless'), 2], [t('80CrV2, жилава, иска грижа', '80CrV2, tough, needs care'), 1], [t('440C при 52 HRC, отвърната прекалено', '440C at 52 HRC, over-tempered'), 0]] },
          { label: t('Шлайф', 'Grind'), options: [[t('Плосък от гърба до ръба', 'Full flat'), 2], [t('Едностранен (chisel)', 'Chisel'), 0], [t('Изпъкнал (convex)', 'Convex'), 1]] },
          { label: t('Дръжка', 'Handle'), options: [[t('Стабилизиран орех, цяла опашка', 'Stabilised walnut, full tang'), 2], [t('Габър, напоен с масло', 'Oiled hornbeam'), 1], [t('Гола стомана', 'Bare steel'), 0]] }
        ], pass: 5
      },
      after: t('Няма съвършен нож, има подходящ. Добрият дизайн е поредица от честни компромиси.', 'There is no perfect knife, only a fitting one. Good design is a series of honest compromises.'),
      next: 'making'
    },
    making: {
      type: 'story', title: t('Единайсет дни', 'Eleven days'),
      text: [
        t('Първият ден само гледаш. Вторият разваляш парче. На шестия острието е криво и Калоян казва „добре“, което значи „още веднъж“. На деветия ръцете ти миришат на масло и желязо и вече не го забелязваш.',
          'On the first day you only watch. On the second you spoil a piece. On the sixth the blade is crooked and Kaloyan says “good”, which means “again”. By the ninth your hands smell of oil and iron, and you have stopped noticing.'),
        t('На единайсетия потапяш острието и маслото въздъхва. Баба Рада вдига глава зад преградата. „Този пее“, казва.',
          'On the eleventh you lower the blade and the oil sighs. Behind the partition Rada raises her head. “That one sings,” she says.')
      ],
      info: { kind: 'fact', title: t('Възраждането на занаята', 'The revival of the craft'), text: t('Гилдията на ножарите в САЩ е основана през 1970 г., а Американското дружество на ковачите на ножове (ABS) през 1976 г. от Бил Моран и съмишленици. Моран показва свои дамаскови ножове на изложение през 1973 г. и връща интереса към техниката.', 'The Knifemakers’ Guild was founded in the USA in 1970 and the American Bladesmith Society (ABS) in 1976 by Bill Moran and others. Moran showed his Damascus knives at a 1973 show and revived interest in the technique.') },
      find: ['twelfth'],
      next: 'check'
    },
    check: {
      type: 'check', title: t('Последен въпрос', 'A final question'),
      q: t('Кой от тези фактори сам по себе си определя колко добър е един нож?', 'Which of these alone determines how good a knife is?'),
      options: [t('Твърдостта по Рокуел', 'Rockwell hardness'), t('Цената на стоманата', 'The price of the steel'), t('Нито един: геометрия, стомана и термообработка работят заедно', 'None: geometry, steel and heat treatment work together')],
      a: 2, why: t('Твърдостта е само едно число. Ножът е съгласие между форма, материал, обработка и ръка.', 'Hardness is just one number. A knife is an agreement between form, material, treatment and hand.'),
      next: 'mark'
    },
    mark: {
      type: 'story', title: t('Един удар', 'One blow'),
      text: [
        t('Остава клеймото. На тезгяха са старият печат с трите искри, празна хартия и чукът. Вън чакат отговорите на Стефан, на Ирина, на едно семейство, което десетилетия е казвало „той“.',
          'The mark remains. On the bench lie the old stamp with its three sparks, a blank sheet and the hammer. Outside, answers are awaited by Stefan, by Irina, by a family that said “he” for decades.'),
        t('„Втори удар няма“, казва Калоян. Тогава всички млъкват.', '“There is no second blow,” says Kaloyan. Then everyone falls silent.')
      ],
      choices: [
        { t: t('„Велко и Неда Каменарови“. Шкафът отива в музея с истинската история.', '“Velko and Neda Kamenarov”. The cabinet goes to the museum with its true story.'), to: 'end', ending: 'names', v: { memory: 2 }, need: { any: ['sharedNotebook', 'reported', 'toldStefan'] }, locked: t('Нужен е съюзник: Ирина или Стефан да знаят истината', 'You need an ally: Irina or Stefan must know the truth') },
        { t: t('Оставяш само трите искри. Тайната беше тяхна и си остава тяхна.', 'Leave only the three sparks. The secret was theirs, and stays theirs.'), to: 'end', ending: 'silence', v: { eye: 2 } },
        { t: t('Слагаш собствен знак. Занаятът продължава напред.', 'Strike your own mark. The craft moves forward.'), to: 'end', ending: 'own', v: { hand: 2 }, need: { hand: 12 }, locked: t('Нужна е Ръка 12', 'Requires Hand 12') },
        { t: t('Продаваш легендата. Покривът, къщата, бъдещето са и те отговорност.', 'Sell the legend. The roof, the house and the future are responsibilities too.'), to: 'end', ending: 'legend', v: { eye: 1 } }
      ]
    },
    end: { type: 'end', final: true, title: t('Епилог', 'Epilogue'), text: [] }
  }
}
