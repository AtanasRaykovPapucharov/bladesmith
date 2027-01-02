import { t } from '../tr.js'

export const endings = {
  names: {
    title: t('Двете имена', 'The Two Names'), img: 'images/ch10',
    text: [
      t('Табелката в музея е къса: „Велко Каменаров (1868–1926) и Неда Каменарова (1894–1951). Ножари.“ Ирина е отказала да махне множественото число, колкото и място да е заемало.',
        'The museum label is short: “Velko Kamenarov (1868–1926) and Neda Kamenarova (1894–1951). Cutlers.” Irina refused to drop the plural, however much room it took.'),
      t('На откриването едно момиче стои дълго пред тефтера и накрая пита уредника: „А може ли да го прочета със затворени очи?“ Баба Рада се смее с цялата си уста.',
        'At the opening a girl stands before the notebook for a long time and finally asks the attendant: “Can I read it with my eyes closed?” Rada laughs with her whole mouth.')
    ]
  },
  silence: {
    title: t('Трите искри', 'The Three Sparks'), img: 'images/ch7',
    text: [
      t('Заковаваш месинговия нит обратно. Писмото остава там, където го е сложила тя. Знаете го четирима и това стига, за да не се загуби.',
        'You rivet the brass pin back in place. The letter stays where she put it. Four of you know, and that is enough for it not to be lost.'),
      t('Понякога идват изследователи и питат за изчезналия майстор. Водиш ги при меха и им казваш да седнат и да слушат. Двама досега са разбрали сами.',
        'Sometimes researchers come and ask about the vanished master. You take them to the bellows and tell them to sit and listen. So far two have understood on their own.')
    ]
  },
  own: {
    title: t('Четвъртата искра', 'The Fourth Spark'), img: 'images/ch12',
    text: [
      t('Ударът е един. На стоманата остава знак, който никой още не познава. Слагаш ножа в дванайсетото чекмедже и веднага го вадиш. Ножовете не са за чекмеджета.',
        'A single blow. On the steel remains a mark nobody knows yet. You put the knife in the twelfth drawer and take it straight out again. Knives are not for drawers.'),
      t('До пролетта работилницата има трима чираци. На вратата няма табела. Има въпрос, изписан с тебешир: „Кой ще работи тук?“',
        'By spring the workshop has three apprentices. There is no sign on the door. There is a question, written in chalk: “Who will work here?”')
    ]
  },
  legend: {
    title: t('Изчезналият майстор', 'The Vanished Master'), img: 'images/workshop',
    text: [
      t('Залата ръкопляска. Чукчето пада на сума, с която къщата ще стои още сто години. Купувачът от Цюрих пита шепнешком какво според теб е станало с Велко.',
        'The room applauds. The hammer falls at a sum that will keep the house standing for another hundred years. The buyer from Zurich asks in a whisper what you think became of Velko.'),
      t('„Излязъл за вода“, казваш. Вечерта баба Рада не отваря. Пред портата ти стои кесия с боб и бележка: „Ти поне знаеш.“ На тезгяха, един-единствен, е останал твоят нож без знак.',
        '“He went out for water,” you say. That evening Rada does not answer the door. At your gate there is a bag of beans and a note: “You, at least, know.” On the bench, alone, lies your knife without a mark.')
    ]
  }
}
/** Closing lines that depend on earlier choices: `also` and `not` test further flags, `notEnding` skips one ending. */
export const epilogueNotes = [
  { flag: 'boughtBack', notEnding: 'legend', text: t('Третото чекмедже си е на мястото. Малко е по-скъпо от другите и малко по-обичано.', 'The third drawer is back in its place. A little more expensive than the others, and a little more loved.') },
  { flag: 'soldDrawer', not: 'boughtBack', notEnding: 'legend', text: t('Третото място в шкафа остава празно. Понякога слагаш там ключовете си, за да не зее.', 'The third place in the cabinet stays empty. Sometimes you leave your keys there, so that it does not gape.') },
  { flag: 'reported', text: t('Извитият нож от могилата вече е в музея, с карта на мястото и стрелка, сочеща изток.', 'The curved knife from the mound is in the museum now, with a map of the site and an arrow pointing east.') },
  { flag: 'stayedSilent', text: t('Дупката край реката още е там. Минаваш оттам по-рядко, отколкото би могъл човек.', 'The hole by the river is still there. You pass that way less often than one might.') },
  { flag: 'traded', also: 'toldStefan', text: t('Стефан издаде книга за ятаганите. На страница 113 за пръв път пише „тя“.', 'Stefan published a book on yatagans. On page 113, for the first time, it says “she”.') },
  { flag: 'nedaKept', text: t('Пропускът за завода виси в рамка над тезгяха. За всеки случай.', 'The works pass hangs framed above the bench. Just in case.') },
  { flag: 'nedaRefused', text: t('Фабриката затвори през деветдесетте. Ножовете на Неда още режат.', 'The factory closed in the nineties. Neda’s knives still cut.') }
]
