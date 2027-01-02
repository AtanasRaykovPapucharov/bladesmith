import { t } from '../tr.js'

export default {
  id: 'ch10', n: 10, img: 'images/ch10', start: 'tenth', reward: 'karakulak',
  title: t('Писмото под чирена', 'The Letter Under the Scale'),
  era: t('Българско ножарство', 'Bulgarian cutlery'),
  period: t('около 1750 – 1947 г.', 'c. 1750 – 1947'),
  scenes: {
    tenth: {
      type: 'story', title: t('Каракулакът', 'The karakulak'),
      text: [
        t('Баба Рада носи погача и малка отвертка. „Неда беше леля на майка ми“, казва тя и сяда. „Майка ми ме закле да мълча, докато някой не попита кой, а не колко.“',
          'Rada brings a round loaf and a small screwdriver. “Neda was my mother’s aunt,” she says, and sits down. “My mother made me swear to keep quiet until somebody asked who, not how much.”'),
        t('В десетото чекмедже лежи каракулак от черен биволски рог. Три нита. Двата са железни, единият е месингов и е от друга ръка. „Този се вади“, казва Рада. „Правен е да се вади.“',
          'In the tenth drawer lies a karakulak with scales of black buffalo horn. Three rivets. Two are iron, one is brass and by another hand. “That one comes out,” says Rada. “It was made to come out.”')
      ],
      variants: [
        { flag: 'askedWho', text: t('„Ти попита още на първия ден“, добавя тя. „Затова ти носех боб.“', '“You asked on the very first day,” she adds. “That’s why I kept bringing you beans.”') },
        { flag: 'openedHandle', text: t('Ръцете ти вече знаят как се отваря дръжка. Този път не оставяш драскотина.', 'Your hands already know how to open a handle. This time you leave no scratch.') }
      ],
      next: 'letter'
    },
    letter: {
      type: 'story', title: t('Писмото на Неда', 'Neda’s letter'),
      text: [
        t('„Който четеш това: баща ми не изчезна. Огънят му взе очите през лятото на 1911. Ако се разчуеше, поръчките щяха да спрат до Коледа. Затова го „изпратихме“ по света. Той седеше зад преградата, при меха, и ми казваше по звука кога да удрям.“',
          '“Whoever you are, reading this: my father did not vanish. The fire took his eyes in the summer of 1911. Had it become known, the orders would have stopped by Christmas. So we ‘sent him away’ into the world. He sat behind the partition at the bellows and told me by the sound when to strike.”'),
        t('„Вечер ми диктуваше приказки за старите ковачи, за да не забравя как се слуша. Почина през 1926, в топла работилница. Ножовете след 1911 са мои. Знакът е негов. Не можах да реша чия е истината, затова я оставям на теб.“',
          '“In the evenings he dictated tales of the old smiths, so that I would not forget how to listen. He died in 1926, in a warm workshop. The knives after 1911 are mine. The mark is his. I could not decide whose the truth was, so I leave it to you.”')
      ],
      variants: [{ flag: 'sawBlindness', text: t('Вече го знаеше, от Хана и от тишината между цветовете. Но да го прочетеш с нейния почерк е друго.', 'You knew already, from Hana and from the silence between the colours. Reading it in her hand is something else.') }],
      find: ['letter'],
      choices: [
        { t: t('Четеш го още веднъж, на глас, за празната работилница.', 'Read it again, aloud, to the empty workshop.'), to: 'echo', v: { memory: 2 }, flag: 'readAloud' },
        { t: t('Отиваш зад преградата и сядаш при меха.', 'Go behind the partition and sit down at the bellows.'), to: 'echo', v: { eye: 1, hand: 1 }, flag: 'satAtBellows' }
      ]
    },
    echo: {
      type: 'story', echo: true, title: t('Последната приказка, с друг глас', 'The last tale, in another voice'),
      text: [
        t('Тази я пиша аз, Неда. Днес е юни и липата е жълта, и небето е толкова синьо, че не мога да не го кажа. Стоманата в огъня беше като узряла кайсия. Казах му го. „Каква е кайсията?“, попита той. „Топла“, казах. „Тогава удряй“, рече.',
          'This one I write myself, Neda. Today is June and the lime tree is yellow, and the sky is so blue that I cannot help saying it. The steel in the fire was like a ripe apricot. I told him so. “What is the apricot?” he asked. “Warm,” I said. “Then strike,” he said.'),
        t('Габровци правят сто и петдесет вида ножове и всеки има име. Баювски, солунски, сойка, арменче. Аз измислих един и не му дадох име. Ако някой го познае по ръката, името ще си дойде само.',
          'The people of Gabrovo make a hundred and fifty kinds of knives, and each has a name. Bayuvski, Salonica, soyka, armenche. I made one up and gave it no name. If someone knows it by the hand, the name will come by itself.')
      ],
      info: { kind: 'fact', title: t('Ножарството в Габрово', 'Cutlery in Gabrovo'), text: t('Според Етнографския музей на открито „Етър“ местните майстори правят над 150 вида ножове, сред тях баювски, беленски, грошлак, кулаклия, солунски, арменче, кокони, терзийски и сойка. Там е запазена работилница от Нова махала с мях от цяла биволска кожа. Семейство Каменарови е измислено.', 'According to the Etar open-air museum, local masters made over 150 kinds of knives, among them bayuvski, belenski, groshlak, kulakliya, Salonica, armenche, kokoni, terziyski and soyka. A workshop from Nova Mahala survives there, with a bellows made of a whole buffalo hide. The Kamenarov family is fictional.') },
      find: ['gabrovoknives', 'bellows'],
      next: 'order'
    },
    order: {
      type: 'challenge', game: 'order', title: t('Ножът на Неда', 'Neda’s knife'),
      intro: t('Повтори реда, по който е работила габровската ножарница.', 'Retrace the order in which a Gabrovo workshop worked.'),
      config: { steps: [t('Мехът разпалва огнището', 'The bellows raise the hearth'), t('Острието се изковава', 'The blade is forged'), t('Закалява се и се отвръща', 'It is hardened and tempered'), t('Поставя се дръжката с чирени и нитове', 'The handle scales are riveted on'), t('Ножът се точи на точило', 'The knife is sharpened on the wheel')] },
      after: t('Музеят „Етър“ описва същата последователност: коване, поставяне на дръжка, накрая заточване.', 'The Etar museum describes the same sequence: forging, fitting the handle, and finally sharpening.'),
      next: 'check'
    },
    check: {
      type: 'check', title: t('Имената', 'The names'),
      q: t('Откъде идват имената на много габровски ножове?', 'Where do the names of many Gabrovo knives come from?'),
      options: [t('От имена на владетели', 'From the names of rulers'), t('От материала, мястото на продажба или предназначението', 'From the material, place of sale or purpose'), t('Дадени са през XX век от колекционери', 'They were coined by 20th-century collectors')],
      a: 1, why: t('„Солунски“ сочи към пазара, „терзийски“ към шивачите, „баювски“ към селището.', '“Salonica” points to the market, “terziyski” to tailors, “bayuvski” to the village.'),
      next: 'end'
    },
    end: {
      type: 'end', title: t('Вечер', 'Evening'),
      text: [t('Рада разчупва погачата. „Двайсет и пет години носих това“, казва, „и петдесет преди това го носи майка ми. Сега е твое. Тежко ли е?“ Мислиш. „Точно колкото трябва“, казваш.',
        'Rada breaks the loaf. “I carried this for twenty-five years,” she says, “and my mother for fifty before that. Now it’s yours. Is it heavy?” You think about it. “Exactly as heavy as it should be,” you say.')]
    }
  }
}
