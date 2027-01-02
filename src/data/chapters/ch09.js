import { t } from '../tr.js'

export default {
  id: 'ch09', n: 9, img: 'images/ch9', start: 'offer', reward: 'yatagan',
  title: t('Черното ухо', 'The Black Ear'),
  era: t('Османски Балкани', 'The Ottoman Balkans'),
  period: t('около 1500 – 1878 г.', 'c. 1500 – 1878 CE'),
  scenes: {
    offer: {
      type: 'story', title: t('Ятаганът на Стефан', 'Stefan’s yatagan'),
      text: [
        t('Стефан Дамянов вади от калъф ятаган с костена дръжка и широки „уши“. Гравюрата върви по острието като почерк. До гърба, съвсем малки, три искри над наковалня. А до тях година: 1913. Късна работа, по поръчка, когато вече никой не носи ятаган на пояса.',
          'Stefan Damyanov draws from its case a yatagan with a bone handle and broad “ears”. Engraving runs along the blade like handwriting. By the spine, very small: three sparks above an anvil. And beside them a year: 1913. A late piece, made to order, when nobody wore a yatagan at the belt any more.'),
        t('„Две години след като майсторът изчезнал“, казва Стефан. „Затова ми трябва целият шкаф. Изчезнал майстор, който продължава да кове. Знаете ли колко струва такава история?“',
          '“Two years after the master vanished,” says Stefan. “That is why I need the whole cabinet. A vanished master who keeps on forging. Do you know what a story like that is worth?”')
      ],
      variants: [
        { flag: 'soldDrawer', text: t('На рафта зад него е твоето трето чекмедже, с етикет и цена. Листът от него е в рамка: „Тате, днес запях сама на меха.“', 'On the shelf behind him is your third drawer, with a label and a price. The sheet from inside is framed: “Father, today I sang at the bellows alone.”') },
        { flag: 'toldTruth', text: t('„На вас го показвам, защото вие не ме излъгахте“, добавя той.', '“I am showing it to you because you did not lie to me,” he adds.') }
      ],
      choices: [
        { t: t('Предлагаш размяна: твоят тефтер за копиране срещу неговия ятаган за изследване.', 'Offer an exchange: your notebook to copy for his yatagan to study.'), to: 'trade', v: { memory: 1, eye: 1 }, flag: 'traded' },
        { t: t('Молиш само за отпечатък на знака върху хартия.', 'Ask only for a paper rubbing of the mark.'), to: 'rubbing', v: { eye: 2 } },
        { t: t('Предлагаш да откупиш третото чекмедже.', 'Offer to buy back the third drawer.'), to: 'buyback', v: { memory: 2 }, need: { flag: 'soldDrawer' }, hidden: true, flag: 'boughtBack' }
      ]
    },
    trade: {
      type: 'story', title: t('Два подписа', 'Two signatures'),
      text: [t('Подписвате лист на коляно. Ирина изследва ятагана цяла седмица и звъни късно вечерта: „Ударите по гърба са леки и чести. Като на човек, който пести сила, защото я има малко, но знае точно къде. Това не е едър мъж. Или изобщо не е мъж.“',
        'You sign a page on your knee. Irina studies the yatagan for a week and rings late one evening: “The hammer marks along the spine are light and frequent. Like someone saving strength because they have little of it, and know exactly where to spend it. This was not a big man. Or not a man at all.”')],
      next: 'echo'
    },
    rubbing: {
      type: 'story', title: t('Молив и хартия', 'Pencil and paper'),
      text: [t('Моливът минава по хартията и знакът изплува. Под трите искри има четвърта точка, която окото не хваща. Слагаш отпечатъка до чекмеджето от ореховия шкаф. Там точката я няма. Някой е правил ново клеймо по старото и тихо е добавил себе си.',
        'The pencil passes over the paper and the mark surfaces. Below the three sparks is a fourth point the eye does not catch. You lay the rubbing beside the walnut cabinet. There, the point is missing. Someone cut a new stamp after the old one and quietly added herself.')],
      next: 'echo'
    },
    buyback: {
      type: 'story', title: t('По-скъпо', 'At a higher price'),
      text: [t('Стефан иска двойно. После гледа рамката, после теб. „За листа няма да взема“, казва. „Само за чекмеджето.“ Носиш го до колата с две ръце. Покривът още държи.',
        'Stefan wants double. Then he looks at the frame, and at you. “I will not charge for the letter,” he says. “Only for the drawer.” You carry it to the car with both hands. The roof is still holding.')],
      next: 'echo'
    },
    echo: {
      type: 'story', echo: true, title: t('Приказка от тефтера: Панаирът', 'A tale from the notebook: The Fair'),
      text: [
        t('Панаирът се чува половин час преди да стигнеш. Звънци, клетви на седем езика, камили. Ножарят от Балкана е разстлал черга и мълчи. Стоката му говори: който вдигне каракулак, чува как чирените прилепват към дланта.',
          'You can hear the fair half an hour before you reach it. Bells, oaths in seven languages, camels. The cutler from the Balkan range has spread his rug and says nothing. His wares speak: whoever lifts a karakulak hears the scales settle into the palm.'),
        t('„Защо е с уши?“, пита един младеж. „Да не ти бяга от мокрите ръце, когато вадиш агне от трън“, отвръща ножарят. „А, и вълкът да знае, че си го чул.“',
          '“Why does it have ears?” asks a young man. “So it won’t run from wet hands when you pull a lamb out of the thorns,” says the cutler. “And so the wolf knows you heard him.”')
      ],
      info: { kind: 'fact', title: t('Каракулак', 'Karakulak'), text: t('От турски: „черно ухо“. Васил Дечов описва родопския каракулак с дръжка от черни „кости“, разперени в края като уши. При по-светъл чирен се среща и названието „аккулак“, „бяло ухо“.', 'From Turkish: “black ear”. Vasil Dechov describes the Rhodope karakulak as having a handle of black “bones” spread at the end like ears. With a lighter handle the name “akkulak”, “white ear”, is also found.') },
      find: ['ears'],
      next: 'words'
    },
    words: {
      type: 'challenge', game: 'pairs', title: t('Думите на ножарите', 'The cutlers’ words'),
      intro: t('Старите названия са карта на Балканите. Свържи ги.', 'The old names are a map of the Balkans. Match them.'),
      config: { pairs: [
        [t('Чирени', 'Chireni'), t('Плочките на дръжката', 'The handle scales')],
        [t('Кания', 'Kaniya'), t('Ножницата', 'The sheath')],
        [t('Силях', 'Silyah'), t('Кожен пояс за ножове и пищови', 'Leather belt for knives and pistols')],
        [t('Бучакчия', 'Buchakchiya'), t('Ножар', 'Cutler')]
      ] },
      after: t('Много от думите идват през турски, защото пазарът, майсторите и стоките са били общи за целия полуостров.', 'Many of the words come through Turkish, because market, masters and goods were shared across the peninsula.'),
      next: 'check'
    },
    check: {
      type: 'check', title: t('Ушите', 'The ears'),
      q: t('Какво НЕ можем да твърдим със сигурност за ушатата дръжка?', 'What can we NOT claim with certainty about the eared handle?'),
      options: [t('Че пречи на ръката да се изплъзне', 'That it keeps the hand from slipping'), t('Че се среща и при ятагани', 'That it also occurs on yatagans'), t('Че е запазена без прекъсване от тракийско време', 'That it survives unbroken from Thracian times')],
      a: 2, why: t('Функцията и разпространението са видими по запазените ножове. Непрекъснатата връзка с древността остава хипотеза.', 'Function and distribution can be seen on surviving knives. An unbroken link to antiquity remains a hypothesis.'),
      next: 'end'
    },
    end: {
      type: 'end', title: t('1913', '1913'),
      text: [t('На връщане спираш пред портата на баба Рада. „Тя го е направила, нали?“, питаш. „Ятагана. Неда.“ Старицата отваря вратата докрай за пръв път. „Ела утре“, казва. „За десетото ще ти трябвам.“',
        'On the way back you stop at Rada’s gate. “She made it, didn’t she?” you ask. “The yatagan. Neda.” For the first time the old woman opens the door all the way. “Come tomorrow,” she says. “You’ll need me for the tenth.”')]
    }
  }
}
