import { t } from '../tr.js'

export default {
  id: 'ch08', n: 8, img: 'images/ch8', start: 'sakai', reward: 'gyuto',
  title: t('Затворени очи', 'Closed Eyes'),
  era: t('Япония', 'Japan'),
  period: t('около 1200 – 1900 г.', 'c. 1200 – 1900 CE'),
  scenes: {
    sakai: {
      type: 'story', title: t('Хана', 'Hana'),
      text: [
        t('Хана Моримото точи ножове в Сакаи като майка си и дядо си. Дошла е в Габрово за фестивал и е останала в ножарницата на Калоян вече трети ден. „Тук никой не бърза“, казва. „Приятно е.“',
          'Hana Morimoto sharpens knives in Sakai, as her mother and grandfather did. She came to Gabrovo for a festival and has now spent three days in Kaloyan’s workshop. “Nobody hurries here,” she says. “It’s pleasant.”'),
        t('Показваш ѝ осмото чекмедже: плосък воден камък с вдлъбнатина, а до него бележка: „Не гледай. Гледането пречи.“ Хана се засмива от изненада. После спира да се смее.',
          'You show her the eighth drawer: a flat waterstone with a hollow worn in it, and beside it a note: “Don’t look. Looking gets in the way.” Hana laughs in surprise. Then she stops laughing.')
      ],
      find: ['waterstone'],
      choices: [
        { t: t('Четеш ѝ на глас една от приказките.', 'Read her one of the tales aloud.'), to: 'aloud', v: { eye: 1 } },
        { t: t('Молиш я да те научи да точиш.', 'Ask her to teach you to sharpen.'), to: 'stone', v: { hand: 2 } }
      ]
    },
    aloud: {
      type: 'story', title: t('Липсващият стол', 'The missing chair'),
      text: [
        t('Ти превеждаш, тя слуша. Кремъкът звъни. Водата вика. Мирише на топъл мед. Желязото е студено като нощен пясък. По средата Хана вдига ръка.',
          'You translate, she listens. The flint rings. The water shouts. The air smells of warm honey. The iron is as cold as night sand. Halfway through, Hana raises her hand.'),
        t('„Какъв цвят е желязото в тези истории?“, пита тя.', '“What colour is the iron in these stories?” she asks.')
      ],
      choices: [
        { t: t('„Няма цветове. В нито една.“', '“There are no colours. In any of them.”'), to: 'blind', v: { eye: 2 }, need: { eye: 4 }, locked: t('Нужно е Око 4', 'Requires Eye 4'), flag: 'sawBlindness' },
        { t: t('Прелистваш мълчаливо. Не знаеш какво да отговориш.', 'You leaf through in silence. You do not know what to answer.'), to: 'stone', v: { memory: 1 } }
      ]
    },
    blind: {
      type: 'story', title: t('Който разказва', 'The one who tells'),
      text: [
        t('Произнасяш го и стаята се пренарежда. Звън, мирис, топлина, тежест. Никъде червено, никъде блясък. Тези приказки ги разказва човек, който не вижда. А ги пише друг, с млад и равен почерк.',
          'You say it, and the room rearranges itself. Ringing, smell, warmth, weight. Nowhere red, nowhere a gleam. These tales are told by someone who cannot see. And written down by someone else, in a young, even hand.'),
        t('„Огънят взема очите“, казва тихо Хана. „При нас има стари майстори, които са гледали в него твърде дълго.“',
          '“Fire takes the eyes,” says Hana softly. “We too have old masters who looked into it for too long.”')
      ],
      info: { kind: 'fact', title: t('Катаракта от топлина', 'Heat cataract'), text: t('Дългогодишното излагане на инфрачервено лъчение от нажежен метал и стъкло е свързано с катаракта при стъклари и работници на пещи. Затова днес се работи със специални очила.', 'Long exposure to infrared radiation from glowing metal and glass is linked to cataracts among glassblowers and furnace workers. That is why special eyewear is used today.') },
      next: 'stone'
    },
    stone: {
      type: 'story', title: t('Как се слуша камък', 'How to listen to a stone'),
      text: [t('„Затвори очи“, казва Хана и слага ръцете ти върху ножа. Камъкът шепне. Когато ъгълът е верен, шепотът е равен. Когато се отклониш, той се накъсва като изречение с грешка. „Чуваш ли? Това не съм го измислила аз. Това камъкът го говори от векове.“',
        '“Close your eyes,” says Hana, and places your hands on the knife. The stone whispers. When the angle is right, the whisper is even. When you stray, it breaks up like a sentence with a mistake in it. “Do you hear? I didn’t invent this. The stone has been saying it for centuries.”')],
      next: 'echo'
    },
    echo: {
      type: 'story', echo: true, title: t('Приказка от тефтера: Последният меч', 'A tale from the notebook: The Last Sword'),
      text: [
        t('Указът дошъл с пощальона. Вече никой не бива да носи меч. Старият ковач го прочел два пъти, сгънал го и седнал на прага. В ковачницата било тихо за пръв път от шест поколения.',
          'The edict came with the postman. No one may carry a sword any more. The old smith read it twice, folded it and sat down on the threshold. In the forge it was quiet for the first time in six generations.'),
        t('Чул съседката да кълца ряпа. Чук, чук, хрус. Ножът ѝ бил тъп, чувало се отдалече. Ковачът станал. „Дай го“, рекъл. И огънят пак задишал.',
          'He heard his neighbour chopping radish. Tock, tock, crunch. Her knife was dull, you could hear it from afar. The smith got up. “Give it here,” he said. And the fire began to breathe again.')
      ],
      info: { kind: 'fact', title: t('Указът Хайторей, 1876', 'The Haitōrei Edict, 1876'), text: t('Забраната за носене на мечове на обществени места отнема голяма част от поминъка на мечарите. Част от тях се насочват към кухненски ножове, инструменти и бръсначи.', 'The ban on wearing swords in public removed much of the swordsmiths’ livelihood. Some turned to kitchen knives, tools and razors.') },
      find: ['tamahagane'],
      choices: [
        { t: t('Кове кухненския нож с цялото тържество на меча.', 'He forges the kitchen knife with all the ceremony of a sword.'), to: 'angle', v: { memory: 1 } },
        { t: t('Забравя меча и слуша дъската.', 'He forgets the sword and listens to the board.'), to: 'angle', v: { eye: 1 } }
      ]
    },
    angle: {
      type: 'challenge', game: 'angle', title: t('Постоянният ъгъл', 'The constant angle'),
      intro: t('Двустранен японски готварски нож. Намери подходящ ъгъл на заточване за едната страна.', 'A double-bevel Japanese kitchen knife. Find a suitable sharpening angle for one side.'),
      config: { mode: 'stone', min: 4, max: 40, target: 15, tol: 2.5, start: 31 },
      after: t('Често се работи с около 12–17° на страна при твърди кухненски ножове и 20–25° при ножове за груба работа. Това са практически ориентири, не закон.', 'Around 12–17° per side is common for hard kitchen knives and 20–25° for rough-use knives. These are working guidelines, not law.'),
      next: 'check'
    },
    check: {
      type: 'check', title: t('Сан-май', 'San-mai'),
      q: t('Какво означава „сан-май“ при японските ножове?', 'What does “san-mai” mean in Japanese knives?'),
      options: [t('Три слоя: твърда сърцевина между по-меки страни', 'Three layers: a hard core between softer sides'), t('Три пъти заточен', 'Sharpened three times'), t('Име на град', 'The name of a town')],
      a: 0, why: t('Твърдата сърцевина образува ръба, а по-меките страни я пазят и улесняват точенето.', 'The hard core forms the edge; the softer sides protect it and make sharpening easier.'),
      next: 'end'
    },
    end: {
      type: 'end', title: t('Вдлъбнатината', 'The hollow'),
      text: [t('Хана връща камъка в чекмеджето и прокарва палец по вдлъбнатината. „Това е работа на два чифта ръце“, казва тя. „Едните натискат отдясно, другите отляво. Точили са заедно. Единият е учил другия.“',
        'Hana returns the stone to the drawer and runs her thumb along the hollow. “This is the work of two pairs of hands,” she says. “One presses from the right, the other from the left. They sharpened together. One was teaching the other.”')],
      variants: [{ flag: 'sawBlindness', text: t('Вече знаеш кой кого. И че уроците са вървели в двете посоки: той ѝ е давал слуха си, тя му е давала очите си.', 'You know now who taught whom. And that the lessons ran both ways: he lent her his ears, and she lent him her eyes.') }]
    }
  }
}
