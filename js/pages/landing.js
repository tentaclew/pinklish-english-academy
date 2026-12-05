/* Pinklish — публичный лендинг. Показывается, пока нет сессии.
   Секции живут в PK.landingSections: каждая — функция, возвращающая HTML. */
(function () {
  "use strict";
  PK.addStrings({
    ru: {
      "land.nav.how": "Как это работает", "land.nav.sections": "Разделы", "land.nav.plans": "Цены", "land.nav.faq": "Вопросы",
      "land.title": "Английский с нуля до C2",
      "land.badge": "CEFR A0–C2 · объяснения на русском и казахском",
      "land.h1": "Английский с нуля до C2 — с объяснением на родном языке",
      "land.lead": "Pinklish собирает уровень, словарь и расписание повторений в один кабинет: слова с переводом на русский и казахский, темы по пять уроков, экзамены CEFR и план на каждый день.",
      "land.sections.eyebrow": "Разделы платформы", "land.sections.h": "Всё обучение в одном кабинете",
      "land.sections.p": "Двадцать пять разделов: от первого слова и произношения до экзаменов CEFR, Школы переводчиков и работы над ошибками.",
      "land.sections.locked": "Доступно после входа",
      "land.dash.eyebrow": "Личный кабинет", "land.dash.h": "Платформа сама ведёт вас по плану",
      "land.dash.p": "Кабинет помнит ваш уровень, слова на повторении и слабые темы и каждый день предлагает короткий план вместо расплывчатого «позанимайся английским».",
      "land.dash.demo": "Так выглядит кабинет студента — демонстрация интерфейса",
      "land.dash.hello": "Добрый день, Аружан", "land.dash.level": "Уровень", "land.dash.learned": "Выучено слов",
      "land.dash.streak": "Дней подряд", "land.dash.accuracy": "Точность ответов", "land.dash.plan": "План на сегодня",
      "land.dash.weak": "Над чем поработать", "land.dash.activity": "Активность за 13 недель", "land.dash.tasks": "{a} из {b} задач",
      "land.dash.p1": "Слова уровня B1", "land.dash.p2": "Грамматика: Present Perfect", "land.dash.p3": "Аудирование: интервью", "land.dash.p4": "Чтение: короткий рассказ",
      "land.dash.w1": "Present Perfect", "land.dash.w2": "Предлоги места", "land.dash.w3": "Фразовые глаголы",
      "land.count.eyebrow": "Содержание", "land.count.h": "Материал, который уже внутри",
      "land.count.p": "Ничего не нужно докупать: весь учебный материал собран в платформе и обновляется вместе с ней.",
      "land.count.words": "слов с переводом на русский и казахский", "land.count.lessons": "уроков в {n} темах",
      "land.count.videos": "видеоуроков с разбором", "land.count.rules": "правил грамматики и времён", "land.count.exams": "экзаменов по уровням CEFR",
      "land.how.eyebrow": "Как это работает", "land.how.h": "Пять шагов от первого входа до сертификата",
      "land.how.s1": "Диагностика", "land.how.s1p": "28 вопросов от A0 до C2 показывают, с какого уровня начинать.",
      "land.how.s2": "Ваш уровень", "land.how.s2p": "Платформа открывает темы вашего уровня и держит остальные про запас.",
      "land.how.s3": "Уроки", "land.how.s3p": "Теория, слова, практика, чтение с аудированием и разговорная часть — пять уроков в теме.",
      "land.how.s4": "Повторение", "land.how.s4p": "Сохранённые слова возвращаются по графику 1 · 3 · 7 · 14 · 30 дней, пока не осядут в памяти.",
      "land.how.s5": "Экзамен", "land.how.s5p": "Экзамен уровня открывает следующий уровень и сертификат с вашим именем.",
      "land.ex.eyebrow": "Задания", "land.ex.h": "Каждое задание объясняет себя",
      "land.ex.p": "После ответа платформа показывает не только правильный вариант, но и причину — на русском или казахском, в зависимости от выбранного языка.",
      "land.ex.demo": "Пример задания из экзамена A2",
      "land.ex.answer": "Правильный ответ", "land.ex.why": "Почему так",
      "land.voc.eyebrow": "Словарь", "land.voc.h": "Слово приходит целиком, а не одним переводом",
      "land.voc.p": "Транскрипция, произношение русскими буквами, перевод на два языка, определение по-английски, живой пример и синонимы — в одной карточке.",
      "land.voc.save": "В мой словарь", "land.voc.syn": "Синонимы", "land.voc.def": "Значение",
      "land.labs.eyebrow": "Разборы", "land.labs.h": "Грамматика, аудирование и произношение — с разбором",
      "land.labs.p": "Не только задания: объяснение правила, текст для слуха и постановка звуков с подсказками, как двигать языком и губами.",
      "land.labs.grammar": "Грамматика", "land.labs.listening": "Аудирование", "land.labs.pron": "Произношение",
      "land.labs.gsub": "{n} правил и времён", "land.labs.lsub": "{n} записей от A0 до C2", "land.labs.psub": "{n} звуков с разбором",
      "land.rev.eyebrow": "Отзывы", "land.rev.h": "Как выглядят отзывы студентов",
      "land.rev.p": "Демонстрационные примеры интерфейса: имена и цифры вымышлены. Настоящие отзывы появятся здесь, когда группа пройдёт курс.",
      "land.rev.demo": "Демо-пример",
      "land.rev.n1": "Айым К.", "land.rev.l1": "A2 → B1",
      "land.rev.q1": "Раньше я учила слова списком и забывала их через неделю. Здесь карточки сами возвращаются на повторение, и к экзамену B1 они уже держались в голове.",
      "land.rev.n2": "Данияр Т.", "land.rev.l2": "B1 → B2",
      "land.rev.q2": "Казахские объяснения в грамматике решили всё: правило про Present Perfect я наконец понял с первого раза, а не заучил наизусть.",
      "land.rev.n3": "Мадина С.", "land.rev.l3": "A0 → A2",
      "land.rev.q3": "Начинала с нуля, и диагностика честно показала A0. Через два месяца по плану платформы сдала экзамен A2 на 91%.",
      "land.faq.eyebrow": "Вопросы", "land.faq.h": "Частые вопросы",
      "land.faq.q1": "Что такое Pinklish и для кого он?",
      "land.faq.a1": "Это учебная платформа для изучения английского от A0 до C2, где все объяснения даны на русском и казахском. Проект сделан студенткой группы ШТҚ-222 Жетісу университета как курсовая работа по специальности «Переводческое дело».",
      "land.faq.q2": "С какого уровня начинать?",
      "land.faq.a2": "С диагностического теста: 28 вопросов от A0 до C2. По его результату платформа предложит уровень и соберёт первый план занятий. Если результат покажется заниженным, уровень можно пройти заново.",
      "land.faq.q3": "Зачем переводы на казахский?",
      "land.faq.a3": "Потому что студенту из Талдыкоргана проще понять правило на родном языке, чем через второй иностранный. Каждое слово, определение и объяснение грамматики дано и на русском, и на казахском.",
      "land.faq.q4": "Как работает повторение слов?",
      "land.faq.a4": "Сохранённое слово возвращается через 1, 3, 7, 14 и 30 дней. Ответили верно — интервал растёт, ошиблись — слово возвращается в начало цикла и попадает в раздел работы над ошибками.",
      "land.faq.q5": "Нужен ли интернет?",
      "land.faq.a5": "Уроки, словарь, карточки и экзамены работают без сети: прогресс хранится в вашем браузере. Интернет нужен для видеоуроков, онлайн-перевода и проверки письменных работ.",
      "land.faq.q6": "Сколько это стоит?",
      "land.faq.a6": "Платформа учебная, реальная оплата не производится. Тарифы Free, Plus и Premium показывают, как устроена подписка, и включаются в демо-режиме одним нажатием.",
      "land.faq.q7": "Кто ведёт платформу?",
      "land.faq.a7": "Основатель — Кенжеғұл Ақбота Мұратқызы, группа ШТҚ-222. Учебные материалы проверяет преподаватель группы, у него отдельный кабинет со списком студентов, уровнями и аккаунтами.",
      "land.faq.q8": "Как получить аккаунт?",
      "land.faq.a8": "Аккаунты выдаёт преподаватель группы. Чтобы просто посмотреть платформу, на экране входа есть демо-доступ: студенческий и преподавательский.",
      "land.plans.eyebrow": "Подписка", "land.plans.h": "Три тарифа, все — демонстрационные",
      "land.plans.p": "Оплата не производится и данные карты не запрашиваются: тарифы показывают, как подписка устроена в настоящем продукте.",
      "land.plans.popular": "Чаще выбирают", "land.plans.cta": "Открыть в кабинете",
      "land.cta": "Начать бесплатно", "land.cta2": "Посмотреть разделы",
      "land.heroNote": "Учебный проект · Жетісу университеті, Талдықорған",
      "land.final.h": "Откройте кабинет и начните с диагностики",
      "land.final.p": "Тест на 28 вопросов определит уровень от A0 до C2, а платформа соберёт первый план занятий.",
    },
    kk: {
      "land.nav.how": "Қалай жұмыс істейді", "land.nav.sections": "Бөлімдер", "land.nav.plans": "Бағалар", "land.nav.faq": "Сұрақтар",
      "land.title": "Нөлден C2-ге дейінгі ағылшын тілі",
      "land.badge": "CEFR A0–C2 · орысша және қазақша түсіндірме",
      "land.h1": "Нөлден C2-ге дейінгі ағылшын тілі — ана тіліңдегі түсіндірмемен",
      "land.lead": "Pinklish деңгейді, сөздікті және қайталау кестесін бір кабинетке жинайды: орысша және қазақша аудармасы бар сөздер, бес сабақтан тұратын тақырыптар, CEFR емтихандары және күн сайынғы жоспар.",
      "land.sections.eyebrow": "Платформа бөлімдері", "land.sections.h": "Барлық оқу бір кабинетте",
      "land.sections.p": "Жиырма бес бөлім: алғашқы сөз бен айтылымнан бастап CEFR емтихандарына, Аудармашылар мектебіне және қателермен жұмысқа дейін.",
      "land.sections.locked": "Кіргеннен кейін қолжетімді",
      "land.dash.eyebrow": "Жеке кабинет", "land.dash.h": "Платформа сізді жоспар бойынша жетелейді",
      "land.dash.p": "Кабинет деңгейіңізді, қайталауға тұрған сөздерді және әлсіз тақырыптарды есте сақтайды да, күн сайын нақты қысқа жоспар ұсынады.",
      "land.dash.demo": "Студент кабинеті осылай көрінеді — интерфейс демонстрациясы",
      "land.dash.hello": "Қайырлы күн, Аружан", "land.dash.level": "Деңгей", "land.dash.learned": "Үйренілген сөз",
      "land.dash.streak": "Қатарынан күн", "land.dash.accuracy": "Жауап дәлдігі", "land.dash.plan": "Бүгінгі жоспар",
      "land.dash.weak": "Нені пысықтау керек", "land.dash.activity": "13 апталық белсенділік", "land.dash.tasks": "{b} тапсырманың {a}-і",
      "land.dash.p1": "B1 деңгейінің сөздері", "land.dash.p2": "Грамматика: Present Perfect", "land.dash.p3": "Тыңдалым: сұхбат", "land.dash.p4": "Оқылым: қысқа әңгіме",
      "land.dash.w1": "Present Perfect", "land.dash.w2": "Орын предлогтары", "land.dash.w3": "Фразалық етістіктер",
      "land.count.eyebrow": "Мазмұны", "land.count.h": "Платформада дайын тұрған материал",
      "land.count.p": "Қосымша ештеңе сатып алудың қажеті жоқ: барлық оқу материалы платформаның ішінде және онымен бірге жаңарады.",
      "land.count.words": "орысша және қазақша аудармасы бар сөз", "land.count.lessons": "{n} тақырыптағы сабақ",
      "land.count.videos": "талдауы бар бейнесабақ", "land.count.rules": "грамматика ережесі мен шақ", "land.count.exams": "CEFR деңгейі бойынша емтихан",
      "land.how.eyebrow": "Қалай жұмыс істейді", "land.how.h": "Алғашқы кіруден сертификатқа дейін бес қадам",
      "land.how.s1": "Диагностика", "land.how.s1p": "A0-ден C2-ге дейінгі 28 сұрақ қай деңгейден бастау керегін көрсетеді.",
      "land.how.s2": "Сіздің деңгейіңіз", "land.how.s2p": "Платформа деңгейіңіздің тақырыптарын ашып, қалғанын кезекте ұстайды.",
      "land.how.s3": "Сабақтар", "land.how.s3p": "Теория, сөздер, жаттығу, тыңдалыммен оқу және сөйлеу бөлігі — тақырыпта бес сабақ.",
      "land.how.s4": "Қайталау", "land.how.s4p": "Сақталған сөздер 1 · 3 · 7 · 14 · 30 күн кестесімен есте қалғанша оралып отырады.",
      "land.how.s5": "Емтихан", "land.how.s5p": "Деңгей емтиханы келесі деңгейді және атыңыз жазылған сертификатты ашады.",
      "land.ex.eyebrow": "Тапсырмалар", "land.ex.h": "Әр тапсырма өзін түсіндіреді",
      "land.ex.p": "Жауаптан кейін платформа дұрыс нұсқаны ғана емес, себебін де көрсетеді — таңдалған тілге қарай орысша немесе қазақша.",
      "land.ex.demo": "A2 емтиханынан алынған тапсырма үлгісі",
      "land.ex.answer": "Дұрыс жауап", "land.ex.why": "Неліктен",
      "land.voc.eyebrow": "Сөздік", "land.voc.h": "Сөз бір аудармамен емес, толық келеді",
      "land.voc.p": "Транскрипция, орыс әріптерімен айтылуы, екі тілдегі аудармасы, ағылшынша анықтамасы, нақты мысал және синонимдер — бір карточкада.",
      "land.voc.save": "Менің сөздігіме", "land.voc.syn": "Синонимдер", "land.voc.def": "Мағынасы",
      "land.labs.eyebrow": "Талдаулар", "land.labs.h": "Грамматика, тыңдалым және айтылым — талдауымен",
      "land.labs.p": "Тек тапсырма емес: ереженің түсіндірмесі, тыңдауға арналған мәтін және тіл мен ерінді қалай қою керегі туралы кеңестер.",
      "land.labs.grammar": "Грамматика", "land.labs.listening": "Тыңдалым", "land.labs.pron": "Айтылым",
      "land.labs.gsub": "{n} ереже мен шақ", "land.labs.lsub": "A0-ден C2-ге дейін {n} жазба", "land.labs.psub": "талдауы бар {n} дыбыс",
      "land.rev.eyebrow": "Пікірлер", "land.rev.h": "Студенттердің пікірлері қалай көрінеді",
      "land.rev.p": "Интерфейстің демонстрациялық үлгілері: есімдер мен сандар ойдан алынған. Нағыз пікірлер топ курсты аяқтағанда шығады.",
      "land.rev.demo": "Демо-үлгі",
      "land.rev.n1": "Айым К.", "land.rev.l1": "A2 → B1",
      "land.rev.q1": "Бұрын сөздерді тізіммен жаттап, бір аптада ұмытып қалатынмын. Мұнда карточкалар қайталауға өздері оралады, сондықтан B1 емтиханына дейін есімде қалды.",
      "land.rev.n2": "Данияр Т.", "land.rev.l2": "B1 → B2",
      "land.rev.q2": "Грамматикадағы қазақша түсіндірме бәрін шешті: Present Perfect ережесін жаттамай, бірден түсіндім.",
      "land.rev.n3": "Мадина С.", "land.rev.l3": "A0 → A2",
      "land.rev.q3": "Нөлден бастадым, диагностика шынымен A0 деп көрсетті. Платформаның жоспарымен екі айда A2 емтиханын 91%-ға тапсырдым.",
      "land.faq.eyebrow": "Сұрақтар", "land.faq.h": "Жиі қойылатын сұрақтар",
      "land.faq.q1": "Pinklish деген не және ол кімге арналған?",
      "land.faq.a1": "Бұл — A0-ден C2-ге дейінгі ағылшын тілін үйренуге арналған оқу платформасы, барлық түсіндірме орысша және қазақша берілген. Жобаны Жетісу университетінің ШТҚ-222 тобының студенті «Аударма ісі» мамандығы бойынша курстық жұмыс ретінде жасаған.",
      "land.faq.q2": "Қай деңгейден бастау керек?",
      "land.faq.a2": "Диагностикалық тесттен: A0-ден C2-ге дейінгі 28 сұрақ. Нәтижесі бойынша платформа деңгей ұсынып, алғашқы сабақ жоспарын құрады. Нәтиже төмен көрінсе, деңгейді қайта өтуге болады.",
      "land.faq.q3": "Қазақша аударма не үшін керек?",
      "land.faq.a3": "Талдықорғандық студентке ережені екінші шет тілі арқылы емес, ана тілінде түсіну оңай. Әр сөз, анықтама және грамматика түсіндірмесі орысша да, қазақша да берілген.",
      "land.faq.q4": "Сөздерді қайталау қалай жұмыс істейді?",
      "land.faq.a4": "Сақталған сөз 1, 3, 7, 14 және 30 күннен кейін оралады. Дұрыс жауап берсеңіз — аралық ұзарады, қателессеңіз — сөз циклдің басына қайтып, қателермен жұмыс бөліміне түседі.",
      "land.faq.q5": "Интернет қажет пе?",
      "land.faq.a5": "Сабақтар, сөздік, карточкалар мен емтихандар желісіз жұмыс істейді: прогресс браузеріңізде сақталады. Интернет бейнесабақтарға, онлайн аудармаға және жазба жұмыстарды тексеруге керек.",
      "land.faq.q6": "Бағасы қанша?",
      "land.faq.a6": "Платформа оқу мақсатында жасалған, нақты төлем жүргізілмейді. Free, Plus және Premium тарифтері жазылымның қалай құрылғанын көрсетеді және демо режимде бір басумен қосылады.",
      "land.faq.q7": "Платформаны кім жүргізеді?",
      "land.faq.a7": "Негізін қалаушы — Кенжеғұл Ақбота Мұратқызы, ШТҚ-222 тобы. Оқу материалдарын топ оқытушысы тексереді, оның студенттер тізімі, деңгейлер мен аккаунттар бар жеке кабинеті бар.",
      "land.faq.q8": "Аккаунтты қалай алуға болады?",
      "land.faq.a8": "Аккаунтты топ оқытушысы береді. Платформаны жай ғана қарау үшін кіру экранында демо-қолжетімділік бар: студенттік және оқытушылық.",
      "land.plans.eyebrow": "Жазылым", "land.plans.h": "Үш тариф, барлығы — демонстрациялық",
      "land.plans.p": "Төлем жүргізілмейді және карта деректері сұралмайды: тарифтер жазылымның нақты өнімде қалай құрылғанын көрсетеді.",
      "land.plans.popular": "Жиі таңдалады", "land.plans.cta": "Кабинетте ашу",
      "land.cta": "Тегін бастау", "land.cta2": "Бөлімдерді қарау",
      "land.heroNote": "Оқу жобасы · Жетісу университеті, Талдықорған",
      "land.final.h": "Кабинетті ашып, диагностикадан бастаңыз",
      "land.final.p": "28 сұрақтан тұратын тест A0-ден C2-ге дейінгі деңгейді анықтайды, платформа алғашқы сабақ жоспарын құрады.",
    },
    en: {
      "land.nav.how": "How it works", "land.nav.sections": "Sections", "land.nav.plans": "Pricing", "land.nav.faq": "FAQ",
      "land.title": "English from zero to C2",
      "land.badge": "CEFR A0–C2 · explained in Russian and Kazakh",
      "land.h1": "English from zero to C2 — explained in your own language",
      "land.lead": "Pinklish keeps your level, your vocabulary and your review schedule in one place: words translated into Russian and Kazakh, topics of five lessons each, CEFR exams and a plan for every day.",
      "land.sections.eyebrow": "Platform sections", "land.sections.h": "The whole course in one place",
      "land.sections.p": "Twenty-five sections: from your first word and your pronunciation to CEFR exams, the translators' school and your own mistake log.",
      "land.sections.locked": "Available after you sign in",
      "land.dash.eyebrow": "Your account", "land.dash.h": "The platform walks you through the plan",
      "land.dash.p": "Your account remembers your level, the words due for review and your weakest topics, and offers a short plan every day instead of a vague \u00abstudy some English\u00bb.",
      "land.dash.demo": "This is the student account — an interface demonstration",
      "land.dash.hello": "Good afternoon, Aruzhan", "land.dash.level": "Level", "land.dash.learned": "Words learned",
      "land.dash.streak": "Day streak", "land.dash.accuracy": "Answer accuracy", "land.dash.plan": "Today's plan",
      "land.dash.weak": "Work on this", "land.dash.activity": "Activity over 13 weeks", "land.dash.tasks": "{a} of {b} tasks",
      "land.dash.p1": "B1 vocabulary", "land.dash.p2": "Grammar: Present Perfect", "land.dash.p3": "Listening: an interview", "land.dash.p4": "Reading: a short story",
      "land.dash.w1": "Present Perfect", "land.dash.w2": "Prepositions of place", "land.dash.w3": "Phrasal verbs",
      "land.count.eyebrow": "Content", "land.count.h": "What is already inside",
      "land.count.p": "Nothing to buy on top: every piece of study material lives in the platform and grows with it.",
      "land.count.words": "words translated into Russian and Kazakh", "land.count.lessons": "lessons across {n} topics",
      "land.count.videos": "video lessons with a walkthrough", "land.count.rules": "grammar rules and tenses", "land.count.exams": "exams across the CEFR levels",
      "land.how.eyebrow": "How it works", "land.how.h": "Five steps from the first sign-in to a certificate",
      "land.how.s1": "Diagnostic", "land.how.s1p": "28 questions from A0 to C2 show which level to start from.",
      "land.how.s2": "Your level", "land.how.s2p": "The platform opens the topics of your level and keeps the rest in reserve.",
      "land.how.s3": "Lessons", "land.how.s3p": "Theory, words, practice, reading with listening and a speaking part — five lessons per topic.",
      "land.how.s4": "Review", "land.how.s4p": "Saved words come back on a 1 \u00b7 3 \u00b7 7 \u00b7 14 \u00b7 30 day schedule until they stick.",
      "land.how.s5": "Exam", "land.how.s5p": "A level exam unlocks the next level and a certificate with your name on it.",
      "land.ex.eyebrow": "Questions", "land.ex.h": "Every question explains itself",
      "land.ex.p": "After you answer, the platform shows not only the right option but the reason behind it \u2014 in Russian or Kazakh, whichever language you picked.",
      "land.ex.demo": "A question from the A2 exam",
      "land.ex.answer": "Correct answer", "land.ex.why": "Why",
      "land.voc.eyebrow": "Dictionary", "land.voc.h": "A word arrives whole, not as a single translation",
      "land.voc.p": "Transcription, pronunciation spelled out in Cyrillic, two translations, an English definition, a real example and synonyms \u2014 on one card.",
      "land.voc.save": "Save to my words", "land.voc.syn": "Synonyms", "land.voc.def": "Meaning",
      "land.labs.eyebrow": "Walkthroughs", "land.labs.h": "Grammar, listening and pronunciation, explained",
      "land.labs.p": "More than drills: the rule itself, a text to listen to, and sound work with hints on where to put your tongue and lips.",
      "land.labs.grammar": "Grammar", "land.labs.listening": "Listening", "land.labs.pron": "Pronunciation",
      "land.labs.gsub": "{n} rules and tenses", "land.labs.lsub": "{n} recordings from A0 to C2", "land.labs.psub": "{n} sounds with a walkthrough",
      "land.rev.eyebrow": "Reviews", "land.rev.h": "What student reviews look like",
      "land.rev.p": "Interface demonstrations: the names and numbers are invented. Real reviews will appear here once the group finishes the course.",
      "land.rev.demo": "Demo example",
      "land.rev.n1": "Aiym K.", "land.rev.l1": "A2 \u2192 B1",
      "land.rev.q1": "I used to learn words from a list and forget them in a week. Here the cards come back for review on their own, so by the B1 exam they had stuck.",
      "land.rev.n2": "Daniyar T.", "land.rev.l2": "B1 \u2192 B2",
      "land.rev.q2": "The Kazakh explanations in the grammar section settled it: I finally understood Present Perfect instead of memorising it.",
      "land.rev.n3": "Madina S.", "land.rev.l3": "A0 \u2192 A2",
      "land.rev.q3": "I started from zero and the diagnostic honestly said A0. Two months on the platform's plan and I passed the A2 exam with 91%.",
      "land.faq.eyebrow": "FAQ", "land.faq.h": "Frequently asked questions",
      "land.faq.q1": "What is Pinklish, and who is it for?",
      "land.faq.a1": "It is a learning platform for English from A0 to C2 where every explanation comes in Russian and Kazakh. It was built by a student of group ShTQ-222 at Zhetysu University as coursework in translation studies.",
      "land.faq.q2": "Which level should I start from?",
      "land.faq.a2": "From the diagnostic: 28 questions spanning A0 to C2. The result suggests a level and builds your first study plan. If it feels too low, you can take it again.",
      "land.faq.q3": "Why the Kazakh translations?",
      "land.faq.a3": "Because a student in Taldykorgan understands a rule faster in their own language than through a second foreign one. Every word, definition and grammar note is given in both Russian and Kazakh.",
      "land.faq.q4": "How does word review work?",
      "land.faq.a4": "A saved word returns after 1, 3, 7, 14 and 30 days. Answer correctly and the interval grows; miss it and the word restarts the cycle and lands in your mistake log.",
      "land.faq.q5": "Do I need an internet connection?",
      "land.faq.a5": "Lessons, the dictionary, flashcards and exams work offline \u2014 your progress is stored in your browser. The connection is needed for video lessons, online translation and writing checks.",
      "land.faq.q6": "What does it cost?",
      "land.faq.a6": "This is a student project and no real payment is taken. The Free, Plus and Premium plans show how a subscription would work and switch on in demo mode with one click.",
      "land.faq.q7": "Who runs the platform?",
      "land.faq.a7": "The founder is Kenzhegul Akbota Muratkyzy, group ShTQ-222. The group's teacher reviews the material and has a separate account with the student list, levels and logins.",
      "land.faq.q8": "How do I get an account?",
      "land.faq.a8": "Accounts are issued by the group teacher. To simply look around, the sign-in screen offers demo access as a student or as a teacher.",
      "land.plans.eyebrow": "Subscription", "land.plans.h": "Three plans, all of them demonstrations",
      "land.plans.p": "No payment is taken and no card details are requested: the plans show how a subscription is organised in a real product.",
      "land.plans.popular": "Most chosen", "land.plans.cta": "Open in the account",
      "land.cta": "Start for free", "land.cta2": "See the sections",
      "land.heroNote": "A student project · Zhetysu University, Taldykorgan",
      "land.final.h": "Open your account and start with the diagnostic",
      "land.final.p": "A 28-question test places you between A0 and C2, and the platform builds your first study plan.",
    },
  });

  const esc = PK.esc;
  const t = (k) => PK.t(k);

  /* Число с анимацией счёта. */
  const num = (value, cls) => `<span class="${cls || ""}" data-ticker="${Number(value) || 0}">${PK.fmtNum(value)}</span>`;

  function hero() {
    return `
    <section class="lp-hero">
      <div class="fx-grid" aria-hidden="true"></div>
      <div class="lp-wrap lp-hero-in">
        <span class="badge pink lp-badge" data-reveal>${esc(t("land.badge"))}</span>
        <h1 data-reveal style="--d:60ms">${esc(t("land.h1")).replace("C2", '<span class="hl">C2</span>')}</h1>
        <p class="lp-lead" data-reveal style="--d:120ms">${esc(t("land.lead"))}</p>
        <div class="lp-cta" data-reveal style="--d:180ms">
          <a class="btn btn-primary btn-lg" href="#/login">${esc(t("land.cta"))}${PK.icon("arrow-right")}</a>
          <a class="btn btn-lg" href="#sections">${esc(t("land.cta2"))}</a>
        </div>
        <p class="lp-note tiny muted" data-reveal style="--d:240ms">${esc(t("land.heroNote"))}</p>
      </div>
    </section>`;
  }

  function finalCta() {
    return `
    <section class="lp-final">
      <div class="lp-wrap">
        <div class="card pad-lg lp-final-card fx-spot" data-reveal>
          <div>
            <h2>${esc(t("land.final.h"))}</h2>
            <p class="soft-text mt8" style="margin:0">${esc(t("land.final.p"))}</p>
          </div>
          <a class="btn btn-primary btn-lg" href="#/login">${esc(t("land.cta"))}${PK.icon("arrow-right")}</a>
        </div>
      </div>
    </section>`;
  }


  /* Русские формы числительных: 1 задание, 2 задания, 5 заданий. */
  const plural = (n, one, few, many) => {
    const a = Math.abs(n) % 100, b = a % 10;
    if (a > 10 && a < 20) return many;
    if (b > 1 && b < 5) return few;
    if (b === 1) return one;
    return many;
  };
  const attempted = (n) => {
    if (PK.lang === "kk") return n + " тапсырма орындалды";
    if (PK.lang === "en") return n + (n === 1 ? " question" : " questions") + " attempted";
    return n + " " + plural(n, "задание", "задания", "заданий") + " пройдено";
  };

  /* Детерминированный псевдослучайный ряд: вид демо не меняется между рендерами. */
  function series(seed, n, max) {
    const out = [];
    let x = seed;
    for (let i = 0; i < n; i++) { x = (x * 1103515245 + 12345) % 2147483648; out.push(Math.floor((x / 2147483648) * (max + 1))); }
    return out;
  }

  const head = (icon, eyebrow, h, p) => `
    <div class="lp-head" data-reveal>
      <span class="lp-eyebrow">${PK.icon(icon)}${esc(t(eyebrow))}</span>
      <h2>${esc(t(h))}</h2>
      ${p ? `<p>${esc(t(p))}</p>` : ""}
    </div>`;

  /* ---------- карта платформы ---------- */
  function sectionsMap() {
    const groups = (PK.NAV || []).map((g, gi) => {
      const items = g.items.filter((id) => PK.PAGES[id] && !PK.PAGES[id].hidden && !PK.PAGES[id].teacherOnly);
      if (!items.length) return "";
      return `
      <div class="card lp-group fx-spot" data-reveal style="--d:${gi * 50}ms">
        <h3>${esc(t(g.label))}</h3>
        <ul>${items.map((id) => `<li>${PK.icon(PK.NAV_ICONS[id] || "circle")}<span>${esc(t("nav." + id))}</span></li>`).join("")}</ul>
      </div>`;
    }).join("");
    return `
    <section id="sections">
      <div class="lp-wrap">
        ${head("layout-grid", "land.sections.eyebrow", "land.sections.h", "land.sections.p")}
        <div class="lp-groups">${groups}</div>
        <p class="tiny muted mt16 row nowrap" data-reveal style="gap:6px">${PK.icon("lock")}<span>${esc(t("land.sections.locked"))}</span></p>
      </div>
    </section>`;
  }

  /* ---------- демо кабинета ---------- */
  function demoDash() {
    const plan = [["land.dash.p1", 20, 20], ["land.dash.p2", 6, 10], ["land.dash.p3", 0, 1], ["land.dash.p4", 0, 1]];
    const weak = [["land.dash.w1", 54, 38], ["land.dash.w2", 61, 24], ["land.dash.w3", 67, 51]];
    const heat = series(7, 91, 4).map((v, i) => `<i class="l${i > 86 ? 0 : v}"></i>`).join("");
    const done = plan.filter((p) => p[1] >= p[2]).length;
    return `
    <section id="dash">
      <div class="lp-wrap">
        ${head("gauge", "land.dash.eyebrow", "land.dash.h", "land.dash.p")}
        <div class="card pad-lg lp-dash fx-beam" data-reveal>
          <div class="lp-dash-top">
            <div><div class="lp-dash-hello">${esc(t("land.dash.hello"))}</div><div class="tiny muted">${esc(t("land.dash.tasks")).replace("{a}", done).replace("{b}", plan.length)}</div></div>
            <span class="lvl">B1</span>
          </div>
          <div class="lp-dash-grid">
            <div class="lp-stat"><span class="label">${esc(t("land.dash.learned"))}</span><b class="value num" data-ticker="1240">1 240</b></div>
            <div class="lp-stat"><span class="label">${esc(t("land.dash.streak"))}</span><b class="value num" data-ticker="18">18</b></div>
            <div class="lp-stat"><span class="label">${esc(t("land.dash.accuracy"))}</span><b class="value num"><span data-ticker="86">86</span>%</b></div>
          </div>
          <div class="lp-dash-cols">
            <div>
              <h4 class="lp-dash-h">${esc(t("land.dash.plan"))}</h4>
              <ul class="lp-plan">${plan.map(([k, a, b]) => `
                <li class="${a >= b ? "done" : ""}"><span class="grow">${esc(t(k))}</span><span class="tiny muted num">${a}/${b}</span>${a >= b ? PK.icon("circle-check") : `<span class="bar thin" style="width:92px"><i style="width:${Math.round((a / b) * 100)}%"></i></span>`}</li>`).join("")}
              </ul>
            </div>
            <div>
              <h4 class="lp-dash-h">${esc(t("land.dash.weak"))}</h4>
              <ul class="lp-weak">${weak.map(([k, pct, n]) => `
                <li><div class="grow"><div>${esc(t(k))}</div><div class="tiny muted">${esc(attempted(n))}</div></div><b class="num">${pct}%</b></li>`).join("")}
              </ul>
            </div>
          </div>
          <div>
            <h4 class="lp-dash-h">${esc(t("land.dash.activity"))}</h4>
            <div class="heat" aria-hidden="true">${heat}</div>
          </div>
        </div>
        <p class="tiny muted center mt12" data-reveal>${esc(t("land.dash.demo"))}</p>
      </div>
    </section>`;
  }

  /* ---------- счётчики по реальному содержанию ---------- */
  function counters() {
    const topics = (PK.topics || []).length;
    const cells = [
      [(PK.words || []).length, t("land.count.words")],
      [topics * 5, t("land.count.lessons").replace("{n}", topics)],
      [(PK.videos || []).length, t("land.count.videos")],
      [(PK.grammar || []).length + (PK.tenses || []).length, t("land.count.rules")],
      [Object.keys(PK.examBank || {}).length, t("land.count.exams")],
    ].filter((c) => c[0] > 0);
    return `
    <section id="content">
      <div class="lp-wrap">
        ${head("library", "land.count.eyebrow", "land.count.h", "land.count.p")}
        <div class="lp-counts">${cells.map(([v, label], i) => `
          <div class="lp-count" data-reveal style="--d:${i * 60}ms"><b class="num">${num(v)}</b><span>${esc(label)}</span></div>`).join("")}
        </div>
      </div>
    </section>`;
  }

  /* ---------- пять шагов ---------- */
  function steps() {
    const list = [["land.how.s1", "land.how.s1p", "compass"], ["land.how.s2", "land.how.s2p", "layers"], ["land.how.s3", "land.how.s3p", "book-open-check"], ["land.how.s4", "land.how.s4p", "repeat"], ["land.how.s5", "land.how.s5p", "file-check"]];
    return `
    <section id="how">
      <div class="lp-wrap">
        ${head("route", "land.how.eyebrow", "land.how.h")}
        <ol class="lp-steps">${list.map(([h, p, ic], i) => `
          <li class="card lp-step fx-spot" data-reveal style="--d:${i * 60}ms">
            <span class="lp-step-n num">${i + 1}</span>
            <h3>${PK.icon(ic)}${esc(t(h))}</h3>
            <p>${esc(t(p))}</p>
          </li>`).join("")}
        </ol>
      </div>
    </section>`;
  }


  /* ---------- пример задания ---------- */
  function exerciseDemo() {
    const bank = (PK.examBank && PK.examBank.A2 && PK.examBank.A2.vocab) || [];
    const q = bank[0] || (PK.diagnostic || [])[0];
    if (!q || !q.options) return "";
    const letters = ["A", "B", "C", "D", "E"];
    return `
    <section id="questions">
      <div class="lp-wrap lp-two">
        ${head("circle-help", "land.ex.eyebrow", "land.ex.h", "land.ex.p")}
        <div class="card pad-lg lp-demo" data-reveal>
          <div class="row between">
            <span class="badge">${esc(t("land.ex.demo"))}</span>
            <span class="lvl">A2</span>
          </div>
          <p class="ex-q" style="margin:16px 0 20px">${esc(q.q)}</p>
          <div class="opts">${q.options.map((o, i) => `
            <div class="opt ${o === q.answer ? "ok" : ""}"><span class="k">${letters[i]}</span><span>${esc(o)}</span>${o === q.answer ? PK.icon("check") : ""}</div>`).join("")}
          </div>
          <div class="feedback ok mt16">
            <h4>${PK.icon("circle-check")}${esc(t("land.ex.why"))}</h4>
            <p>${esc(PK.T(q.explain))}</p>
          </div>
        </div>
      </div>
    </section>`;
  }

  /* ---------- бегущие строки ---------- */
  function marquee() {
    const levels = (PK.LEVELS || []).map((l) => `<span class="lp-mq-item"><b>${esc(l.id)}</b>${esc(PK.L(l))}</span>`).join("");
    const names = (PK.NAV || []).reduce((acc, g) => acc.concat(g.items), [])
      .filter((id) => PK.PAGES[id] && !PK.PAGES[id].hidden && !PK.PAGES[id].teacherOnly)
      .map((id) => `<span class="lp-mq-item">${PK.icon(PK.NAV_ICONS[id] || "circle")}${esc(t("nav." + id))}</span>`).join("");
    return `
    <section class="lp-mq-sec">
      <div class="lp-mq-wrap">
        <div class="fx-marquee pause-hover" style="--speed:34s"><div class="fx-track">${levels}</div></div>
        <div class="fx-marquee pause-hover rev" style="--speed:58s"><div class="fx-track">${names}</div></div>
      </div>
    </section>`;
  }

  /* ---------- карточка слова ---------- */
  function vocabDemo() {
    const words = PK.words || [];
    const w = words.find((x) => x.lvl === "B1" && x.syn && x.syn.length >= 3 && x.ant && x.ant.length && x.def && x.ex)
      || words.find((x) => x.syn && x.syn.length >= 2 && x.def && x.ex) || words[0];
    if (!w) return "";
    const marked = String(w.ex).replace(new RegExp("\\b(" + w.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")\\b", "i"), "\u0001$1\u0002");
    const example = esc(marked).replace("\u0001", '<b>').replace("\u0002", "</b>");
    return `
    <section id="vocabulary">
      <div class="lp-wrap lp-two">
        ${head("book-a", "land.voc.eyebrow", "land.voc.h", "land.voc.p")}
        <div class="card pad-lg lp-word" data-reveal>
          <div class="row between">
            <div>
              <div class="word-en" style="font-size:26px">${esc(w.en)}</div>
              <div class="ipa">${esc(w.ipa)} · ${esc(w.pr)} · ${esc(t("pos." + w.pos) || w.pos)}</div>
            </div>
            <span class="lvl">${esc(w.lvl)}</span>
          </div>
          <div class="lp-word-tr">
            <div><span class="tiny muted">RU</span><b>${esc(w.ru)}</b></div>
            <div><span class="tiny muted">KZ</span><b>${esc(w.kk)}</b></div>
          </div>
          <div><span class="tiny muted">${esc(t("land.voc.def"))}</span><p style="margin:4px 0 0">${esc(w.def)}</p></div>
          <blockquote class="lp-word-ex">${example}</blockquote>
          ${w.syn.length ? `<div><span class="tiny muted">${esc(t("land.voc.syn"))}</span><div class="chips mt8">${w.syn.slice(0, 4).map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div></div>` : ""}
          <div class="row" style="gap:8px"><span class="btn btn-soft btn-sm">${PK.icon("bookmark")}${esc(t("land.voc.save"))}</span><span class="say">${PK.icon("volume-2")}</span></div>
        </div>
      </div>
    </section>`;
  }

  /* ---------- три разбора ---------- */
  function labs() {
    const g = (PK.grammar || [])[0];
    const l = (PK.listening || []).find((x) => x.level === "B1") || (PK.listening || [])[0];
    const pr = PK.pron && PK.pron.sounds && PK.pron.sounds[0];
    const cards = [];
    if (g) cards.push(["book-open-check", t("land.labs.grammar"), t("land.labs.gsub").replace("{n}", (PK.grammar || []).length + (PK.tenses || []).length), PK.L(g.title), PK.T(g.simple)]);
    if (l) cards.push(["headphones", t("land.labs.listening"), t("land.labs.lsub").replace("{n}", (PK.listening || []).length), PK.L(l.title), (l.lines || []).slice(0, 3).map((x) => x.en).join(" · ")]);
    if (pr) cards.push(["mic", t("land.labs.pron"), t("land.labs.psub").replace("{n}", PK.pron.sounds.length), "/" + pr.ipa + "/ · " + PK.T(pr.name), PK.T(pr.tip)]);
    if (!cards.length) return "";
    return `
    <section id="labs">
      <div class="lp-wrap">
        ${head("flask-conical", "land.labs.eyebrow", "land.labs.h", "land.labs.p")}
        <div class="lp-labs">${cards.map(([ic, kind, sub, title, body], i) => `
          <article class="card lp-lab fx-spot" data-reveal style="--d:${i * 70}ms">
            <div class="lp-lab-top">${PK.icon(ic)}<div><b>${esc(kind)}</b><span class="tiny muted">${esc(sub)}</span></div></div>
            <h3>${esc(title)}</h3>
            <p>${esc(body)}</p>
          </article>`).join("")}
        </div>
      </div>
    </section>`;
  }

  /* ---------- демонстрационные отзывы ---------- */
  function reviews() {
    const list = [["land.rev.n1", "land.rev.l1", "land.rev.q1"], ["land.rev.n2", "land.rev.l2", "land.rev.q2"], ["land.rev.n3", "land.rev.l3", "land.rev.q3"]];
    return `
    <section id="reviews">
      <div class="lp-wrap">
        ${head("message-square-quote", "land.rev.eyebrow", "land.rev.h", "land.rev.p")}
        <div class="lp-reviews">${list.map(([n, lv, q], i) => `
          <figure class="card lp-review fx-spot" data-reveal style="--d:${i * 70}ms">
            <span class="badge lp-demo-badge">${PK.icon("flask-conical")}${esc(t("land.rev.demo"))}</span>
            <blockquote>${esc(t(q))}</blockquote>
            <figcaption><b>${esc(t(n))}</b><span class="tiny muted">${esc(t(lv))}</span></figcaption>
          </figure>`).join("")}
        </div>
      </div>
    </section>`;
  }

  /* ---------- вопросы ---------- */
  function faq() {
    const items = [1, 2, 3, 4, 5, 6, 7, 8];
    return `
    <section id="faq">
      <div class="lp-wrap lp-faq-wrap">
        ${head("circle-question-mark", "land.faq.eyebrow", "land.faq.h")}
        <div class="lp-faq">${items.map((i) => `
          <details class="acc" data-reveal>
            <summary>${esc(t("land.faq.q" + i))}${PK.icon("plus")}</summary>
            <div class="acc-body">${esc(t("land.faq.a" + i))}</div>
          </details>`).join("")}
        </div>
      </div>
    </section>`;
  }

  /* ---------- тарифы ---------- */
  function plans() {
    const feats = { free: "prc.f.free", plus: "prc.f.plus", premium: "prc.f.premium" };
    return `
    <section id="plans">
      <div class="lp-wrap">
        ${head("gem", "land.plans.eyebrow", "land.plans.h", "land.plans.p")}
        <div class="lp-plans">${(PK.PLANS || []).map((pl, i) => {
          const list = PK.t(feats[pl.id]);
          return `
          <div class="card pad-lg plan ${pl.id === "plus" ? "featured" : ""} fx-spot" data-reveal style="--d:${i * 70}ms">
            <div class="row between">
              <h3>${esc(pl.name)}</h3>
              ${pl.id === "plus" ? `<span class="badge pink">${esc(t("land.plans.popular"))}</span>` : ""}
            </div>
            <div><span class="price num">${pl.price ? PK.fmtNum(pl.price) : "0"}</span> <span class="small muted">${esc(pl.price ? t("prc.month") : t("prc.free"))}</span></div>
            <ul>${(Array.isArray(list) ? list : []).map((f) => `<li>${PK.icon("check")}<span>${esc(f)}</span></li>`).join("")}</ul>
            <a class="btn ${pl.id === "plus" ? "btn-primary" : ""} btn-block" href="#/login">${esc(t("land.plans.cta"))}</a>
          </div>`;
        }).join("")}
        </div>
      </div>
    </section>`;
  }

  PK.landingSections = [hero, sectionsMap, demoDash, counters, steps, exerciseDemo, marquee, vocabDemo, labs, reviews, faq, plans, finalCta];

  PK.renderLanding = () => {
    document.title = PK.t("land.title") + " · Pinklish";
    const root = document.getElementById("root");
    root.innerHTML = `<div class="lp">${PK.publicNavHTML()}<main>${PK.landingSections.map((f) => {
      try { return f(); } catch (err) { console.error("landing section", err); return ""; }
    }).join("")}</main>${PK.publicFootHTML()}</div>`;
    PK.icons(root);
    PK.fx.mount(root);
    PK.wirePublic(root, PK.renderLanding);
    PK.$$('.lp a[href^="#"]:not([href^="#/"])', root).forEach((a) => (a.onclick = (e) => {
      const target = document.getElementById(a.getAttribute("href").slice(1));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: PK.fx.reduced() ? "auto" : "smooth", block: "start" });
    }));
    window.scrollTo(0, 0);
  };
})();
