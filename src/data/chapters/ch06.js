import { t } from '../tr.js'

export default {
  id: 'ch06', n: 6, img: 'images/ch6', start: 'island', reward: 'seax',
  title: t('Сандъкът от блатото', 'The Chest from the Bog'),
  era: t('Викинги и Скандинавия', 'Vikings and Scandinavia'),
  period: t('около 750 – 1100 г.', 'c. 750 – 1100 CE'),
  scenes: {
    island: {
      type: 'story', title: t('Марка от Готланд', 'A Gotland postmark'),
      text: [
        t('В шестото чекмедже има плик с шведска марка от 1912 година. Адресирано до „Г-ца Н. Каменарова“. Вътре няма писмо, само рисунка на сандък с инструменти.',
          'The sixth drawer holds an envelope with a Swedish stamp from 1912, addressed to “Miss N. Kamenarova”. There is no letter inside, only a drawing of a chest full of tools.'),
        t('Ингрид Лунд, ковачка на Готланд, отговаря на писмото ти за два часа. „Прадядо ми си пишеше с вашата Неда“, пише тя. „Ела. Ще ти покажа какво значи наследство.“',
          'Ingrid Lund, a smith on Gotland, answers your message within two hours. “My great-grandfather wrote to your Neda,” she says. “Come. I’ll show you what an inheritance looks like.”'),
        t('Неда. Името най-после стои пред теб, цяло.', 'Neda. The name stands before you at last, whole.')
      ],
      next: 'chest'
    },
    chest: {
      type: 'story', title: t('Местермюр', 'Mästermyr'),
      text: [
        t('„През 1936 г. един фермер закачил с ралото верига“, разказва Ингрид. „В края на веригата имало дъбов сандък. Чукове, наковални, пили, клещи. Някой ги е изпуснал в блатото преди хиляда години.“',
          '“In 1936 a farmer’s plough caught on a chain,” says Ingrid. “At the end of the chain was an oak chest. Hammers, anvils, files, tongs. Someone lost them in the bog a thousand years ago.”'),
        t('Тя ти подава чук, направен по образеца. „Ние не знаем името му. Знаем ръката му. Има ли разлика, според теб?“',
          'She hands you a hammer made to the same pattern. “We don’t know his name. We know his hand. Is there a difference, do you think?”')
      ],
      info: { kind: 'fact', title: t('Находката от Местермюр', 'The Mästermyr find'), text: t('Сандък с над 200 предмета, предимно ковашки и дърводелски инструменти, открит на Готланд през 1936 г. Датира се около 1000 г. Ингрид и писмата са измислени.', 'A chest of over 200 objects, mostly smithing and carpentry tools, found on Gotland in 1936 and dated to around 1000 CE. Ingrid and the letters are fictional.') },
      find: ['chest', 'hammer'],
      choices: [
        { t: t('„Има. Името е дълг.“', '“There is. A name is a debt.”'), to: 'echo', v: { memory: 2 }, flag: 'nameMatters' },
        { t: t('„Ръката е достатъчна.“', '“The hand is enough.”'), to: 'echo', v: { hand: 2 }, flag: 'handMatters' }
      ]
    },
    echo: {
      type: 'story', echo: true, title: t('Приказка от тефтера: Ножът на Гудрун', 'A tale from the notebook: Gudrun’s Knife'),
      text: [
        t('Лодката стърже в камъните. Гудрун опипва колана си: ключове, гребен, нож. Ножът е малък колкото пръст и половина и е работил повече от всеки меч на борда. С него е рязала въже, риба, пъпна връв.',
          'The boat scrapes on the stones. Gudrun feels along her belt: keys, comb, knife. The knife is a finger and a half long and has worked harder than any sword aboard. With it she has cut rope, fish, a birth cord.'),
        t('Дръжката е изтрита точно там, където палецът ѝ натиска. „Направи ми същия“, казва на ковача. Той претегля ножа в длан. „Същия не мога. Мога да направя такъв, дето да стане същият след двайсет години.“',
          'The handle is worn exactly where her thumb presses. “Make me the same,” she tells the smith. He weighs the knife in his palm. “The same I cannot. I can make one that will become the same in twenty years.”')
      ],
      info: { kind: 'typical', title: t('Стомана в средата', 'Steel in the middle'), text: t('Много скандинавски ножове от епохата на викингите съчетават твърда стомана за ръба с по-меко желязо отстрани. Така скъпата стомана се пести, а острието остава жилаво.', 'Many Viking-Age Scandinavian knives combine hard steel at the edge with softer iron at the sides. This saves costly steel and keeps the blade tough.') },
      choices: [
        { t: t('Ковачът взема кош скъпа стомана, за да впечатли.', 'The smith reaches for the costly steel, to impress.'), to: 'design', v: { hand: 1 } },
        { t: t('Ковачът първо я кара да хване ножа и слуша как реже.', 'First the smith has her hold the knife, and listens to how it cuts.'), to: 'design', v: { eye: 1 } }
      ]
    },
    design: {
      type: 'challenge', game: 'design', title: t('Нож за лодката', 'A knife for the boat'),
      intro: t('Ингрид ти дава задача: малък работен нож за рибар, който ще е мокър всеки ден и ще се точи на борда.', 'Ingrid gives you a brief: a small working knife for a fisherman, wet every day and sharpened on board.'),
      config: {
        slots: [
          { label: t('Стомана', 'Steel'), options: [[t('12C27, неръждаема, лесна за точене', '12C27, stainless, easy to sharpen'), 2], [t('1095, въглеродна', '1095, carbon steel'), 0], [t('CPM S30V, износоустойчива', 'CPM S30V, wear-resistant'), 1]] },
          { label: t('Шлайф', 'Grind'), options: [[t('Скандинавски (scandi)', 'Scandi'), 2], [t('Вдлъбнат (hollow)', 'Hollow'), 0], [t('Плосък (flat)', 'Flat'), 1]] },
          { label: t('Дръжка', 'Handle'), options: [[t('Масленобрезова, заоблена', 'Oiled birch, rounded'), 2], [t('Полирана слонова кост', 'Polished ivory'), 0], [t('Микарта', 'Micarta'), 2]] }
        ], pass: 5
      },
      after: t('Добрият избор тръгва от работата, не от каталога. Най-износоустойчивата стомана е лош приятел на човек, който няма как да я наточи на борда.', 'A good choice starts from the work, not the catalogue. The most wear-resistant steel is a poor friend to someone who cannot resharpen it on board.'),
      next: 'check'
    },
    check: {
      type: 'check', title: t('Защо два метала', 'Why two metals'),
      q: t('Какво печели ножът, когато твърд стоманен ръб е заварен към меко желязно тяло?', 'What does a knife gain when a hard steel edge is welded to a soft iron body?'),
      options: [t('Твърд ръб и жилаво тяло, с по-малко скъпа стомана', 'A hard edge and a tough body, using less costly steel'), t('Защита от ръжда', 'Rust protection'), t('По-малко тегло', 'Less weight')],
      a: 0, why: t('Същата идея живее в японското сан-май и в съвременните ламинати.', 'The same idea lives on in Japanese san-mai and in modern laminates.'),
      next: 'end'
    },
    end: {
      type: 'end', title: t('Писмата на прадядото', 'The great-grandfather’s letters'),
      text: [
        t('На изпроводяк Ингрид ти подава копие от едно писмо. Почеркът е на Неда, от есента на 1912: „Баща ми е добре. Слуша. Ръцете му помнят всичко. Моля Ви, не пишете никому, че отговарям аз.“',
          'As you leave, Ingrid gives you a copy of a letter. It is in Neda’s hand, autumn 1912: “My father is well. He listens. His hands remember everything. Please tell no one that it is I who reply.”'),
        t('Есента на 1912. Една година след като Велко „изчезнал“.', 'Autumn 1912. One year after Velko “vanished”.')
      ]
    }
  }
}
