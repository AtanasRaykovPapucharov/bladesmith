import { t } from '../tr.js'

export default {
  id: 'ch01', n: 1, img: 'images/ch1', start: 'key', reward: 'superblade',
  title: t('Дванайсетте чекмеджета', 'The Twelve Drawers'),
  era: t('Праистория', 'Prehistory'),
  period: t('около 2,6 млн. г. пр. Хр. – 4200 г. пр. Хр.', 'c. 2.6 million years ago – 4200 BCE'),
  scenes: {
    key: {
      type: 'story', img: 'images/workshop',
      title: t('Ключът', 'The key'),
      text: [
        t('Писмото от нотариуса е три реда, а ключът в плика тежи повече от него. Къща с работилница в махала Каменарци, над Габрово. Собственик до вчера: прабаба, за която у дома се говореше рядко и тихо. Собственик от днес: ти.',
          'The notary’s letter is three lines long, and the key in the envelope weighs more than the paper. A house with a workshop in the hamlet of Kamenartsi, above Gabrovo. Owner until yesterday: a great-grandmother your family mentioned rarely, and quietly. Owner as of today: you.'),
        t('Вратата поддава на третия опит. Вътре мирише на сажди, волска мас и студено желязо. Мехът виси спукан край огнището. На тезгяха лежи нож без дръжка, сякаш майсторът е излязъл за вода и се е забавил осемдесет години.',
          'The door gives on the third try. Inside it smells of soot, tallow and cold iron. The bellows hang split beside the hearth. A knife without a handle lies on the bench, as if the smith stepped out for water and was delayed by eighty years.'),
        t('„Ти си значи“, казва глас зад теб. На прага стои жена с забрадка и бастун от дрян. „Рада съм, отсреща. Всички питат колко струва това. Ти какво ще попиташ?“',
          '“So you’re the one,” says a voice behind you. A woman in a headscarf stands on the threshold, leaning on a cornel stick. “I’m Rada, from across the lane. Everybody asks what this is worth. What are you going to ask?”')
      ],
      choices: [
        { t: t('„Кой е работил тук?“', '“Who worked here?”'), to: 'who', v: { memory: 1 }, flag: 'askedWho' },
        { t: t('„Какво има в големия шкаф?“', '“What’s in the big cabinet?”'), to: 'cabinet', v: { eye: 1 } }
      ]
    },
    who: {
      type: 'story',
      title: t('Майстор Велко', 'Master Velko'),
      text: [
        t('Баба Рада се усмихва с половин уста, като човек, който е спечелил малък облог. „Велко Каменаров. Майстор, дето го знаеха до Солун. Един есенен ден през хиляда деветстотин и единайсета излязъл и повече никой не го видял. А ножове с неговия знак се продавали още трийсет и пет години.“',
          'Rada smiles with half her mouth, like someone who has won a small bet. “Velko Kamenarov. A master they knew as far as Salonica. One autumn day in nineteen hundred and eleven he went out and nobody saw him again. Yet knives with his mark kept selling for another thirty-five years.”'),
        t('Тя почуква с бастуна по шкафа. „Оттук почни. И чети подред. Който прескача, нищо не разбира.“',
          'She taps the cabinet with her stick. “Start here. And read it in order. Whoever skips ahead understands nothing.”')
      ],
      next: 'cabinet'
    },
    cabinet: {
      type: 'story',
      title: t('Първото чекмедже', 'The first drawer'),
      text: [
        t('Шкафът е от орех, с дванайсет чекмеджета в две колони. На всяко има изгорен знак: три искри над наковалня. В най-горното лежат тефтер с кожена подвързия и нещо, увито в зебло. Дълъг каменен нож, по-тънък от пръст, с жълтеникава пръст по ръба.',
          'The cabinet is walnut, twelve drawers in two columns. Each carries a mark burned into the wood: three sparks above an anvil. In the topmost lie a leather-bound notebook and something wrapped in sackcloth. A long stone blade, thinner than a finger, with yellowish soil along its edge.'),
        t('На първата страница пише: „Преди желязото е бил камъкът, а преди камъка – нуждата. Слушай.“ Почеркът е равен и млад. Не прилича на почерк на стар ковач.',
          'The first page reads: “Before iron there was stone, and before stone, need. Listen.” The handwriting is even and young. It does not look like the hand of an old smith.')
      ],
      find: ['notebook', 'flint'],
      choices: [
        { t: t('Измиваш острието, за да го разгледаш добре.', 'Wash the blade so you can examine it properly.'), to: 'echo', v: { hand: 1 }, flag: 'washedBlade' },
        { t: t('Оставяш пръстта. Някой може да знае откъде е.', 'Leave the soil. Someone may know where it came from.'), to: 'echo', v: { eye: 1, memory: 1 }, flag: 'keptSoil' }
      ]
    },
    echo: {
      type: 'story', echo: true,
      title: t('Приказка от тефтера: Слушащият', 'A tale from the notebook: The Listener'),
      text: [
        t('Човекът седи с гръб към вятъра. В скута му има кожа, а на нея – камък, студен като речно дъно. Той го почуква с нокът и навежда ухо. Камък с пукнатина отговаря глухо. Здравият звъни.',
          'The man sits with his back to the wind. A hide lies in his lap, and on it a stone as cold as a riverbed. He taps it with a fingernail and bends his ear. A cracked stone answers dully. A sound one rings.'),
        t('Този звъни. Отдолу, откъм морето, идва мирис на сол и дим. Там ще погребват вожд и искат острие, дълго колкото предмишница. Никой не реже хляб с такова нещо. То трябва да покаже, че е можело да се направи.',
          'This one rings. From below, from the sea, comes a smell of salt and smoke. They are burying a chief there and want a blade as long as a forearm. Nobody cuts bread with such a thing. It must show that it could be made.')
      ],
      info: { kind: 'fact', title: t('Суперпластините от Варна', 'The Varna superblades'), text: t('В гробове от Варненския халколитен некропол (V хил. пр. Хр.) са намерени кремъчни пластини, дълги над 40 см. Суровината се свързва с находища край Разград. Човекът в приказката е измислен.', 'Graves of the Varna Chalcolithic cemetery (5th millennium BCE) contained flint blades over 40 cm long. The raw material is linked to sources near Razgrad. The man in the tale is fictional.') },
      choices: [
        { t: t('Удря рязко с камък. Бързо и смело.', 'He strikes hard with a stone. Quick and bold.'), to: 'strike', v: { hand: 1 } },
        { t: t('Притиска бавно с лост от рог и цялата си тежест.', 'He presses slowly with an antler lever and his full weight.'), to: 'press', v: { eye: 1 } }
      ]
    },
    strike: {
      type: 'story', echo: true,
      title: t('Счупеното', 'The broken one'),
      text: [
        t('Звукът е къс и грозен. Пластината пада в кожата на две. Човекът опипва счупеното, намира мястото, където силата е завила накъде не трябва, и се засмива. Ударът е за брадви. За дългото острие трябва търпение.',
          'The sound is short and ugly. The blade falls into the hide in two pieces. The man feels along the break, finds the place where the force turned the wrong way, and laughs. Striking is for axes. A long blade takes patience.'),
        t('Той взема роговия лост, опира го на ръба и започва да натиска. Този път камъкът въздъхва.',
          'He takes the antler lever, sets it against the edge and begins to press. This time the stone sighs.')
      ],
      next: 'angle'
    },
    press: {
      type: 'story', echo: true,
      title: t('Въздишката', 'The sigh'),
      text: [
        t('Той натиска, докато раменете му затреперят. Няма удар, няма искра. Само звук като дълбоко вдишване, и в кожата пада нещо леко, остро и дълго, топло от ръцете му.',
          'He presses until his shoulders shake. There is no blow, no spark. Only a sound like a deep breath, and something light, sharp and long falls into the hide, warm from his hands.'),
        t('Дълго не помръдва. После го подава на момичето до себе си. „Слушай камъка“, казва. „Той знае накъде ще тръгне.“',
          'For a long time he does not move. Then he hands it to the girl beside him. “Listen to the stone,” he says. “It knows which way it will go.”')
      ],
      next: 'angle'
    },
    angle: {
      type: 'challenge', game: 'angle',
      title: t('Ъгълът на удара', 'The striking angle'),
      intro: t('Кремъкът се отчупва предвидимо само ако ъгълът между ударната площадка и лицето на ядрището е остър. Намери го.', 'Flint detaches predictably only when the angle between the striking platform and the core face is acute. Find it.'),
      config: { mode: 'core', min: 40, max: 120, target: 74, tol: 9, start: 108 },
      after: t('При ъгъл над 90° силата навлиза в ядрището и го разрушава. Обичайните стойности при работа с кремък са около 60–85°.', 'Above 90° the force dives into the core and ruins it. Typical values when working flint are roughly 60–85°.'),
      next: 'check'
    },
    check: {
      type: 'check',
      title: t('Преди да затвориш чекмеджето', 'Before you close the drawer'),
      q: t('Защо кремъкът и обсидианът се чупят толкова предвидимо?', 'Why do flint and obsidian break so predictably?'),
      options: [
        t('Защото са меки и се режат лесно', 'Because they are soft and easy to cut'),
        t('Защото нямат предпочитана равнина на цепене и дават раковиден лом', 'Because they have no preferred cleavage plane and fracture conchoidally'),
        t('Защото съдържат желязо', 'Because they contain iron')
      ],
      a: 1,
      why: t('Еднородната им структура пренася силата като вълна. Резултатът е раковиден лом с много остър ръб.', 'Their uniform structure carries the force like a wave. The result is a conchoidal fracture with an extremely sharp edge.'),
      next: 'end'
    },
    end: {
      type: 'end',
      title: t('Тежестта на въпроса', 'The weight of the question'),
      text: [
        t('Навън се е стъмнило. На гърба на първата страница има ред, който почти пропускаш: „Каменният нож е от доктор Костов, Стара Загора, за това, че го слушах. Каквото ти дадат, върни го с разказ.“',
          'It has grown dark outside. On the back of the first page is a line you nearly miss: “The stone blade is from Doctor Kostov of Stara Zagora, for listening to him. Whatever you are given, return it with a story.”'),
        t('Второто чекмедже е празно. На дъното му има само адрес на музей.', 'The second drawer is empty. At the bottom there is only the address of a museum.')
      ],
      variants: [
        { flag: 'washedBlade', text: t('В легена водата е пожълтяла. Чак сега се сещаш, че пръстта също беше част от писмото.', 'The water in the basin has turned yellow. Only now does it occur to you that the soil was part of the letter too.') },
        { flag: 'keptSoil', text: t('Увиваш острието обратно с пръстта по него. Усещаш го като запечатан плик.', 'You wrap the blade again, soil and all. It feels like a sealed envelope.') }
      ]
    }
  }
}
