import { t } from '../tr.js'

export default {
  id: 'ch02', n: 2, img: 'images/ch2', start: 'museum', reward: 'bronzedagger',
  title: t('Камъкът, който тече', 'The Stone That Flows'),
  era: t('Мед и бронз', 'Copper and bronze'),
  period: t('около 5000 – 1100 г. пр. Хр.', 'c. 5000 – 1100 BCE'),
  scenes: {
    museum: {
      type: 'story',
      title: t('Доктор Костова', 'Dr Kostova'),
      text: [
        t('Доктор Ирина Костова е археометалург, внучка на онзи Костов от тефтера. Кабинетът ѝ е пълен с кутии, по които пише „шлака“, „шлака“ и „може би шлака“.',
          'Dr Irina Kostova is an archaeometallurgist and the granddaughter of the Kostov in the notebook. Her office is full of boxes labelled “slag”, “slag” and “possibly slag”.'),
        t('„Край града е Аи бунар“, казва тя. „Копаели са медна руда преди повече от шест хиляди години. Хората мислят, че първият метален нож е бил по-остър от каменния. Не е бил. Бил е поправим.“ После забелязва тефтера под мишницата ти. „Това пък какво е?“',
          '“Ai Bunar is just outside town,” she says. “People were mining copper ore there more than six thousand years ago. Everyone assumes the first metal knife was sharper than the stone one. It wasn’t. It was repairable.” Then she notices the notebook under your arm. “And what is that?”')
      ],
      variants: [
        { flag: 'keptSoil', text: t('Тя вижда пръстта по кремъчното острие и замлъква. След час с лупата казва: „Лудогорие. Този цвят го знам. Дядо ми го е търсил цял живот.“', 'She sees the soil on the flint blade and goes quiet. After an hour with a loupe she says: “Ludogorie. I know that colour. My grandfather spent his life looking for it.”') },
        { flag: 'washedBlade', text: t('Тя взема кремъчното острие и въздъхва: „Красиво е. Жалко, че е измито. По пръстта щях да ти кажа от кое село е.“', 'She takes the flint blade and sighs: “Beautiful. A pity it’s been washed. From the soil I could have told you which village it came from.”') }
      ],
      choices: [
        { t: t('Даваш ѝ тефтера да го прочете.', 'Hand her the notebook to read.'), to: 'echo', v: { memory: 1 }, flag: 'sharedNotebook' },
        { t: t('„Семейни сметки“, казваш и го прибираш.', '“Family accounts,” you say, and put it away.'), to: 'echo', v: { eye: 1 }, flag: 'keptSecret' }
      ]
    },
    echo: {
      type: 'story', echo: true,
      title: t('Приказка от тефтера: Леярят', 'A tale from the notebook: The Caster'),
      text: [
        t('Пещта ръмжи, докато двама мъже дишат вместо нея през тръстикови мехове. Третият, леярят, не говори. Той слуша как въглищата се слягат и усеща по кожата на лицето си кога жегата е станала друга.',
          'The furnace growls while two men breathe for it through reed bellows. The third, the caster, does not speak. He listens to the charcoal settle and feels on the skin of his face when the heat has become something else.'),
        t('Калаят е дошъл отдалече, на малки късове, вързани в плат, и струва повече от вол. Един пръст повече и ножът ще е крехък като грънец. Един по-малко и ще се огъне в първата кост.',
          'The tin has come from far away in small lumps tied in cloth, and costs more than an ox. A finger too much and the knife will be brittle as a pot. A finger too little and it will bend on the first bone.')
      ],
      info: { kind: 'typical', title: t('Калаен бронз', 'Tin bronze'), text: t('Много оръдия от бронзовата епоха съдържат около 8–12 % калай. При по-високо съдържание сплавта е по-твърда, но по-крехка. По-ранните бронзове често са с арсен вместо с калай.', 'Many Bronze Age tools contain roughly 8–12 % tin. Higher contents give a harder but more brittle alloy. Earlier bronzes often used arsenic instead of tin.') },
      find: ['tin'],
      choices: [
        { t: t('Слага от скъпия калай щедро, за да е твърд ножът.', 'He is generous with the costly tin, to make the knife hard.'), to: 'hard', v: { hand: 1 } },
        { t: t('Мери с дума: „едно на девет“, както го е учил баща му.', 'He measures by the words his father taught him: “one to nine”.'), to: 'measure', v: { memory: 1 } }
      ]
    },
    hard: {
      type: 'story', echo: true,
      title: t('Крехкото', 'The brittle one'),
      text: [t('Отливката излиза звънка, почти като камбана. При първото чукване ръбът се отчупва с тънък звук. Леярят не ругае. Връща парчетата в тигела. Бронзът прощава: всяка грешка може да се стопи отново.',
        'The casting comes out ringing, almost like a bell. At the first tap the edge chips with a thin sound. The caster does not curse. He puts the pieces back in the crucible. Bronze forgives: every mistake can be melted again.')],
      next: 'pour'
    },
    measure: {
      type: 'story', echo: true,
      title: t('Едно на девет', 'One to nine'),
      text: [t('Думите тръгват от устата му като молитва. Едно. Девет. Момчето ги повтаря. Така рецептата минава от ръка в ръка, без някой да я е дялал в камък, и затова само няколко думи делят занаята от забравата.',
        'The words leave his mouth like a prayer. One. Nine. The boy repeats them. That is how the recipe passes from hand to hand without anyone carving it in stone, and why only a few words separate the craft from oblivion.')],
      next: 'pour'
    },
    pour: {
      type: 'challenge', game: 'heat',
      title: t('Мигът на леенето', 'The moment to pour'),
      intro: t('Спри пещта, когато бронзът е напълно течен, но още не е прегрял. Около 10 % калай: стопилката е готова малко над 1000 °C.', 'Stop the furnace when the bronze is fully liquid but not overheated. With about 10 % tin, the melt is ready a little above 1000 °C.'),
      config: { min: 700, max: 1300, lo: 1030, hi: 1120, unit: '°C', speed: 1 },
      after: t('Чистата мед се топи при 1085 °C. Калаят понижава тази температура и прави леенето по-лесно.', 'Pure copper melts at 1085 °C. Tin lowers that temperature and makes casting easier.'),
      next: 'check'
    },
    check: {
      type: 'check',
      title: t('Въпрос от Ирина', 'A question from Irina'),
      q: t('Кое е най-голямото предимство на ранния метален нож пред кремъчния?', 'What is the greatest advantage of the early metal knife over the flint one?'),
      options: [t('Винаги е по-остър', 'It is always sharper'), t('Може да се преточи, поправи и прелее', 'It can be resharpened, repaired and recast'), t('По-лек е', 'It is lighter')],
      a: 1,
      why: t('Прясно отчупеният кремък е изключително остър, но счупи ли се, край. Металът се огъва, изправя и претопява.', 'A fresh flint edge is extremely sharp, but once broken it is finished. Metal can be bent back, reworked and remelted.'),
      next: 'end'
    },
    end: {
      type: 'end',
      title: t('Бележка в полето', 'A note in the margin'),
      text: [
        t('На тръгване Ирина ти показва калъп от печена глина, в който някой преди три хиляди години е оставил пръстов отпечатък. „Мъж или жена?“, питаш. „Не знам“, казва тя. „Никой не е питал, преди да напишат табелката.“',
          'As you leave, Irina shows you a fired-clay mould in which someone left a fingerprint three thousand years ago. “A man or a woman?” you ask. “I don’t know,” she says. “Nobody asked before they wrote the label.”')
      ],
      variants: [
        { flag: 'sharedNotebook', text: t('Тя връща тефтера с лист вътре: „В тези приказки има нещо странно. Не мога да кажа какво. Чети ги на глас.“', 'She returns the notebook with a slip of paper inside: “There is something odd about these tales. I can’t say what. Read them aloud.”') },
        { flag: 'keptSecret', text: t('Тя гледа след теб от прозореца. И двамата знаете, че не бяха сметки.', 'She watches you from the window as you go. You both know those were not accounts.') }
      ]
    }
  }
}
