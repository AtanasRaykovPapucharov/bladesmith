import { t } from '../tr.js'

export default {
  id: 'ch07', n: 7, img: 'images/ch7', start: 'forge', reward: 'medieval',
  title: t('Цехът', 'The Guild'),
  era: t('Средновековна Европа', 'Medieval Europe'),
  period: t('около 1000 – 1500 г.', 'c. 1000 – 1500 CE'),
  scenes: {
    forge: {
      type: 'story', title: t('Майстор Калоян', 'Master Kaloyan'),
      text: [
        t('Майстор Калоян работи в музейна ножарница край Габрово и не обича туристи, които снимат, без да поздравят. Ти поздравяваш. Той ти подава очила, престилка и дълго мълчание.',
          'Master Kaloyan works in a museum cutlery workshop near Gabrovo and dislikes visitors who take pictures without saying hello. You say hello. He hands you goggles, an apron and a long silence.'),
        t('„Каменарови ги има в еснафския тефтер“, казва накрая. „Качен е горе, на тавана. А тук долу има огън. До обед имам време за едно от двете.“',
          '“The Kamenarovs are in the guild ledger,” he says at last. “It’s upstairs, in the attic. And down here there’s a fire. I have time for one of the two before noon.”')
      ],
      info: { kind: 'craft', title: t('Преди първия удар', 'Before the first blow'), text: t('Защитни очила, антифон, памучни или вълнени дрехи, прибрана коса, нищо запалимо наблизо, добра вентилация и пожарогасител под ръка. Майсторите, които пропускат това, разказват за него с по-малко пръсти.', 'Safety glasses, hearing protection, cotton or wool clothing, hair tied back, nothing flammable nearby, good ventilation and an extinguisher within reach. Smiths who skip this tell the story with fewer fingers.') },
      choices: [
        { t: t('Оставаш при огъня.', 'Stay by the fire.'), to: 'hands', v: { hand: 2 }, flag: 'learnedForge' },
        { t: t('Качваш се при тефтера.', 'Go up to the ledger.'), to: 'ledger', v: { memory: 2 }, flag: 'readLedger' }
      ]
    },
    hands: {
      type: 'story', title: t('Три удара', 'Three blows'),
      text: [
        t('„Не удряй желязото. Изпращай го“, казва Калоян. Първият ти удар е силен и глупав. Вторият е по-тих. На третия прътът стомана под ръката ти за миг става послушен и се разлива точно накъдето искаш.',
          '“Don’t hit the iron. Send it,” says Kaloyan. Your first blow is strong and stupid. The second is quieter. On the third, the bar under your hand turns obedient for an instant and flows exactly where you want.'),
        t('„Майсторът стои отляво, чиракът при меха“, казва той. „Който е на меха, не вижда огъня. Чува го. Най-добрите чираци са с най-добрите уши.“',
          '“The master stands on the left, the apprentice at the bellows,” he says. “Whoever works the bellows cannot see the fire. They hear it. The best apprentices have the best ears.”')
      ],
      find: ['forging'],
      next: 'echo'
    },
    ledger: {
      type: 'story', title: t('Редът за 1911', 'The entry for 1911'),
      text: [
        t('Страниците са тежки като плат. „Велко Каменаров – платил.“ 1908, 1909, 1910. През 1911 мастилото се сменя: „Велко Каменаров – платил, чрез Н.“ И така до 1926. После само: „Н. – платила.“ Някой е зачеркнал последната буква и отгоре е написал „платил“.',
          'The pages are as heavy as cloth. “Velko Kamenarov – paid.” 1908, 1909, 1910. In 1911 the ink changes: “Velko Kamenarov – paid, through N.” And so on until 1926. After that only: “N. – she paid.” Someone has crossed out “she” and written “he” above it.'),
        t('„Знаели са“, казва Калоян от стълбата. „Целият еснаф е знаел. И е мълчал. Ти реши дали от добро, или от страх.“',
          '“They knew,” says Kaloyan from the stairs. “The whole guild knew. And kept quiet. You decide whether that was kindness or fear.”')
      ],
      find: ['ledger'],
      next: 'echo'
    },
    echo: {
      type: 'story', echo: true, title: t('Приказка от тефтера: Клеймото на вдовицата', 'A tale from the notebook: The Widow’s Mark'),
      text: [
        t('В залата на цеха мирише на восък и мокра вълна. Агнес стои права. Столове има само за майсторите. „Мъжът ми умря в четвъртък“, казва тя. „В петък пак имаше поръчки. Кой мислите, че ги изпълни?“',
          'The guild hall smells of wax and wet wool. Agnes is standing. Chairs are for masters only. “My husband died on Thursday,” she says. “On Friday there were orders again. Who do you think filled them?”'),
        t('Някой се изкашля. Старейшината прокарва пръст по ножа, който тя е донесла, и чува как ноктите му се закачат за ръба. Ножът е добър. По-добър от неговите. Тишината в залата става дълга.',
          'Someone coughs. The warden runs a thumb across the knife she has brought and hears his nail catch on the edge. The knife is good. Better than his own. The silence in the hall grows long.')
      ],
      info: { kind: 'fact', title: t('Клейма и вдовици', 'Marks and widows'), text: t('В много европейски градове цеховете регистрират майсторски клейма, а вдовиците на майстори често получават право да продължат работилницата. Правилата се различават силно според града и времето.', 'In many European towns guilds registered makers’ marks, and masters’ widows were often allowed to continue the workshop. The rules varied greatly by town and period.') },
      choices: [
        { t: t('Агнес иска клеймото на мъжа си.', 'Agnes asks for her husband’s mark.'), to: 'order', v: { eye: 1 }, flag: 'agnesOldMark' },
        { t: t('Агнес иска свое.', 'Agnes asks for her own.'), to: 'order', v: { memory: 1 }, flag: 'agnesOwnMark' }
      ]
    },
    order: {
      type: 'challenge', game: 'order', title: t('Ножът тръгва от много ръце', 'A knife passes through many hands'),
      intro: t('В градовете с развито ножарство работата се дели между специалисти. Подреди пътя на ножа.', 'In the great cutlery towns the work was divided among specialists. Put the knife’s journey in order.'),
      config: { steps: [t('Ковачът изковава острието', 'The bladesmith forges the blade'), t('Закалява и отвръща', 'It is hardened and tempered'), t('Точиларят шлайфа на воден камък', 'The grinder works it on a water-driven stone'), t('Дръжкарят поставя чирените', 'The hafter fits the handle'), t('Ножарят сглобява и продава', 'The cutler finishes and sells it')] },
      after: t('Опростен модел: в Шефилд, Золинген и Тиер разделението на труда е документирано, но подробностите се различават.', 'A simplified model: division of labour is documented in Sheffield, Solingen and Thiers, but the details differ.'),
      next: 'check'
    },
    check: {
      type: 'check', title: t('Клеймото', 'The mark'),
      q: t('За какво основно служи регистрираното майсторско клеймо?', 'What was a registered maker’s mark mainly for?'),
      options: [t('За украса', 'Decoration'), t('За проследяване на качеството и отговорността', 'Tracing quality and responsibility'), t('За датиране на ножа до месец', 'Dating the knife to the month')],
      a: 1, why: t('Клеймото прави майстора отговорен и защитава купувача, но и репутацията на града.', 'The mark makes the maker accountable and protects the buyer as well as the town’s reputation.'),
      next: 'end'
    },
    end: {
      type: 'end', title: t('Три искри', 'Three sparks'),
      text: [t('Калоян ти показва как се набива клеймо: един удар, без колебание. „Втори удар няма“, казва. „Затова човек трябва да знае чие име слага.“',
        'Kaloyan shows you how a mark is struck: one blow, no hesitation. “There is no second blow,” he says. “So you had better know whose name you are putting down.”')],
      variants: [
        { flag: 'learnedForge', text: t('На тръгване ти дава парче стомана. „За дванайсетото“, казва. За чекмеджетата не е чул от теб.', 'As you leave he gives you a bar of steel. “For the twelfth,” he says. You never mentioned the drawers.') },
        { flag: 'readLedger', text: t('Снимката на реда от 1911 е в телефона ти. Гледаш я на всеки светофар.', 'The photograph of the 1911 entry is on your phone. You look at it at every red light.') }
      ]
    }
  }
}
