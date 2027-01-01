import { t } from '../tr.js'

export default {
  id: 'ch04', n: 4, img: 'images/ch4', start: 'riddle', reward: 'roman',
  title: t('Желязото, което пие', 'The Iron That Drinks'),
  era: t('Гърция и Рим', 'Greece and Rome'),
  period: t('около 800 г. пр. Хр. – 400 г.', 'c. 800 BCE – 400 CE'),
  scenes: {
    riddle: {
      type: 'story', title: t('Гатанка', 'A riddle'),
      text: [
        t('„Кое желязо е по-силно, след като се е уплашило?“ Това е цялата четвърта страница. В чекмеджето: римски нож с костена дръжка, пожълтяла от много ръце.',
          '“Which iron is stronger after it has been frightened?” That is the whole of the fourth page. In the drawer: a Roman knife with a bone handle, yellowed by many hands.'),
        t('Костената дръжка хлопа. Между нея и метала има нещо: тънка ивица, може би хартия. Някой е отварял ножа преди теб и го е затворил внимателно.',
          'The bone handle rattles. Between it and the metal there is something: a thin strip, perhaps paper. Someone opened this knife before you, and closed it with care.')
      ],
      choices: [
        { t: t('Разглобяваш дръжката бавно, с топлина и дървен клин.', 'Take the handle apart slowly, with warmth and a wooden wedge.'), to: 'open', v: { hand: 2 }, flag: 'openedHandle' },
        { t: t('Занасяш го на Ирина за рентген.', 'Take it to Irina for an X-ray.'), to: 'xray', v: { eye: 1, memory: 1 }, need: { flag: 'sharedNotebook' }, locked: t('Нужно е Ирина да ти има доверие', 'Irina must trust you first') },
        { t: t('Оставяш го затворен. Който го е затворил, е имал причина.', 'Leave it closed. Whoever closed it had a reason.'), to: 'echo', v: { memory: 2 }, flag: 'leftClosed' }
      ]
    },
    open: {
      type: 'story', title: t('Ивицата', 'The strip'),
      text: [t('Дръжката се плъзва с въздишка. По костта остава драскотина, дълга колкото нокът, и тя е твоя завинаги. Хартийката пази две букви с мастило: „Н. К.“ Не „В. К.“',
        'The handle slides off with a sigh. A scratch the length of a fingernail remains on the bone, and it is yours for ever. The slip of paper holds two letters in ink: “N. K.” Not “V. K.”')],
      next: 'echo'
    },
    xray: {
      type: 'story', title: t('Сянката', 'The shadow'),
      text: [t('На екрана острието свети, костта е дим. Върху скрития метал има знак, който мастилото не показва: три искри, а под тях две букви, набити ситно. „Н. К.“ Ирина изпуска въздух. „Не е Велко“, казва тя. „Кой е Н.?“',
        'On the screen the blade glows and the bone is smoke. The hidden metal bears a mark no ink shows: three sparks, and beneath them two letters punched small. “N. K.” Irina breathes out. “That’s not Velko,” she says. “Who is N.?”')],
      info: { kind: 'fact', title: t('Рентген на нож', 'X-raying a knife'), text: t('Рентгеновите снимки са стандартен неразрушителен метод в консервацията: показват форма на опашката, заварки, пукнатини и клейма под корозията.', 'Radiography is a standard non-destructive method in conservation: it reveals tang shape, welds, cracks and stamps beneath corrosion.') },
      next: 'echo'
    },
    echo: {
      type: 'story', echo: true,
      title: t('Приказка от тефтера: Водата вика', 'A tale from the notebook: The Water Shouts'),
      text: [
        t('В канабата край лагера ковачът има трима клиенти и едно ведро. Касапинът иска нож, който не се огъва. Бръснарят иска тънко. Центурионът иска да е готово вчера.',
          'In the settlement by the camp the smith has three customers and one bucket. The butcher wants a knife that will not bend. The barber wants it thin. The centurion wants it yesterday.'),
        t('Той потапя нажеженото острие и водата вика. Слепият просяк при вратата се усмихва: „Това беше стомана. Вчерашното само изсъска.“ Ковачът спира. Просякът е прав и двамата го знаят по слух.',
          'He plunges the heated blade and the water shouts. The blind beggar by the door smiles: “That was steel. Yesterday’s only hissed.” The smith stops. The beggar is right, and they both know it by ear.')
      ],
      info: { kind: 'interpretation', title: t('Омир за закаляването', 'Homer on quenching'), text: t('В „Одисея“ (IX, 391–394) ослепяването на Полифем се сравнява с нажежена брадва, която ковач потапя в студена вода „и тя силно съска“. Често го четат като едно от най-ранните описания на закаляване.', 'The Odyssey (9.391–394) compares the blinding of Polyphemus to a hot axe a smith plunges hissing into cold water. It is often read as one of the earliest descriptions of quenching.') },
      find: ['quench'],
      choices: [
        { t: t('Дава ножа веднага. Твърд е, значи е добър.', 'He hands the knife over at once. It is hard, so it is good.'), to: 'glass', v: { hand: 1 } },
        { t: t('Връща го за малко край жарта, докато замирише на топъл мед.', 'He sets it by the coals a while, until the air smells of warm honey.'), to: 'honey', v: { memory: 1 } }
      ]
    },
    glass: {
      type: 'story', echo: true, title: t('Звън на стъкло', 'The ring of glass'),
      text: [t('На третия ден касапинът се връща с две парчета. „Удари се в кост и изпя.“ Ковачът взема парчетата и мълчи. Уплашеното желязо е силно, но не е спокойно.',
        'On the third day the butcher returns with two pieces. “It hit bone and sang.” The smith takes the pieces and says nothing. Frightened iron is strong, but it is not calm.')],
      next: 'order'
    },
    honey: {
      type: 'story', echo: true, title: t('Успокоеното желязо', 'The calmed iron'),
      text: [t('Касапинът го удря в ръба на масата, за да го изпита. Острието трепва, пее ниско и остава цяло. „Какво си му направил?“ – „Първо го уплаших“, казва ковачът. „После го утеших.“',
        'The butcher knocks it against the table’s edge to test it. The blade shivers, sings low and stays whole. “What did you do to it?” “First I frightened it,” says the smith. “Then I consoled it.”')],
      next: 'order'
    },
    order: {
      type: 'challenge', game: 'order',
      title: t('Редът на нещата', 'The order of things'),
      intro: t('Подреди етапите, през които минава едно стоманено острие.', 'Put the stages of a steel blade in order.'),
      config: {
        steps: [
          t('Изковаване на формата', 'Forging the shape'),
          t('Нормализиране: бавно охлаждане на въздух', 'Normalising: slow cooling in air'),
          t('Закаляване: бързо охлаждане', 'Quenching: rapid cooling'),
          t('Отвръщане: умерено нагряване', 'Tempering: gentle reheating'),
          t('Финно шлайфане и заточване', 'Fine grinding and sharpening')
        ]
      },
      after: t('Отвръщането винаги следва закаляването. Температурите и средите зависят от конкретната стомана и се вземат от данните на производителя.', 'Tempering always follows quenching. Temperatures and media depend on the steel and come from the manufacturer’s data.'),
      next: 'check'
    },
    check: {
      type: 'check', title: t('Отговорът на гатанката', 'The answer to the riddle'),
      q: t('Какво прави отвръщането?', 'What does tempering do?'),
      options: [t('Увеличава твърдостта до максимум', 'Raises hardness to its maximum'), t('Намалява крехкостта срещу малка загуба на твърдост', 'Reduces brittleness at the cost of a little hardness'), t('Премахва ръждата', 'Removes rust')],
      a: 1,
      why: t('Закаленият мартензит е твърд, но крехък. Отвръщането снема напреженията и връща жилавост.', 'As-quenched martensite is hard but brittle. Tempering relieves stresses and restores toughness.'),
      next: 'end'
    },
    end: {
      type: 'end', title: t('Второ име', 'A second name'),
      text: [t('Баба Рада чисти боб на пейката. Питаш я небрежно дали в рода е имало име на Н. Тя не вдига глава. „Имало е. Но ти още си на четвъртото чекмедже.“',
        'Rada is shelling beans on the bench. You ask, casually, whether there was a name in the family beginning with N. She does not look up. “There was. But you’re still on the fourth drawer.”')],
      variants: [
        { flag: 'leftClosed', text: t('Ножът лежи затворен в чекмеджето. „Добре“, добавя тя. „Има хора, дето първо чупят.“ И чак тогава ти казва: „Буквите вътре са Н. К.“', 'The knife lies closed in its drawer. “Good,” she adds. “Some people break things first.” And only then does she tell you: “The letters inside are N. K.”') }
      ]
    }
  }
}
