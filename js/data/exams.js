/* Pinklish — level exams and diagnostic (original items). PK.examBank, PK.diagnostic */
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  var PK = (G.PK = G.PK || {});
  var q = function (qq, options, answer, ru, kk) { return { type: "choice", q: qq, options: options, answer: answer, explain: { ru: ru, kk: kk } }; };
  PK.examBank = PK.examBank || {};

  /* =================== A0 =================== */
  PK.examBank.A0 = {
    vocab: [
      q("\"Яблоко\" in English is…", ["apple", "orange", "banana", "bread"], "apple", "Apple — яблоко.", "Apple — алма."),
      q("\"Кітап\" / \"книга\" in English is…", ["pen", "book", "bag", "desk"], "book", "Book — книга.", "Book — кітап."),
      q("The opposite of \"big\" is…", ["tall", "long", "small", "old"], "small", "Big — большой, small — маленький.", "Big — үлкен, small — кішкентай."),
      q("Which word is a colour?", ["table", "green", "happy", "run"], "green", "Green — зелёный.", "Green — жасыл."),
      q("Your mother's mother is your…", ["aunt", "sister", "grandmother", "daughter"], "grandmother", "Grandmother — бабушка.", "Grandmother — әже."),
      q("Seven + three = …", ["nine", "ten", "eleven", "twelve"], "ten", "7 + 3 = 10 (ten).", "7 + 3 = 10 (ten)."),
      q("We drink…", ["bread", "water", "cheese", "rice"], "water", "Пьют воду — water.", "Су ішеміз — water."),
      q("\"Good morning\" is said…", ["in the morning", "at night", "in the evening", "at lunch"], "in the morning", "Good morning — доброе утро.", "Good morning — қайырлы таң."),
      q("Which is a day of the week?", ["March", "Tuesday", "Summer", "Morning"], "Tuesday", "Tuesday — вторник. March — месяц.", "Tuesday — сейсенбі. March — ай атауы."),
      q("\"Дверь\" / \"есік\" in English is…", ["window", "wall", "door", "floor"], "door", "Door — дверь.", "Door — есік."),
      q("A cat says…", ["woof", "meow", "moo", "quack"], "meow", "Кошка — meow.", "Мысық — meow."),
      q("I write with a…", ["pen", "cup", "chair", "shoe"], "pen", "Pen — ручка.", "Pen — қалам."),
      q("The opposite of \"hot\" is…", ["warm", "cold", "wet", "dry"], "cold", "Hot — горячий, cold — холодный.", "Hot — ыстық, cold — суық."),
      q("Which word means \"спасибо\"?", ["please", "sorry", "thank you", "hello"], "thank you", "Thank you — спасибо.", "Thank you — рақмет."),
      q("Your father's son is your…", ["sister", "brother", "uncle", "cousin"], "brother", "Brother — брат.", "Brother — аға/іні.")
    ],
    grammar: [
      q("I ___ a student.", ["am", "is", "are", "be"], "am", "С I используется am.", "I-мен am қолданылады."),
      q("She ___ my friend.", ["am", "is", "are", "be"], "is", "He/she/it + is.", "He/she/it + is."),
      q("They ___ at home.", ["am", "is", "are", "be"], "are", "We/you/they + are.", "We/you/they + are."),
      q("This is ___ apple.", ["a", "an", "the", "—"], "an", "Перед гласным звуком — an.", "Дауысты дыбыс алдында — an."),
      q("I have two ___.", ["cat", "cats", "cates", "a cat"], "cats", "Множественное число: +s.", "Көпше түр: +s."),
      q("___ is your name?", ["Who", "What", "Where", "How"], "What", "What is your name? — Как тебя зовут?", "What is your name? — Атың кім?"),
      q("This is Aida. ___ is a student.", ["He", "She", "It", "They"], "She", "Aida — женщина → she.", "Аида — қыз → she."),
      q("___ you from Kazakhstan?", ["Is", "Am", "Are", "Do"], "Are", "Вопрос с you: Are you…?", "You-мен сұрақ: Are you…?"),
      q("My ___ name is Dana.", ["sister", "sisters", "sister's", "sisters'"], "sister's", "Притяжательный падеж: sister's.", "Тәуелдік: sister's."),
      q("I ___ not tired.", ["am", "is", "are", "do"], "am", "I am not…", "I am not…"),
      q("These ___ my books.", ["is", "are", "am", "be"], "are", "These (мн. ч.) + are.", "These (көпше) + are."),
      q("Where ___ the bank?", ["are", "is", "am", "be"], "is", "The bank (ед. ч.) + is.", "The bank (жекеше) + is."),
      q("I ___ a sister.", ["has", "have", "am", "is"], "have", "I/you/we/they + have.", "I/you/we/they + have."),
      q("She ___ a new phone.", ["have", "has", "is", "are"], "has", "He/she/it + has.", "He/she/it + has."),
      q("It is ___ umbrella.", ["a", "an", "two", "these"], "an", "Umbrella начинается с гласного → an.", "Umbrella дауыстыдан басталады → an.")
    ],
    reading: {
      en: "Hello! My name is Aruzhan. I am eighteen. I am from Taraz. I am a student in Almaty. I have a brother. His name is Nurlan. He is ten. We have a dog. It is big and brown. I like music and books.",
      questions: [
        q("How old is Aruzhan?", ["eight", "ten", "eighteen", "eighty"], "eighteen", "«I am eighteen».", "«I am eighteen» — он сегіз жаста."),
        q("Where is she from?", ["Almaty", "Taraz", "Astana", "Aktau"], "Taraz", "«I am from Taraz».", "«I am from Taraz»."),
        q("Who is Nurlan?", ["her father", "her brother", "her friend", "her teacher"], "her brother", "«I have a brother. His name is Nurlan».", "«a brother… Nurlan» — інісі."),
        q("What colour is the dog?", ["black", "white", "brown", "grey"], "brown", "«It is big and brown».", "«big and brown» — үлкен әрі қоңыр."),
        q("What does Aruzhan like?", ["sport and films", "music and books", "cats and dogs", "tea and cake"], "music and books", "«I like music and books».", "«music and books» — музыка мен кітап.")
      ]
    },
    listening: {
      lines: [{ s: "A", en: "Hi! I'm Tom. What's your name?" }, { s: "B", en: "Hi, Tom. I'm Zarina." }, { s: "A", en: "Nice to meet you, Zarina. Where are you from?" }, { s: "B", en: "I'm from Kazakhstan. And you?" }, { s: "A", en: "I'm from England. I'm a teacher." }, { s: "B", en: "Oh, great! I'm a student." }],
      questions: [
        q("What is the girl's name?", ["Tom", "Zarina", "Dana", "Aida"], "Zarina", "«I'm Zarina».", "«I'm Zarina»."),
        q("Where is Tom from?", ["Kazakhstan", "England", "America", "Ireland"], "England", "«I'm from England».", "«I'm from England» — Англиядан."),
        q("What is Tom's job?", ["student", "doctor", "teacher", "driver"], "teacher", "«I'm a teacher».", "«I'm a teacher» — мұғалім."),
        q("Zarina is…", ["a teacher", "a student", "from England", "Tom's sister"], "a student", "«I'm a student».", "«I'm a student» — студент.")
      ]
    },
    translation: [
      { en: "I am a student.", answers: ["Я студентка.", "Я студент."], kk: ["Мен студентпін."] },
      { en: "This is my book.", answers: ["Это моя книга."], kk: ["Бұл — менің кітабым.", "Бұл менің кітабым."] },
      { en: "My name is Dana.", answers: ["Меня зовут Дана.", "Моё имя Дана."], kk: ["Менің атым Дана.", "Менің есімім Дана."] },
      { en: "The cat is white.", answers: ["Кошка белая.", "Кот белый."], kk: ["Мысық ақ.", "Мысық ақ түсті."] },
      { en: "I have a sister.", answers: ["У меня есть сестра.", "У меня сестра."], kk: ["Менің әпкем бар.", "Менің сіңлім бар."] }
    ],
    writing: { ru: "Напишите о себе: как вас зовут, сколько вам лет, откуда вы.", kk: "Өзіңіз туралы жазыңыз: атыңыз кім, неше жастасыз, қай жерденсіз.", minWords: 15 },
    speaking: ["Hello, my name is Aida.", "I am a student.", "This is my pink bag.", "Thank you very much."]
  };

  /* =================== A1 =================== */
  PK.examBank.A1 = {
    vocab: [
      q("I usually have ___ at 8 a.m.", ["breakfast", "dinner", "supper", "lunch"], "breakfast", "Breakfast — завтрак (утром).", "Breakfast — таңғы ас."),
      q("A person who works in a hospital and helps doctors is a…", ["nurse", "pilot", "cook", "farmer"], "nurse", "Nurse — медсестра.", "Nurse — мейірбике."),
      q("We buy bread at the…", ["bakery", "library", "pharmacy", "bank"], "bakery", "Bakery — пекарня.", "Bakery — наубайхана."),
      q("It's raining. Take an…", ["umbrella", "apple", "egg", "orange"], "umbrella", "Umbrella — зонт.", "Umbrella — қолшатыр."),
      q("The month after May is…", ["April", "June", "July", "March"], "June", "May → June.", "May (мамыр) → June (маусым)."),
      q("You wear ___ on your feet.", ["gloves", "shoes", "a hat", "a scarf"], "shoes", "Shoes — обувь, туфли.", "Shoes — аяқ киім."),
      q("My hair is long and ___.", ["tall", "curly", "thin", "fat"], "curly", "Curly hair — кудрявые волосы.", "Curly — бұйра."),
      q("I ___ my teeth every morning.", ["wash", "brush", "clean up", "make"], "brush", "Brush one's teeth — чистить зубы.", "Brush teeth — тіс тазалау."),
      q("The opposite of \"cheap\" is…", ["expensive", "poor", "easy", "short"], "expensive", "Cheap — дешёвый, expensive — дорогой.", "Cheap — арзан, expensive — қымбат."),
      q("Where can you borrow books?", ["at a library", "at a bakery", "at a gym", "at a bank"], "at a library", "Library — библиотека.", "Library — кітапхана."),
      q("I'm ___. Can I have a sandwich?", ["thirsty", "hungry", "tired", "sleepy"], "hungry", "Hungry — голодный.", "Hungry — аш."),
      q("My aunt's daughter is my…", ["niece", "cousin", "sister", "nephew"], "cousin", "Cousin — двоюродный брат/сестра.", "Cousin — немере туыс."),
      q("I go to university ___ bus.", ["on", "by", "in", "with"], "by", "By bus — на автобусе.", "By bus — автобуспен."),
      q("Choose the word for \"weekend\".", ["Monday and Tuesday", "Saturday and Sunday", "Friday only", "every day"], "Saturday and Sunday", "Weekend — выходные (суббота и воскресенье).", "Weekend — демалыс күндері (сенбі мен жексенбі)."),
      q("\"Кухня\" / \"ас үй\" in English is…", ["bedroom", "bathroom", "kitchen", "hall"], "kitchen", "Kitchen — кухня.", "Kitchen — ас үй.")
    ],
    grammar: [
      q("She ___ in a bank.", ["work", "works", "working", "is work"], "works", "Present Simple, he/she/it + -s.", "Present Simple, he/she/it + -s."),
      q("___ you like coffee?", ["Do", "Does", "Are", "Is"], "Do", "Вопрос с you: Do you…?", "You-мен: Do you…?"),
      q("He ___ like fish.", ["don't", "doesn't", "isn't", "not"], "doesn't", "He/she/it + doesn't.", "He/she/it + doesn't."),
      q("Look! The children ___ in the garden.", ["play", "plays", "are playing", "is playing"], "are playing", "Look! — действие сейчас → Present Continuous.", "Look! — қазір болып жатқан әрекет → Present Continuous."),
      q("There ___ two cafés near my house.", ["is", "are", "be", "has"], "are", "There are + мн. ч.", "There are + көпше."),
      q("I can ___ English.", ["speak", "speaks", "speaking", "to speak"], "speak", "После can — глагол без to.", "Can-нан кейін етістік to-сыз."),
      q("We ___ to the cinema yesterday.", ["go", "goes", "went", "gone"], "went", "Yesterday → Past Simple: go → went.", "Yesterday → Past Simple: go → went."),
      q("How ___ apples do you need?", ["much", "many", "any", "some"], "many", "Исчисляемые → how many.", "Саналатын зат → how many."),
      q("My birthday is ___ July.", ["on", "at", "in", "by"], "in", "Месяцы — in July.", "Айлар — in July."),
      q("She is ___ than her sister.", ["tall", "taller", "tallest", "more tall"], "taller", "Сравнительная степень: tall → taller.", "Салыстырмалы шырай: taller."),
      q("___ there any milk in the fridge?", ["Is", "Are", "Do", "Has"], "Is", "Milk — неисчисляемое → Is there…?", "Milk — саналмайтын → Is there…?"),
      q("I ___ never been to London.", ["have", "has", "am", "did"], "have", "I have never been… (Present Perfect).", "I have never been…"),
      q("They ___ at home last night.", ["was", "were", "are", "is"], "were", "They + were (Past Simple).", "They + were."),
      q("Don't ___ late!", ["be", "is", "are", "being"], "be", "Отрицательный императив: Don't be…", "Болымсыз бұйрық: Don't be…"),
      q("Whose bag is this? — It's ___.", ["my", "mine", "me", "I"], "mine", "Абсолютная форма: mine.", "Абсолют форма: mine.")
    ],
    reading: {
      en: "Saule is a second-year student. She lives in a dormitory with two other girls. Every morning she gets up at half past six and goes jogging in the park. Then she takes a shower and has breakfast. Her classes start at nine and finish at three. On Wednesdays she works in a bookshop for four hours. She doesn't earn much money, but she can read new books for free. At the weekend she visits her parents in a village near Almaty.",
      questions: [
        q("Where does Saule live?", ["with her parents", "in a dormitory", "in a flat alone", "in a village"], "in a dormitory", "«She lives in a dormitory».", "«in a dormitory» — жатақханада."),
        q("What does she do every morning?", ["She goes jogging.", "She works.", "She visits her parents.", "She reads in bed."], "She goes jogging.", "«goes jogging in the park».", "«goes jogging» — жүгіреді."),
        q("When does she work in the bookshop?", ["on Mondays", "on Wednesdays", "at the weekend", "every day"], "on Wednesdays", "«On Wednesdays she works in a bookshop».", "«On Wednesdays» — сәрсенбі күндері."),
        q("What is good about her job?", ["The money is good.", "She can read new books for free.", "It is near her village.", "It is only one hour."], "She can read new books for free.", "«she can read new books for free».", "«read new books for free» — жаңа кітаптарды тегін оқиды."),
        q("Where do her parents live?", ["in Almaty", "in a village near Almaty", "in the dormitory", "in Astana"], "in a village near Almaty", "«a village near Almaty».", "«a village near Almaty» — Алматы маңындағы ауыл.")
      ]
    },
    listening: {
      lines: [{ s: "A", en: "Excuse me, how much is this T-shirt?" }, { s: "B", en: "It's five thousand tenge." }, { s: "A", en: "Do you have it in blue?" }, { s: "B", en: "Yes, we do. What size are you?" }, { s: "A", en: "Medium, please." }, { s: "B", en: "Here you are. The fitting room is over there." }, { s: "A", en: "Thanks. I'll take it." }],
      questions: [
        q("What does the customer want to buy?", ["a dress", "a T-shirt", "shoes", "a bag"], "a T-shirt", "«how much is this T-shirt?»", "«this T-shirt» — футболка."),
        q("How much is it?", ["5,000 tenge", "500 tenge", "15,000 tenge", "50,000 tenge"], "5,000 tenge", "«five thousand tenge».", "«five thousand» — бес мың."),
        q("What colour does she want?", ["red", "black", "blue", "white"], "blue", "«Do you have it in blue?»", "«in blue» — көк түсті."),
        q("What size is she?", ["small", "medium", "large", "extra small"], "medium", "«Medium, please».", "«Medium» — орташа.")
      ]
    },
    translation: [
      { en: "I get up at seven o'clock.", answers: ["Я встаю в семь часов.", "Я встаю в семь."], kk: ["Мен сағат жетіде тұрамын."] },
      { en: "She doesn't like coffee.", answers: ["Она не любит кофе.", "Ей не нравится кофе."], kk: ["Ол кофені ұнатпайды.", "Оған кофе ұнамайды."] },
      { en: "There is a park near my house.", answers: ["Возле моего дома есть парк.", "Рядом с моим домом есть парк.", "Недалеко от моего дома есть парк."], kk: ["Үйімнің жанында саябақ бар."] },
      { en: "We went to the cinema yesterday.", answers: ["Вчера мы ходили в кино.", "Мы ходили в кино вчера.", "Вчера мы пошли в кино."], kk: ["Кеше біз кинотеатрға бардық.", "Біз кеше киноға бардық."] },
      { en: "Can you help me, please?", answers: ["Не могли бы вы мне помочь?", "Вы можете мне помочь, пожалуйста?", "Помоги мне, пожалуйста."], kk: ["Маған көмектесе аласыз ба?", "Маған көмектесіп жібересіз бе?"] }
    ],
    writing: { ru: "Опишите свой обычный день: когда встаёте, что делаете в университете и вечером.", kk: "Әдеттегі күніңізді сипаттаңыз: қашан тұрасыз, университетте және кешке не істейсіз.", minWords: 40 },
    speaking: ["I usually get up at seven o'clock.", "My best friend has long dark hair.", "There is a nice café near my university.", "Last weekend I visited my grandparents."]
  };
})();
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  var PK = (G.PK = G.PK || {});
  var q = function (qq, options, answer, ru, kk) { return { type: "choice", q: qq, options: options, answer: answer, explain: { ru: ru, kk: kk } }; };
  PK.examBank = PK.examBank || {};

  /* =================== A2 =================== */
  PK.examBank.A2 = {
    vocab: [
      q("I need to ___ a room at the hotel.", ["book", "take", "do", "make"], "book", "Book a room — забронировать номер.", "Book a room — бөлме брондау."),
      q("The train was ___, so we waited for an hour.", ["delayed", "early", "fast", "empty"], "delayed", "Delayed — задержанный.", "Delayed — кешіккен."),
      q("She is very ___. She always helps other people.", ["kind", "lazy", "rude", "boring"], "kind", "Kind — добрый.", "Kind — мейірімді."),
      q("Can you ___ me your pen? I'll give it back.", ["borrow", "lend", "rent", "keep"], "lend", "Lend — одалживать кому-то; borrow — брать в долг.", "Lend — біреуге қарызға беру; borrow — қарызға алу."),
      q("I have a ___. My head hurts.", ["headache", "toothache", "cold", "backache"], "headache", "Headache — головная боль.", "Headache — бас ауруы."),
      q("We ___ a great time at the party.", ["did", "had", "made", "took"], "had", "Have a great time — отлично провести время.", "Have a great time — уақытты керемет өткізу."),
      q("The museum is ___ the bank and the post office.", ["between", "among", "behind of", "next"], "between", "Between — между (двумя).", "Between — екеуінің арасында."),
      q("Turn ___ the light, please. It's dark.", ["on", "off", "up", "in"], "on", "Turn on — включить.", "Turn on — қосу."),
      q("I'm ___ in history. I read a lot about it.", ["interested", "interesting", "bored", "tired"], "interested", "Interested in — интересоваться чем-то.", "Interested in — қызығу."),
      q("A ___ is a person who travels to see places.", ["tourist", "guide", "driver", "waiter"], "tourist", "Tourist — турист.", "Tourist — турист, саяхатшы."),
      q("Please ___ this form and sign it.", ["fill in", "fill on", "put in", "make up"], "fill in", "Fill in a form — заполнить бланк.", "Fill in — толтыру."),
      q("My flat is on the fifth ___.", ["floor", "ground", "stair", "level up"], "floor", "Floor — этаж.", "Floor — қабат."),
      q("I can't ___ that dress. It's too expensive.", ["afford", "spend", "pay", "cost"], "afford", "Can't afford — не могу себе позволить.", "Can't afford — қалтам көтермейді."),
      q("He ___ his exam, so he has to take it again.", ["failed", "passed", "won", "lost"], "failed", "Fail an exam — провалить экзамен.", "Fail — емтиханнан құлау."),
      q("The weather ___ says it will snow tomorrow.", ["forecast", "news", "report card", "program"], "forecast", "Weather forecast — прогноз погоды.", "Weather forecast — ауа райы болжамы.")
    ],
    grammar: [
      q("I ___ TV when the phone rang.", ["watched", "was watching", "am watching", "watch"], "was watching", "Длительное действие прервано → Past Continuous.", "Үзілген ұзақ әрекет → Past Continuous."),
      q("Have you ever ___ sushi?", ["eat", "ate", "eaten", "eating"], "eaten", "Present Perfect: have + V3 (eaten).", "Present Perfect: have + V3."),
      q("This is the ___ film I've ever seen.", ["good", "better", "best", "most good"], "best", "Превосходная степень: good → best.", "Асырмалы шырай: best."),
      q("We're going ___ our grandparents next week.", ["visit", "to visit", "visiting", "visited"], "to visit", "Be going to + V — планы.", "Be going to + V — жоспар."),
      q("You ___ wear a uniform at work. It's a rule.", ["must", "can", "might", "would"], "must", "Must — обязанность.", "Must — міндет."),
      q("If it ___ tomorrow, we will stay at home.", ["rains", "will rain", "rained", "rain"], "rains", "First conditional: If + Present Simple.", "Бірінші шартты сөйлем: If + Present Simple."),
      q("She has lived here ___ 2019.", ["for", "since", "from", "ago"], "since", "Since + момент времени.", "Since + уақыт нүктесі."),
      q("I haven't finished my homework ___.", ["already", "yet", "just", "ever"], "yet", "Yet — в отрицаниях в конце.", "Yet — болымсыз сөйлем соңында."),
      q("There isn't ___ sugar left.", ["some", "any", "many", "a"], "any", "В отрицании — any.", "Болымсызда — any."),
      q("The book ___ by a famous writer.", ["wrote", "was written", "is writing", "has write"], "was written", "Пассив в прошлом: was + V3.", "Өткен шақтағы ырықсыз етіс: was + V3."),
      q("He asked me ___ I was from.", ["what", "where", "who", "which"], "where", "Where I was from — откуда я.", "Where — қайдан."),
      q("I'm not as tall ___ my brother.", ["than", "as", "like", "so"], "as", "As … as — такой же, как.", "As … as — сияқты."),
      q("You ___ see a doctor. You look ill.", ["should", "mustn't", "needn't", "can't"], "should", "Should — совет.", "Should — кеңес."),
      q("I ___ to music when I was a child.", ["used to listen", "use to listen", "used listen", "was listen"], "used to listen", "Used to + V — привычка в прошлом.", "Used to + V — өткендегі әдет."),
      q("We arrived ___ the airport at 6 p.m.", ["to", "at", "in", "on"], "at", "Arrive at (место, пункт) — прибыть в.", "Arrive at — нақты орынға келу.")
    ],
    reading: {
      en: "Last summer Malika worked as a waitress in a seaside café in Aktau. It was her first job, and at the beginning it was really hard. She had to stand for eight hours a day and remember long orders. Some customers were impatient, and once she dropped a tray of glasses. However, her manager was patient and taught her many useful things. By August she was much faster and more confident. She also practised English every day because many tourists came from abroad. With the money she earned, Malika bought a laptop for her studies. She says the job taught her to be responsible and polite even when she was tired.",
      questions: [
        q("Where did Malika work?", ["in a hotel in Almaty", "in a seaside café in Aktau", "in a shop in Astana", "in a restaurant abroad"], "in a seaside café in Aktau", "«a seaside café in Aktau».", "«a seaside café in Aktau» — Ақтаудағы теңіз жағасындағы кафе."),
        q("Why was the job hard at first?", ["The pay was low.", "She had to stand long hours and remember orders.", "The café was far.", "She didn't speak Kazakh."], "She had to stand long hours and remember orders.", "Восемь часов на ногах и длинные заказы.", "Сегіз сағат тік тұру және ұзақ тапсырыстар."),
        q("Who helped her?", ["a customer", "her mother", "her manager", "a tourist"], "her manager", "«her manager was patient and taught her».", "«her manager» — менеджері."),
        q("How did she practise English?", ["with tourists", "at university", "online", "with her manager"], "with tourists", "Много туристов из-за рубежа.", "Шетелден көп турист келді."),
        q("What did she buy with her money?", ["a phone", "a laptop", "a dress", "plane tickets"], "a laptop", "«bought a laptop for her studies».", "«a laptop» — ноутбук.")
      ]
    },
    listening: {
      lines: [{ s: "A", en: "Hi, I'd like to make an appointment with Dr Seitkali." }, { s: "B", en: "Of course. What's the problem?" }, { s: "A", en: "I've had a sore throat and a high temperature since Monday." }, { s: "B", en: "I see. The doctor is free tomorrow at ten fifteen or on Friday at two." }, { s: "A", en: "Tomorrow, please. The sooner the better." }, { s: "B", en: "Fine. Please bring your ID card and come ten minutes early." }],
      questions: [
        q("Why does the woman call?", ["to cancel an appointment", "to make an appointment", "to ask about prices", "to talk to a friend"], "to make an appointment", "«I'd like to make an appointment».", "«make an appointment» — қабылдауға жазылу."),
        q("What is wrong with her?", ["a headache", "a sore throat and a temperature", "a broken arm", "a toothache"], "a sore throat and a temperature", "«a sore throat and a high temperature».", "Тамағы ауырып, қызуы көтерілген."),
        q("When is her appointment?", ["tomorrow at 10:15", "Friday at 2:00", "today at 10:00", "Monday at 2:15"], "tomorrow at 10:15", "Она выбирает «Tomorrow» — в 10:15.", "«Tomorrow» — 10:15-те."),
        q("What should she bring?", ["money", "her ID card", "a photo", "her medicine"], "her ID card", "«bring your ID card».", "«ID card» — жеке куәлік.")
      ]
    },
    translation: [
      { en: "I have never been to London.", answers: ["Я никогда не была в Лондоне.", "Я никогда не был в Лондоне."], kk: ["Мен Лондонда ешқашан болған емеспін.", "Мен ешқашан Лондонда болмаппын."] },
      { en: "We were having dinner when you called.", answers: ["Мы ужинали, когда ты позвонил.", "Когда ты позвонила, мы ужинали.", "Мы ужинали, когда вы позвонили."], kk: ["Сен қоңырау шалғанда, біз кешкі ас ішіп отырдық."] },
      { en: "This dress is cheaper than that one.", answers: ["Это платье дешевле, чем то.", "Это платье дешевле того."], kk: ["Бұл көйлек анау көйлектен арзанырақ.", "Бұл көйлек ананікінен арзан."] },
      { en: "You should drink more water.", answers: ["Тебе следует пить больше воды.", "Тебе стоит пить больше воды.", "Вам следует пить больше воды."], kk: ["Көбірек су ішкенің жөн.", "Сізге көбірек су ішу керек."] },
      { en: "If it rains, we will stay at home.", answers: ["Если пойдёт дождь, мы останемся дома.", "Если будет дождь, мы останемся дома."], kk: ["Жаңбыр жауса, біз үйде қаламыз."] }
    ],
    writing: { ru: "Напишите письмо подруге о своей последней поездке: куда ездили, что видели, что понравилось.", kk: "Құрбыңызға соңғы саяхатыңыз туралы хат жазыңыз: қайда бардыңыз, не көрдіңіз, не ұнады.", minWords: 60 },
    speaking: ["I have been learning English for three years.", "Last summer we travelled to the mountains.", "If I have time, I will call you tonight.", "This café is cheaper than the one near the station."]
  };

  /* =================== B1 =================== */
  PK.examBank.B1 = {
    vocab: [
      q("She ___ a lot of progress in English this year.", ["has made", "has done", "has taken", "has got"], "has made", "Make progress — делать успехи.", "Make progress — ілгерілеу."),
      q("I can't ___ up with all these changes.", ["keep", "put", "take", "make"], "keep", "Keep up with — поспевать за.", "Keep up with — қалыспау."),
      q("The concert was ___ because of the storm.", ["called off", "called up", "put on", "set up"], "called off", "Call off — отменить.", "Call off — тоқтату, болдырмау."),
      q("He's very ___; he never tells lies.", ["honest", "generous", "jealous", "selfish"], "honest", "Honest — честный.", "Honest — адал."),
      q("Could you ___ me a favour?", ["do", "make", "give", "take"], "do", "Do someone a favour — оказать услугу.", "Do a favour — көмек көрсету."),
      q("The company wants to ___ its prices next year.", ["raise", "rise", "grow", "arise"], "raise", "Raise (переходный) — поднимать что-то.", "Raise — бір нәрсені көтеру."),
      q("I'm looking ___ to the holidays.", ["forward", "after", "for", "up"], "forward", "Look forward to — с нетерпением ждать.", "Look forward to — асыға күту."),
      q("It was a difficult ___, but I chose the job in Astana.", ["decision", "choice of", "result", "reason"], "decision", "Difficult decision — трудное решение.", "Decision — шешім."),
      q("Students must ___ their essays by Friday.", ["hand in", "hand out", "give up", "take off"], "hand in", "Hand in — сдать работу.", "Hand in — тапсыру."),
      q("Please ___ your phone off during the exam.", ["switch", "put", "close", "shut"], "switch", "Switch off — выключить.", "Switch off — өшіру."),
      q("The meeting has been ___ until next Monday.", ["put off", "put up", "put on", "put out"], "put off", "Put off — отложить.", "Put off — кейінге қалдыру."),
      q("She was ___ to hear that she had won the prize.", ["delighted", "disappointed", "annoyed", "bored"], "delighted", "Delighted — очень рада.", "Delighted — қатты қуанды."),
      q("I'd like to ___ an account at this bank.", ["open", "start", "begin", "do"], "open", "Open an account — открыть счёт.", "Open an account — шот ашу."),
      q("Many young people ___ their free time online.", ["spend", "pass", "waste of", "use up of"], "spend", "Spend time — проводить время.", "Spend time — уақыт өткізу."),
      q("The bus was so ___ that I couldn't sit down.", ["crowded", "empty", "quiet", "comfortable"], "crowded", "Crowded — переполненный.", "Crowded — адамға толы.")
    ],
    grammar: [
      q("I ___ English for six years.", ["have been learning", "am learning", "learn", "was learning"], "have been learning", "Действие длится до сих пор → Present Perfect Continuous.", "Әлі жалғасып жатқан әрекет → Present Perfect Continuous."),
      q("If I ___ more money, I would travel around the world.", ["had", "have", "would have", "will have"], "had", "Second conditional: If + Past Simple.", "Екінші шартты сөйлем: If + Past Simple."),
      q("When I arrived, the film ___.", ["had already started", "already started", "has already started", "starts"], "had already started", "Раньше другого действия в прошлом → Past Perfect.", "Өткендегі басқа әрекеттен бұрын → Past Perfect."),
      q("She told me that she ___ tired.", ["was", "is", "will be", "be"], "was", "Косвенная речь: is → was.", "Төл сөз → төлеу сөз: is → was."),
      q("The bridge ___ next year.", ["will be built", "will build", "is building", "builds"], "will be built", "Пассив в будущем: will be + V3.", "Келер шақ ырықсыз етіс: will be + V3."),
      q("I'm used to ___ up early.", ["getting", "get", "got", "have got"], "getting", "Be used to + V-ing — привыкнуть.", "Be used to + V-ing — үйреніп қалу."),
      q("That's the woman ___ son is a famous singer.", ["whose", "who", "which", "whom"], "whose", "Whose — чей.", "Whose — кімнің."),
      q("You ___ have told me earlier! Now it's too late.", ["should", "must", "can", "will"], "should", "Should have + V3 — упрёк: следовало бы.", "Should have + V3 — өкініш, сөгіс."),
      q("I'd rather ___ at home tonight.", ["stay", "to stay", "staying", "stayed"], "stay", "Would rather + V без to.", "Would rather + to-сыз етістік."),
      q("Unless you hurry, you ___ the train.", ["will miss", "miss", "missed", "would miss"], "will miss", "Unless = if not → First conditional.", "Unless = if not → бірінші шартты."),
      q("He suggested ___ a taxi.", ["taking", "to take", "take", "took"], "taking", "Suggest + V-ing.", "Suggest + V-ing."),
      q("It's the first time I ___ a plane.", ["have taken", "took", "take", "am taking"], "have taken", "It's the first time + Present Perfect.", "It's the first time + Present Perfect."),
      q("Neither Aida ___ Dana came to the party.", ["nor", "or", "and", "but"], "nor", "Neither … nor — ни … ни.", "Neither … nor — не … не."),
      q("She asked me if I ___ help her.", ["could", "can", "will", "may to"], "could", "Косвенный вопрос: can → could.", "Жанама сұрақ: can → could."),
      q("By the time we got there, all the tickets ___.", ["had been sold", "were selling", "have sold", "sold"], "had been sold", "Past Perfect Passive.", "Past Perfect ырықсыз етіс.")
    ],
    reading: {
      en: "Many students believe that the best way to learn a language is to live in the country where it is spoken. While this certainly helps, it is not the only way. In fact, some people who have spent years abroad still make basic mistakes, because they rarely leave their own community. On the other hand, many learners at home reach a high level by creating their own \"language environment\". They watch films without subtitles, follow podcasts, write a diary in English and find conversation partners online. The key factor seems to be not where you are, but how much real contact with the language you have every day. Motivation also plays an important role: those who have a clear goal, such as an exam or a job, usually progress faster.",
      questions: [
        q("What is the main idea of the text?", ["You must live abroad to learn a language.", "Daily contact with the language matters more than location.", "Podcasts are the best way to learn.", "Exams are not useful."], "Daily contact with the language matters more than location.", "«not where you are, but how much real contact…».", "Орын емес, күнделікті байланыс маңызды."),
        q("Why do some people abroad still make basic mistakes?", ["They are lazy.", "They rarely leave their own community.", "They don't watch films.", "Their teachers are bad."], "They rarely leave their own community.", "«they rarely leave their own community».", "Өз ортасынан сирек шығады."),
        q("What does \"language environment\" mean here?", ["a classroom", "a set of daily activities in the language", "a foreign city", "a school club"], "a set of daily activities in the language", "Фильмы, подкасты, дневник, собеседники — языковая среда.", "Фильм, подкаст, күнделік — тілдік орта."),
        q("Which activity is NOT mentioned?", ["writing a diary", "watching films without subtitles", "reading newspapers aloud", "finding partners online"], "reading newspapers aloud", "Чтение газет вслух не упоминается.", "Газетті дауыстап оқу айтылмаған."),
        q("Who usually progresses faster?", ["people with a clear goal", "people who live abroad", "younger students", "people who study alone"], "people with a clear goal", "«those who have a clear goal… progress faster».", "Нақты мақсаты барлар тезірек дамиды.")
      ]
    },
    listening: {
      lines: [{ s: null, en: "Good afternoon and welcome to the city library. Before we start the tour, a few important points." }, { s: null, en: "The library is open from nine a.m. to eight p.m. on weekdays and until five on Saturdays. It is closed on Sundays." }, { s: null, en: "You can borrow up to five books for three weeks. If you return a book late, you will have to pay a small fine." }, { s: null, en: "The quiet reading room is on the second floor, and group study rooms can be booked online." }, { s: null, en: "Finally, please remember that food is not allowed anywhere in the building, although you can bring water in a closed bottle." }],
      questions: [
        q("When is the library closed?", ["on Saturdays", "on Sundays", "on Mondays", "every evening"], "on Sundays", "«It is closed on Sundays».", "«closed on Sundays» — жексенбіде жабық."),
        q("How many books can you borrow?", ["three", "five", "seven", "ten"], "five", "«up to five books».", "«up to five books» — бес кітапқа дейін."),
        q("Where is the quiet reading room?", ["on the ground floor", "on the first floor", "on the second floor", "in the basement"], "on the second floor", "«on the second floor».", "«on the second floor» — екінші қабатта."),
        q("What can you bring into the building?", ["sandwiches", "coffee", "water in a closed bottle", "fruit"], "water in a closed bottle", "Еда запрещена, вода в закрытой бутылке — можно.", "Тамаққа болмайды, жабық бөтелкедегі суға болады.")
      ]
    },
    translation: [
      { en: "I have been learning English for six years.", answers: ["Я учу английский уже шесть лет.", "Я изучаю английский язык шесть лет.", "Я учу английский шесть лет."], kk: ["Мен ағылшын тілін алты жылдан бері оқып келемін.", "Ағылшын тілін алты жыл бойы үйреніп келемін."] },
      { en: "If I had more time, I would read more books.", answers: ["Если бы у меня было больше времени, я бы читала больше книг.", "Будь у меня больше времени, я бы читал больше книг.", "Если бы у меня было больше времени, я бы читал больше книг."], kk: ["Уақытым көбірек болса, көбірек кітап оқыр едім."] },
      { en: "The museum was built in 1990.", answers: ["Музей был построен в 1990 году.", "Музей построили в 1990 году."], kk: ["Мұражай 1990 жылы салынған.", "Мұражай 1990 жылы салынды."] },
      { en: "She said that she was tired.", answers: ["Она сказала, что устала.", "Она сказала, что она устала."], kk: ["Ол шаршағанын айтты.", "Ол шаршадым деді."] },
      { en: "I'm looking forward to seeing you.", answers: ["С нетерпением жду встречи с тобой.", "С нетерпением жду встречи с вами.", "Жду не дождусь нашей встречи."], kk: ["Сізбен кездесуді асыға күтемін.", "Сені көруді асыға күтемін."] }
    ],
    writing: { ru: "Напишите эссе: «Можно ли выучить язык, не выезжая за границу?» Приведите аргументы и свой пример.", kk: "Эссе жазыңыз: «Шетелге шықпай тіл үйренуге бола ма?» Дәлелдер мен өз мысалыңызды келтіріңіз.", minWords: 90 },
    speaking: ["I have been studying translation for two years.", "If I had more free time, I would learn Korean.", "The library is closed on Sundays, so let's go on Saturday.", "She told me that the meeting had been put off."]
  };
})();
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  var PK = (G.PK = G.PK || {});
  var q = function (qq, options, answer, ru, kk) { return { type: "choice", q: qq, options: options, answer: answer, explain: { ru: ru, kk: kk } }; };
  PK.examBank = PK.examBank || {};

  /* =================== B2 =================== */
  PK.examBank.B2 = {
    vocab: [
      q("The new policy had a significant ___ on small businesses.", ["impact", "affect", "effort", "influence to"], "impact", "Have an impact on — оказывать влияние на.", "Have an impact on — ықпал ету."),
      q("She managed to ___ a balance between work and study.", ["strike", "hit", "make up", "take on"], "strike", "Strike a balance — найти баланс.", "Strike a balance — тепе-теңдік табу."),
      q("The results were ___ with our expectations.", ["consistent", "constant", "considerate", "continuous"], "consistent", "Consistent with — соответствующий.", "Consistent with — сәйкес."),
      q("We need to ___ the problem before it gets worse.", ["tackle", "tickle", "attack on", "handle with"], "tackle", "Tackle a problem — взяться за решение проблемы.", "Tackle — мәселені шешуге кірісу."),
      q("His explanation didn't make ___ to me.", ["sense", "meaning", "logic", "reason"], "sense", "Make sense — иметь смысл.", "Make sense — мағынасы болу."),
      q("The company is ___ for a talented translator.", ["on the lookout", "on the watch", "in search", "at the look"], "on the lookout", "Be on the lookout for — искать, высматривать.", "On the lookout — іздестіру."),
      q("Prices have ___ dramatically over the past year.", ["soared", "raised", "lifted", "grown up"], "soared", "Soar — резко расти.", "Soar — күрт өсу."),
      q("I took the job ___ the low salary.", ["despite", "although", "in spite", "however"], "despite", "Despite + существительное.", "Despite + зат есім."),
      q("The lecturer ___ the importance of context.", ["emphasised", "underlined on", "pointed", "stressed on"], "emphasised", "Emphasise sth (без предлога) — подчёркивать.", "Emphasise — атап көрсету (предлогсыз)."),
      q("She has a ___ for languages.", ["flair", "flavour", "fare", "flare"], "flair", "Flair for — способность к.", "Flair for — қабілет, бейім."),
      q("The plan was ___ by the board of directors.", ["approved", "proved", "improved", "reproved"], "approved", "Approve — одобрить.", "Approve — мақұлдау."),
      q("He was ___ for the delay, so he apologised.", ["responsible", "reliable", "respectable", "responsive"], "responsible", "Responsible for — ответственный за.", "Responsible for — жауапты."),
      q("Let's ___ the details over lunch.", ["go over", "go off", "go by", "go without"], "go over", "Go over — обсудить, просмотреть.", "Go over — қарап шығу."),
      q("This translation is too ___; it sounds unnatural.", ["literal", "literary", "literate", "liberal"], "literal", "Literal — буквальный.", "Literal — сөзбе-сөз."),
      q("The project fell ___ because of lack of funding.", ["through", "apart of", "down on", "over"], "through", "Fall through — сорваться (о плане).", "Fall through — іске аспай қалу.")
    ],
    grammar: [
      q("If I ___ about the meeting, I would have come.", ["had known", "knew", "would know", "have known"], "had known", "Third conditional: If + Past Perfect.", "Үшінші шартты: If + Past Perfect."),
      q("She must ___ the train; she isn't here yet.", ["have missed", "miss", "missed", "be missed"], "have missed", "Must have + V3 — должно быть (вывод о прошлом).", "Must have + V3 — өткен туралы болжам."),
      q("I wish I ___ more time to travel.", ["had", "have", "would have", "will have"], "had", "Wish + Past Simple — сожаление о настоящем.", "Wish + Past Simple — қазіргі өкініш."),
      q("By next June, I ___ my degree.", ["will have finished", "will finish", "finish", "am finishing"], "will have finished", "Future Perfect: к определённому моменту.", "Future Perfect: белгілі бір мерзімге дейін."),
      q("The report is believed ___ several errors.", ["to contain", "containing", "contains", "contained"], "to contain", "Is believed + to V.", "Is believed + to V."),
      q("Not only ___ late, but he also forgot the documents.", ["was he", "he was", "he is", "did he was"], "was he", "Инверсия после Not only.", "Not only-ден кейін инверсия."),
      q("I'd rather you ___ anyone about it.", ["didn't tell", "don't tell", "won't tell", "not tell"], "didn't tell", "Would rather + другой субъект + Past.", "Would rather + басқа бастауыш + Past."),
      q("Hardly ___ home when it started to rain.", ["had I got", "I had got", "did I get", "I got"], "had I got", "Hardly had … when — инверсия.", "Hardly had … when — инверсия."),
      q("The more you practise, ___ you become.", ["the more confident", "more confident", "the most confident", "most confident"], "the more confident", "The more…, the more… — чем…, тем…", "The more…, the more… — неғұрлым…, соғұрлым…"),
      q("She denied ___ the money.", ["taking", "to take", "take", "to have take"], "taking", "Deny + V-ing.", "Deny + V-ing."),
      q("It's high time we ___ a decision.", ["made", "make", "will make", "have made"], "made", "It's high time + Past Simple.", "It's high time + Past Simple."),
      q("He's the person ___ I told you about.", ["whom", "whose", "which", "what"], "whom", "Whom — объектное местоимение (формально).", "Whom — толықтауыш есімдік."),
      q("Had I left earlier, I ___ the bus.", ["would have caught", "would catch", "will catch", "caught"], "would have caught", "Инверсия в третьем условном.", "Үшінші шартты сөйлемдегі инверсия."),
      q("The house needs ___.", ["painting", "to paint", "paint", "painted"], "painting", "Need + V-ing = пассивное значение.", "Need + V-ing = ырықсыз мағына."),
      q("You needn't ___ me; I'd already paid.", ["have paid", "pay", "paid", "to pay"], "have paid", "Needn't have + V3 — не нужно было (но сделал).", "Needn't have + V3 — қажет емес еді.")
    ],
    reading: {
      en: "Volunteering abroad has become increasingly popular among young people, who see it as a way to gain experience, improve their language skills and \"make a difference\". Yet the practice has attracted growing criticism. Some short-term programmes, critics argue, benefit the volunteers far more than the communities they claim to help. Unskilled volunteers may take jobs that local workers could do, and projects such as orphanage visits can even cause harm when children form attachments to adults who leave after two weeks. This does not mean that international volunteering is inherently negative. Well-designed programmes are usually long-term, led by local organisations and focused on transferring skills rather than simply providing labour. For prospective volunteers, the advice is clear: ask who designed the project, how its impact is measured and what happens when you go home.",
      questions: [
        q("What is the main criticism of some programmes?", ["They are too expensive.", "They benefit volunteers more than communities.", "They are too long.", "They require language skills."], "They benefit volunteers more than communities.", "Программы выгодны волонтёрам больше, чем общинам.", "Бағдарламалар қауымдастықтардан гөрі еріктілерге тиімді."),
        q("Why can orphanage visits cause harm?", ["Volunteers bring diseases.", "Children become attached to adults who leave.", "They are too expensive.", "Volunteers don't speak the language."], "Children become attached to adults who leave.", "Дети привязываются к взрослым, которые уезжают.", "Балалар кетіп қалатын ересектерге бауыр басып қалады."),
        q("What characterises well-designed programmes?", ["They are short and cheap.", "They are long-term and led locally.", "They accept anyone.", "They avoid local organisations."], "They are long-term and led locally.", "Долгосрочные, под руководством местных организаций.", "Ұзақ мерзімді, жергілікті ұйымдар басқарады."),
        q("What does \"inherently negative\" mean?", ["bad by its very nature", "slightly bad", "bad for money", "bad in the past"], "bad by its very nature", "Inherently — по своей природе.", "Inherently — өз табиғатынан."),
        q("What is the author's attitude?", ["completely against volunteering", "balanced and cautious", "enthusiastic without reservations", "indifferent"], "balanced and cautious", "Автор критикует, но признаёт хорошие программы.", "Автор сынайды, бірақ жақсы бағдарламаларды мойындайды.")
      ]
    },
    listening: {
      lines: [{ s: "A", en: "So, what did you think of the conference?" }, { s: "B", en: "Honestly, the first day was a bit disappointing. The keynote speaker just repeated what everyone already knew." }, { s: "A", en: "I felt the same. But the workshop on legal translation was excellent, wasn't it?" }, { s: "B", en: "Absolutely. I finally understood how to deal with terms that have no direct equivalent." }, { s: "A", en: "Are you going to apply for the summer school they mentioned?" }, { s: "B", en: "I'd love to, but the deadline is next Friday, and I still need a reference letter from my supervisor." }],
      questions: [
        q("What did they think of the keynote speaker?", ["inspiring", "disappointing", "too difficult", "very funny"], "disappointing", "Он повторял то, что все знали.", "Ол бәріне белгілі нәрсені қайталады."),
        q("Which session did they both like?", ["the keynote", "the workshop on legal translation", "the lunch", "the summer school"], "the workshop on legal translation", "«the workshop on legal translation was excellent».", "Заң аудармасы бойынша шеберхана."),
        q("What did the woman learn?", ["how to write a CV", "how to deal with terms without equivalents", "how to interpret simultaneously", "how to find clients"], "how to deal with terms without equivalents", "Как работать с безэквивалентными терминами.", "Баламасыз терминдермен жұмыс."),
        q("What does she still need for the application?", ["a passport", "a reference letter", "money", "a certificate"], "a reference letter", "«a reference letter from my supervisor».", "«reference letter» — ұсыныс хат.")
      ]
    },
    translation: [
      { en: "If I had known about the problem, I would have helped you.", answers: ["Если бы я знала о проблеме, я бы тебе помогла.", "Если бы я знал о проблеме, я бы вам помог.", "Знай я о проблеме, я бы помогла тебе."], kk: ["Мәселе туралы білгенімде, саған көмектесер едім.", "Мәселені білсем, сізге көмектескен болар едім."] },
      { en: "Despite the rain, the festival went ahead.", answers: ["Несмотря на дождь, фестиваль состоялся.", "Несмотря на дождь, фестиваль прошёл по плану."], kk: ["Жаңбырға қарамастан, фестиваль өтті."] },
      { en: "She must have forgotten about the meeting.", answers: ["Она, должно быть, забыла о встрече.", "Должно быть, она забыла о встрече.", "Наверное, она забыла о встрече."], kk: ["Ол кездесу туралы ұмытып кеткен болуы керек.", "Ол кездесуді ұмытып кеткен шығар."] },
      { en: "The report is expected to be published next week.", answers: ["Ожидается, что отчёт опубликуют на следующей неделе.", "Отчёт, как ожидается, будет опубликован на следующей неделе."], kk: ["Есеп келесі аптада жарияланады деп күтілуде."] },
      { en: "The more you read, the richer your vocabulary becomes.", answers: ["Чем больше читаешь, тем богаче становится словарный запас.", "Чем больше вы читаете, тем богаче ваш словарный запас."], kk: ["Неғұрлым көп оқысаң, сөздік қорың соғұрлым байи түседі."] }
    ],
    writing: { ru: "Напишите эссе-рассуждение: «Заменит ли машинный перевод переводчиков?» Приведите аргументы за и против и сделайте вывод.", kk: "Пікір эссесін жазыңыз: «Машиналық аударма аудармашылардың орнын баса ма?» Қарсы және жақтау дәлелдерін келтіріп, қорытынды жасаңыз.", minWords: 120 },
    speaking: ["If I had known about the deadline, I would have started earlier.", "Despite the difficulties, the project was completed on time.", "The workshop on legal translation was the highlight of the conference.", "It's high time we made a decision about the summer school."]
  };

  /* =================== C1 =================== */
  PK.examBank.C1 = {
    vocab: [
      q("The government's response was widely ___ as inadequate.", ["criticised", "critiqued at", "blamed on", "accused"], "criticised", "Criticise sth as… — критиковать как…", "Criticise as — … деп сынау."),
      q("The findings ___ doubt on the original theory.", ["cast", "threw up", "put", "made"], "cast", "Cast doubt on — ставить под сомнение.", "Cast doubt on — күмән келтіру."),
      q("Her speech was ___ and persuasive.", ["eloquent", "elegant", "eligible", "elusive"], "eloquent", "Eloquent — красноречивый.", "Eloquent — шешен."),
      q("The two languages are ___ unrelated.", ["entirely", "entirety", "wholly of", "totally to"], "entirely", "Entirely — совершенно.", "Entirely — толығымен."),
      q("We must take the ___ into account before deciding.", ["implications", "implementations", "implants", "impressions of"], "implications", "Implications — последствия, подтекст.", "Implications — салдар."),
      q("He was ___ by the complexity of the task.", ["daunted", "dauntless", "haunted", "taunted"], "daunted", "Be daunted — растеряться перед трудностью.", "Daunted — қиындықтан қаймығу."),
      q("The term is used ___ with \"interpreting\".", ["interchangeably", "interestingly", "intermittently", "intently"], "interchangeably", "Interchangeably — взаимозаменяемо.", "Interchangeably — бір-бірінің орнына."),
      q("The negotiations reached a ___.", ["deadlock", "deadline", "headlock", "landmark"], "deadlock", "Deadlock — тупик.", "Deadlock — тұйық."),
      q("Her argument is ___ on a misunderstanding.", ["premised", "promised", "presumed", "presented"], "premised", "Be premised on — основываться на.", "Premised on — негізделген."),
      q("The company had to ___ its losses and close the branch.", ["cut", "chop", "slice", "clip"], "cut", "Cut one's losses — сократить потери.", "Cut one's losses — шығынды азайту."),
      q("The novel offers a ___ portrait of village life.", ["vivid", "livid", "valid", "void"], "vivid", "Vivid — яркий.", "Vivid — айқын, жанды."),
      q("These measures are only a ___ solution.", ["stopgap", "stopwatch", "standstill", "setback"], "stopgap", "Stopgap — временная мера.", "Stopgap — уақытша шара."),
      q("The minister ___ the allegations as groundless.", ["dismissed", "discharged", "dispelled at", "disposed"], "dismissed", "Dismiss as — отвергнуть как.", "Dismiss — жоққа шығару."),
      q("The text is full of ___ references that are hard to translate.", ["cultural", "cultivated", "cultic", "culture"], "cultural", "Cultural references — культурные реалии.", "Cultural references — мәдени сілтемелер."),
      q("She has a ___ understanding of both cultures.", ["profound", "profuse", "prolific", "prominent"], "profound", "Profound — глубокий.", "Profound — терең.")
    ],
    grammar: [
      q("Little ___ that the decision would change everything.", ["did they realise", "they realised", "they did realise", "realised they"], "did they realise", "Little + инверсия с did.", "Little + did инверсиясы."),
      q("___ the circumstances, we had no choice.", ["Given", "Giving", "Having given", "To give"], "Given", "Given — учитывая.", "Given — ескере отырып."),
      q("Were the contract ___ today, it would take effect immediately.", ["signed", "to sign", "sign", "signing"], "signed", "Were + subject + V3 — инверсия условия (пассив).", "Were + бастауыш + V3 — шарттың инверсиясы."),
      q("It was not until midnight ___ the results were announced.", ["that", "when", "which", "than"], "that", "It was not until… that — только тогда.", "It was not until… that — тек сонда ғана."),
      q("She speaks as though she ___ the author herself.", ["were", "is", "has been", "be"], "were", "As though + were — нереальное сравнение.", "As though + were — шынайы емес салыстыру."),
      q("The proposal, ___ was rejected, had been discussed for months.", ["which", "that", "what", "whose"], "which", "Неограничительное придаточное — which (не that).", "Шектеусіз анықтауыш сөйлем — which."),
      q("I'd sooner ___ than apologise to him.", ["resign", "to resign", "resigning", "resigned"], "resign", "Would sooner + V без to.", "Would sooner + to-сыз етістік."),
      q("No sooner had she arrived ___ the phone rang.", ["than", "when", "then", "that"], "than", "No sooner … than.", "No sooner … than."),
      q("He is said ___ the country last year.", ["to have left", "to leave", "leaving", "having left"], "to have left", "Перфектный инфинитив для прошлого.", "Өткен үшін перфект тұйық етістік."),
      q("Should you ___ any questions, please contact us.", ["have", "had", "having", "to have"], "have", "Should + subject + V — формальное условие.", "Should + бастауыш + V — ресми шарт."),
      q("The more ___ the text, the harder it is to translate.", ["ambiguous", "ambiguity", "ambiguously", "the ambiguous"], "ambiguous", "The more + прилагательное.", "The more + сын есім."),
      q("Only after the investigation ___ the truth.", ["did we learn", "we learned", "we did learn", "learned we"], "did we learn", "Only after… + инверсия.", "Only after… + инверсия."),
      q("Much ___ I admire her, I can't agree with her.", ["as", "though", "while", "so"], "as", "Much as — как бы ни.", "Much as — қаншалықты… болса да."),
      q("The report ___ by the time the minister arrives.", ["will have been completed", "will complete", "is completing", "completes"], "will have been completed", "Future Perfect Passive.", "Future Perfect ырықсыз етіс."),
      q("So complex ___ that few people understood it.", ["was the theory", "the theory was", "was theory", "the theory is"], "was the theory", "So + прил. + инверсия.", "So + сын есім + инверсия.")
    ],
    reading: {
      en: "The notion that bilingualism confers cognitive advantages has enjoyed considerable popularity over the past two decades. Early studies suggested that bilingual individuals outperformed monolinguals on tasks requiring attention control, presumably because managing two languages trains the brain to suppress irrelevant information. More recent research, however, has painted a more nuanced picture. Several large-scale replications have failed to find consistent differences, and some scholars argue that earlier results were inflated by small samples and publication bias, the tendency of journals to favour striking findings. None of this diminishes the practical, social and cultural value of speaking several languages. What it does suggest is that claims about \"bilingual brains\" should be treated with caution, and that the case for multilingual education is better made on grounds of access, identity and opportunity than on contested neurological evidence.",
      questions: [
        q("What did early studies suggest?", ["Bilinguals have worse memory.", "Bilinguals are better at attention control.", "Bilingualism has no effect.", "Monolinguals learn faster."], "Bilinguals are better at attention control.", "Ранние исследования: преимущество в контроле внимания.", "Алғашқы зерттеулер: зейінді басқарудағы артықшылық."),
        q("Why might earlier results have been inflated?", ["small samples and publication bias", "bad translations", "too many participants", "lack of funding"], "small samples and publication bias", "Маленькие выборки и публикационная предвзятость.", "Шағын іріктеме және жариялаудағы біржақтылық."),
        q("What is \"publication bias\"?", ["journals favouring striking findings", "authors copying each other", "censorship by governments", "errors in printing"], "journals favouring striking findings", "Журналы предпочитают яркие результаты.", "Журналдар әсерлі нәтижелерді таңдайды."),
        q("According to the author, the case for multilingual education should rest on…", ["neurological evidence", "access, identity and opportunity", "economic growth only", "test scores"], "access, identity and opportunity", "Доступ, идентичность и возможности.", "Қолжетімділік, бірегейлік және мүмкіндік."),
        q("The tone of the text is…", ["sensational", "measured and critical", "humorous", "angry"], "measured and critical", "Взвешенный, критический тон.", "Салмақты, сыни үн.")
      ]
    },
    listening: {
      lines: [{ s: null, en: "Today I want to address a question that translation students often ask: how faithful should a translation be?" }, { s: null, en: "Traditionally, the debate has been framed as a choice between literal and free translation. But this opposition is misleading." }, { s: null, en: "A more useful concept is function. The question is not how closely the translation follows the words of the original, but whether it fulfils the same purpose for its new audience." }, { s: null, en: "A legal contract must be precise above all; an advertisement must persuade; a children's book must be enjoyable to read aloud." }, { s: null, en: "In each case, faithfulness means something different, and a good translator decides consciously which aspects of the source text to prioritise." }],
      questions: [
        q("What opposition does the speaker call misleading?", ["spoken vs written", "literal vs free translation", "human vs machine", "old vs new texts"], "literal vs free translation", "Противопоставление буквального и вольного перевода.", "Сөзбе-сөз және еркін аударма қарама-қайшылығы."),
        q("What concept does the speaker prefer?", ["function", "style", "speed", "grammar"], "function", "«A more useful concept is function».", "«function» — қызмет, функция."),
        q("What must an advertisement do?", ["be precise", "persuade", "be read aloud", "follow the original word for word"], "persuade", "«an advertisement must persuade».", "Жарнама сендіруі тиіс."),
        q("What does a good translator do, according to the speaker?", ["always translates literally", "consciously chooses priorities", "avoids legal texts", "follows the audience's wishes only"], "consciously chooses priorities", "Сознательно решает, что приоритетно.", "Нені басым ететінін саналы түрде шешеді.")
      ]
    },
    translation: [
      { en: "Little did they know that the decision would change everything.", answers: ["Они и не подозревали, что это решение всё изменит.", "Они даже не догадывались, что решение изменит всё."], kk: ["Олар бұл шешімнің бәрін өзгертетінін мүлдем білмеді.", "Бұл шешім бәрін өзгертеді деп олар ойламаған да еді."] },
      { en: "The findings cast doubt on the original theory.", answers: ["Полученные результаты ставят под сомнение первоначальную теорию.", "Результаты ставят под сомнение исходную теорию."], kk: ["Зерттеу нәтижелері бастапқы теорияға күмән келтіреді."] },
      { en: "Given the circumstances, we had no choice.", answers: ["Учитывая обстоятельства, у нас не было выбора.", "С учётом обстоятельств у нас не было выбора.", "При таких обстоятельствах у нас не было выбора."], kk: ["Жағдайды ескерсек, бізде таңдау болмады.", "Мұндай жағдайда бізде басқа амал болмады."] },
      { en: "Should you have any questions, please contact us.", answers: ["Если у вас возникнут вопросы, пожалуйста, свяжитесь с нами.", "При возникновении вопросов просим обращаться к нам."], kk: ["Сұрақтарыңыз туындаса, бізбен байланысыңыз."] },
      { en: "The negotiations have reached a deadlock.", answers: ["Переговоры зашли в тупик.", "Переговоры оказались в тупике."], kk: ["Келіссөздер тұйыққа тірелді."] }
    ],
    writing: { ru: "Напишите эссе: «Должен ли переводчик быть невидимым?» Рассмотрите разные типы текстов и аргументируйте свою позицию.", kk: "Эссе жазыңыз: «Аудармашы көрінбеуі керек пе?» Мәтіннің әртүрлі түрлерін қарастырып, өз ұстанымыңызды дәлелдеңіз.", minWords: 160 },
    speaking: ["Little did they realise how much the decision would cost.", "The findings cast doubt on several widely held assumptions.", "Given the circumstances, the committee postponed its decision.", "Should you require further information, please do not hesitate to contact us."]
  };
})();
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  var PK = (G.PK = G.PK || {});
  var q = function (qq, options, answer, ru, kk) { return { type: "choice", q: qq, options: options, answer: answer, explain: { ru: ru, kk: kk } }; };
  PK.examBank = PK.examBank || {};

  /* =================== C2 =================== */
  PK.examBank.C2 = {
    vocab: [
      q("The minister's remarks were seen as a ___ attempt to deflect criticism.", ["thinly veiled", "thinly covered", "slightly hidden", "barely masked of"], "thinly veiled", "Thinly veiled — плохо скрываемый.", "Thinly veiled — әрең жасырылған."),
      q("The author's style is ___: every word seems carefully chosen.", ["meticulous", "meretricious", "mercurial", "maudlin"], "meticulous", "Meticulous — скрупулёзный.", "Meticulous — мұқият."),
      q("His explanation was so ___ that nobody could follow it.", ["convoluted", "concise", "cogent", "candid"], "convoluted", "Convoluted — запутанный.", "Convoluted — шатасқан, күрделі."),
      q("The treaty was signed, ___ fierce opposition at home.", ["notwithstanding", "nevertheless", "nonetheless of", "whereas"], "notwithstanding", "Notwithstanding — несмотря на (предлог).", "Notwithstanding — қарамастан."),
      q("The committee's report was a ___ indictment of the system.", ["damning", "damming", "dimming", "doomed"], "damning", "Damning — уничтожающий (о критике).", "Damning — аяусыз әшкерелейтін."),
      q("She has an ___ knowledge of nineteenth-century poetry.", ["encyclopaedic", "encyclical", "enclosed", "endemic"], "encyclopaedic", "Encyclopaedic — энциклопедический.", "Encyclopaedic — энциклопедиялық."),
      q("The government's position remains ___: it neither confirms nor denies.", ["equivocal", "equitable", "equivalent", "eventual"], "equivocal", "Equivocal — двусмысленный, уклончивый.", "Equivocal — екіұшты."),
      q("The term has become so ___ that it has lost its meaning.", ["hackneyed", "hacked", "hardened", "haggard"], "hackneyed", "Hackneyed — избитый, банальный.", "Hackneyed — жауыр болған."),
      q("Their success was ___ to years of hard work.", ["attributable", "accountable", "attributive", "available"], "attributable", "Attributable to — объясняемый чем-то.", "Attributable to — … себебінен."),
      q("The speaker's ___ remarks offended several delegates.", ["disparaging", "disparate", "dispassionate", "dispensable"], "disparaging", "Disparaging — пренебрежительный.", "Disparaging — кемсітушілік."),
      q("Her translation captures the ___ of the original.", ["nuances", "nuisances", "novelties", "notions of"], "nuances", "Nuances — нюансы, оттенки.", "Nuances — нәзік реңктер."),
      q("The policy had several ___ consequences that nobody had foreseen.", ["unintended", "uninterested", "unintelligible", "uninformed"], "unintended", "Unintended consequences — непредвиденные последствия.", "Unintended — күтпеген."),
      q("The evidence is ___ at best.", ["tenuous", "tenacious", "tentative of", "tedious"], "tenuous", "Tenuous — слабый, неубедительный.", "Tenuous — әлсіз, дәлелсіз."),
      q("He tends to ___ the importance of his own role.", ["overstate", "overtake", "overcome", "oversee"], "overstate", "Overstate — преувеличивать.", "Overstate — асыра бағалау."),
      q("The dispute was finally settled ___ court.", ["out of", "outside of the", "away from", "beyond"], "out of", "Settle out of court — урегулировать во внесудебном порядке.", "Settle out of court — соттан тыс реттеу.")
    ],
    grammar: [
      q("Seldom ___ such a convincing argument.", ["have I heard", "I have heard", "I heard", "heard I"], "have I heard", "Seldom + инверсия.", "Seldom + инверсия."),
      q("___ it not been for her help, we would have failed.", ["Had", "If", "Were", "Should"], "Had", "Had it not been for — если бы не.", "Had it not been for — … болмағанда."),
      q("Were the policy ___, thousands would be affected.", ["to be repealed", "repealing", "be repealed", "repealed being"], "to be repealed", "Were + subject + to be + V3.", "Were + бастауыш + to be + V3."),
      q("The committee insisted that the report ___ published immediately.", ["be", "is", "was", "will be"], "be", "Сослагательное наклонение после insist that.", "Insist that-тен кейін бұйрық рай (субъюнктив)."),
      q("Her argument, however eloquent, ___ on a flawed premise.", ["rests", "rest", "resting", "is rest"], "rests", "Подлежащее argument → rests.", "Бастауыш argument → rests."),
      q("Under no circumstances ___ the door be left unlocked.", ["should", "it should", "shouldn't", "should not"], "should", "Under no circumstances + инверсия (уже отрицание).", "Under no circumstances + инверсия."),
      q("Not until the 1990s ___ widely available.", ["did the internet become", "the internet became", "became the internet", "the internet did become"], "did the internet become", "Not until… + инверсия.", "Not until… + инверсия."),
      q("The data ___ been thoroughly analysed.", ["have", "has to", "is having", "are be"], "have", "Data — мн. ч. в научном стиле.", "Ғылыми стильде data — көпше."),
      q("So ___ was the evidence that the jury reached a verdict within an hour.", ["compelling", "compel", "compelled", "compellingly"], "compelling", "So + прилагательное + инверсия.", "So + сын есім + инверсия."),
      q("Only by working together ___ this crisis.", ["can we overcome", "we can overcome", "we overcome", "overcome we"], "can we overcome", "Only by… + инверсия.", "Only by… + инверсия."),
      q("It is essential that every delegate ___ a copy.", ["receive", "receives", "received", "will receive"], "receive", "It is essential that + базовая форма.", "It is essential that + негізгі форма."),
      q("Rarely ___ the two leaders agreed on anything.", ["have", "has", "did", "do"], "have", "Leaders (мн. ч.) + have.", "Leaders (көпше) + have."),
      q("___ though it may seem, the plan worked.", ["Strange", "Strangely", "Strangeness", "As strange"], "Strange", "Adj + though + it may seem — как ни странно.", "Adj + though — қаншалықты… болса да."),
      q("The paper, the findings of ___ were disputed, was eventually retracted.", ["which", "whom", "that", "what"], "which", "The findings of which — результаты которой.", "The findings of which — оның нәтижелері."),
      q("Such ___ the pressure that she resigned.", ["was", "were", "had", "did"], "was", "Such was the pressure that — давление было таким, что…", "Such was … that — соншалық… сондықтан.")
    ],
    reading: {
      en: "Few concepts in translation studies have proved as durable, or as contested, as equivalence. For much of the twentieth century, theorists sought to define the relationship between source and target texts in terms of sameness: formal equivalence privileged the structures of the original, while dynamic equivalence aimed to reproduce the effect it had on its first readers. Critics later objected that both positions presupposed a stable, recoverable meaning residing in the source text, waiting to be transferred intact. Functionalist approaches shifted attention to the purpose of the translation within the target culture, while descriptive scholars abandoned prescription altogether, preferring to study what translators actually do rather than what they ought to do. Yet the concept has never quite disappeared. Practising translators, faced with a contract or a medical report, continue to ask whether their version says \"the same thing\", and clients continue to expect it. Perhaps equivalence survives not as a theoretical certainty but as a professional ideal, an aspiration that orients practice even when it cannot be fully realised.",
      questions: [
        q("What did formal equivalence prioritise?", ["the effect on readers", "the structures of the original", "the purpose in the target culture", "the translator's style"], "the structures of the original", "Формальная эквивалентность — структуры оригинала.", "Формалды баламалық — түпнұсқа құрылымы."),
        q("What did critics object to in both positions?", ["their complexity", "the assumption of a stable meaning in the source", "their focus on poetry", "their lack of examples"], "the assumption of a stable meaning in the source", "Предпосылка стабильного смысла в оригинале.", "Түпнұсқада тұрақты мағына бар деген болжам."),
        q("What did descriptive scholars do?", ["They wrote rules for translators.", "They studied what translators actually do.", "They rejected functionalism.", "They translated contracts."], "They studied what translators actually do.", "Изучали реальную практику, а не предписывали.", "Нақты тәжірибені зерттеді."),
        q("Why has the concept not disappeared?", ["Theorists agree on it.", "Practitioners and clients still rely on it.", "It is required by law.", "Machine translation uses it."], "Practitioners and clients still rely on it.", "Переводчики и заказчики по-прежнему на него ориентируются.", "Аудармашылар мен тапсырыс берушілер әлі де сүйенеді."),
        q("How does the author finally describe equivalence?", ["as a theoretical certainty", "as a professional ideal", "as an outdated mistake", "as a legal requirement"], "as a professional ideal", "«not as a theoretical certainty but as a professional ideal».", "«a professional ideal» — кәсіби идеал.")
      ]
    },
    listening: {
      lines: [{ s: "A", en: "Your new collection of essays argues that translators are, in your words, \"invisible authors\". Isn't that rather provocative?" }, { s: "B", en: "Deliberately so. We still tend to read translated literature as if the translator were a transparent pane of glass, when in fact every sentence bears the marks of countless decisions." }, { s: "A", en: "But surely readers want to encounter the original author, not the translator." }, { s: "B", en: "Of course, and that's a legitimate desire. My point is merely that the encounter is always mediated. Acknowledging that doesn't diminish the author; it simply makes us more honest readers." }, { s: "A", en: "So what would you change in practice?" }, { s: "B", en: "Modest things, really. Putting the translator's name on the cover, reviewing translations as translations, and paying translators royalties rather than a one-off fee." }],
      questions: [
        q("What does the speaker mean by \"invisible authors\"?", ["Translators make many authorial decisions that readers don't notice.", "Translators should remain anonymous.", "Authors hide behind translators.", "Translators write under false names."], "Translators make many authorial decisions that readers don't notice.", "Каждое предложение несёт следы решений переводчика.", "Әр сөйлемде аудармашы шешімдерінің ізі бар."),
        q("How does she respond to the idea that readers want the original author?", ["She rejects it completely.", "She accepts it but says the encounter is always mediated.", "She ignores it.", "She says readers are wrong."], "She accepts it but says the encounter is always mediated.", "Желание законно, но встреча всегда опосредована.", "Тілек орынды, бірақ кездесу әрқашан делдал арқылы."),
        q("Which practical change does she NOT mention?", ["the translator's name on the cover", "royalties for translators", "reviewing translations as translations", "banning machine translation"], "banning machine translation", "Запрет машинного перевода не упоминается.", "Машиналық аударманы тыю айтылмаған."),
        q("\"Deliberately so\" means…", ["it is provocative on purpose", "it was an accident", "she regrets it", "she disagrees"], "it is provocative on purpose", "Намеренно провокационно.", "Әдейі арандатушылық.")
      ]
    },
    translation: [
      { en: "Seldom has a single decision had such far-reaching consequences.", answers: ["Редко одно решение имело столь далеко идущие последствия.", "Нечасто единственное решение влечёт за собой такие далеко идущие последствия."], kk: ["Бір ғана шешімнің мұндай ауқымды салдары сирек болған."] },
      { en: "Had it not been for her help, the project would have failed.", answers: ["Если бы не её помощь, проект провалился бы.", "Не будь её помощи, проект бы провалился.", "Без её помощи проект потерпел бы неудачу."], kk: ["Оның көмегі болмағанда, жоба сәтсіз аяқталар еді."] },
      { en: "The treaty was ratified notwithstanding fierce opposition.", answers: ["Договор был ратифицирован, несмотря на ожесточённое сопротивление.", "Несмотря на яростное противодействие, договор ратифицировали."], kk: ["Қатты қарсылыққа қарамастан, шарт ратификацияланды.", "Шарт қатты қарсылыққа қарамастан бекітілді."] },
      { en: "Her argument, however eloquent, rests on a flawed premise.", answers: ["Её аргумент, сколь бы красноречивым он ни был, основан на ошибочной посылке.", "Каким бы красноречивым ни был её довод, он опирается на неверную предпосылку."], kk: ["Оның дәлелі қаншалықты шешен болса да, қате алғышартқа негізделген."] },
      { en: "The committee insisted that the report be published immediately.", answers: ["Комитет настоял на том, чтобы доклад был немедленно опубликован.", "Комитет потребовал немедленно опубликовать доклад."], kk: ["Комитет баяндаманы дереу жариялауды талап етті."] }
    ],
    writing: { ru: "Напишите аналитическое эссе: «Существует ли непереводимое?» Опирайтесь на примеры из английского, русского и казахского языков.", kk: "Талдамалы эссе жазыңыз: «Аударылмайтын нәрсе бар ма?» Ағылшын, орыс және қазақ тілдерінен мысалдар келтіріңіз.", minWords: 200 },
    speaking: ["Seldom has a single decision had such far-reaching consequences.", "Had it not been for her intervention, the negotiations would have collapsed.", "The committee insisted that the findings be made public without delay.", "However eloquent the argument may be, it rests on a questionable premise."]
  };

  /* =================== Diagnostic (28, easy → hard) =================== */
  var d = function (level, qq, options, answer, ru, kk) { var it = q(qq, options, answer, ru, kk); it.level = level; return it; };
  PK.diagnostic = [
    d("A0", "I ___ a student.", ["am", "is", "are", "be"], "am", "I + am.", "I + am."),
    d("A0", "\"Кошка\" / \"мысық\" in English is…", ["dog", "cat", "cow", "bird"], "cat", "Cat — кошка.", "Cat — мысық."),
    d("A0", "This is ___ orange.", ["a", "an", "the two", "—"], "an", "Перед гласным звуком — an.", "Дауысты алдында — an."),
    d("A0", "They ___ my friends.", ["is", "am", "are", "be"], "are", "They + are.", "They + are."),
    d("A1", "She ___ in a hospital.", ["work", "works", "working", "is work"], "works", "He/she + -s.", "He/she + -s."),
    d("A1", "We ___ to the park yesterday.", ["go", "went", "gone", "goes"], "went", "Past Simple: went.", "Past Simple: went."),
    d("A1", "How ___ sugar do you want?", ["many", "much", "lot", "few"], "much", "Неисчисляемое → much.", "Саналмайтын → much."),
    d("A1", "Look! It ___.", ["snows", "is snowing", "snowed", "snow"], "is snowing", "Look! → Present Continuous.", "Look! → Present Continuous."),
    d("A2", "Have you ever ___ to Turkestan?", ["be", "was", "been", "being"], "been", "Have been — бывать.", "Have been — болу."),
    d("A2", "If it rains, we ___ at home.", ["stay", "will stay", "stayed", "would stay"], "will stay", "First conditional.", "Бірінші шартты."),
    d("A2", "This is the ___ day of my life.", ["happy", "happier", "happiest", "most happy"], "happiest", "Happiest — самый счастливый.", "Happiest — ең бақытты."),
    d("A2", "I was sleeping when the phone ___.", ["rang", "was ringing", "rings", "rung"], "rang", "Past Continuous + Past Simple.", "Past Continuous + Past Simple."),
    d("B1", "I ___ here since 2020.", ["live", "lived", "have lived", "am living"], "have lived", "Since → Present Perfect.", "Since → Present Perfect."),
    d("B1", "If I ___ you, I would accept the offer.", ["am", "was", "were", "be"], "were", "If I were you — на твоём месте.", "If I were you — сенің орныңда болсам."),
    d("B1", "She said she ___ busy.", ["is", "was", "will", "be"], "was", "Косвенная речь: is → was.", "Жанама сөз: is → was."),
    d("B1", "The meeting was ___ because the manager was ill.", ["called off", "called on", "turned up", "set off"], "called off", "Call off — отменить.", "Call off — болдырмау."),
    d("B2", "If I ___ earlier, I would have caught the train.", ["left", "had left", "have left", "would leave"], "had left", "Third conditional.", "Үшінші шартты."),
    d("B2", "She must ___ the message; she hasn't replied.", ["not have seen", "not see", "haven't seen", "not saw"], "not have seen", "Must not have + V3 — вывод о прошлом.", "Must not have + V3 — өткен туралы болжам."),
    d("B2", "I wish I ___ speak Chinese.", ["can", "could", "will", "would can"], "could", "Wish + could.", "Wish + could."),
    d("B2", "The report is ___ to be released next week.", ["expected", "expecting", "expect", "to expect"], "expected", "Is expected to — ожидается.", "Is expected to — күтілуде."),
    d("C1", "Little ___ what was about to happen.", ["did she know", "she knew", "she did know", "knew she"], "did she know", "Little + инверсия.", "Little + инверсия."),
    d("C1", "___ the circumstances, the decision was reasonable.", ["Given", "Giving", "To give", "Gave"], "Given", "Given — учитывая.", "Given — ескере отырып."),
    d("C1", "The results ___ doubt on the theory.", ["cast", "threw", "put on", "made"], "cast", "Cast doubt on.", "Cast doubt on."),
    d("C1", "No sooner had we sat down ___ the lights went out.", ["than", "when", "then", "as"], "than", "No sooner … than.", "No sooner … than."),
    d("C2", "Seldom ___ such dedication.", ["have I seen", "I have seen", "I saw", "saw I"], "have I seen", "Seldom + инверсия.", "Seldom + инверсия."),
    d("C2", "The board insisted that he ___ immediately.", ["resign", "resigns", "resigned", "will resign"], "resign", "Сослагательное: insist that + V.", "Insist that + V (субъюнктив)."),
    d("C2", "His evidence was ___ at best.", ["tenuous", "tenacious", "tenable", "tender"], "tenuous", "Tenuous — неубедительный.", "Tenuous — әлсіз."),
    d("C2", "___ it not been for the delay, we would have won.", ["Had", "Were", "If", "Should"], "Had", "Had it not been for — если бы не.", "Had it not been for — … болмағанда.")
  ];
})();
