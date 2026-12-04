/* Pinklish — grammar reference: 29 topics + 12 tenses table. */
(function () {
  "use strict";
  const ROOT = typeof window !== "undefined" ? window : globalThis;
  const PK = (ROOT.PK = ROOT.PK || {});

  const K = {
    ch: { ru: "Выберите правильный вариант", kk: "Дұрыс нұсқаны таңдаңыз" },
    te: { ru: "Выберите правильное время", kk: "Дұрыс шақты таңдаңыз" },
    er: { ru: "Найдите ошибку", kk: "Қатені табыңыз" },
    co: { ru: "Исправьте предложение", kk: "Сөйлемді түзетіңіз" },
    fi: { ru: "Вставьте правильную форму", kk: "Дұрыс форманы қойыңыз" },
    or: { ru: "Составьте предложение", kk: "Сөйлем құраңыз" },
  };
  const c = (k, q, options, answer, ru, kk) => ({ type: "choice", kind: K[k], q, options, answer, explain: { ru, kk } });
  const n = (k, q, answer, ru, kk) => ({ type: "input", kind: K[k], q, answer, explain: { ru, kk } });
  const o = (q, answer, ru, kk) => ({ type: "order", kind: K.or, q, answer, explain: { ru, kk } });
  const G = [];

  /* ---------- PRESENT SIMPLE ---------- */
  G.push({
    id: "present-simple", level: "A1", group: "tenses",
    title: { ru: "Present Simple — настоящее простое время", kk: "Present Simple — жай осы шақ", en: "Present Simple" },
    simple: {
      ru: "Present Simple — время для привычек, фактов и расписаний. Мы говорим о том, что происходит регулярно или верно всегда. С he, she, it к глаголу добавляется -s или -es.",
      kk: "Present Simple — әдеттерді, фактілерді және кестелерді білдіретін шақ. Ол үнемі болатын немесе әрқашан ақиқат болып табылатын нәрселер туралы айтады. He, she, it кезінде етістікке -s немесе -es жалғанады.",
    },
    formula: ["S + V / V-s(es)", "S + do/does + not + V", "Do/Does + S + V?"],
    rules: {
      ru: [
        "С I, you, we, they глагол стоит в начальной форме: I work, they live.",
        "С he, she, it добавляем -s: she works, it rains.",
        "После -s, -sh, -ch, -x, -o добавляем -es: watches, goes, fixes.",
        "Согласная + y → -ies: study → studies; гласная + y → просто -s: play → plays.",
        "Отрицание и вопрос строятся с do/does; после does глагол без -s: She doesn't work. Does he live here?",
        "Маркеры: always, usually, often, sometimes, never, every day. Наречия частоты ставятся перед смысловым глаголом.",
      ],
      kk: [
        "I, you, we, they кезінде етістік бастапқы формада тұрады: I work, they live.",
        "He, she, it кезінде етістікке -s жалғанады: she works, it rains.",
        "-s, -sh, -ch, -x, -o әріптерінен кейін -es жалғанады: watches, goes, fixes.",
        "Дауыссыз + y → -ies: study → studies; дауысты + y → тек -s: play → plays.",
        "Болымсыз және сұраулы сөйлемдер do/does арқылы жасалады; does-тан кейін етістікке -s жалғанбайды: She doesn't work. Does he live here?",
        "Белгі сөздер: always, usually, often, sometimes, never, every day. Жиілік үстеулері негізгі етістіктің алдына қойылады.",
      ],
    },
    examples: [
      { en: "I drink coffee every morning.", ru: "Я пью кофе каждое утро.", kk: "Мен күнде таңертең кофе ішемін." },
      { en: "She studies at the university.", ru: "Она учится в университете.", kk: "Ол университетте оқиды." },
      { en: "We don't live in Almaty.", ru: "Мы не живём в Алматы.", kk: "Біз Алматыда тұрмаймыз." },
      { en: "Does your sister speak English?", ru: "Твоя сестра говорит по-английски?", kk: "Әпкең ағылшынша сөйлей ме?" },
      { en: "The shop opens at nine.", ru: "Магазин открывается в девять.", kk: "Дүкен сағат тоғызда ашылады." },
      { en: "Water boils at 100 degrees.", ru: "Вода кипит при 100 градусах.", kk: "Су 100 градуста қайнайды." },
      { en: "My friends never eat fast food.", ru: "Мои друзья никогда не едят фастфуд.", kk: "Достарым ешқашан фастфуд жемейді." },
    ],
    exceptions: {
      ru: ["have → has: she has a car.", "go → goes, do → does.", "Глаголы состояния (know, like, want, love) обычно не ставятся в Continuous: I know, а не I am knowing."],
      kk: ["have → has: she has a car.", "go → goes, do → does.", "Күйді білдіретін етістіктер (know, like, want, love) әдетте Continuous-та қолданылмайды: I am knowing емес, I know."],
    },
    mistakes: [
      { wrong: "She work in a bank.", right: "She works in a bank.", ru: "С she к глаголу нужно добавить -s.", kk: "She кезінде етістікке -s жалғану керек." },
      { wrong: "He don't like tea.", right: "He doesn't like tea.", ru: "С he/she/it используется doesn't.", kk: "He/she/it кезінде doesn't қолданылады." },
      { wrong: "Does she lives here?", right: "Does she live here?", ru: "После does глагол без -s.", kk: "Does-тан кейін етістік -s-сыз тұрады." },
      { wrong: "I every day go to university.", right: "I go to university every day.", ru: "Every day ставится в конец предложения.", kk: "Every day сөйлемнің соңына қойылады." },
    ],
    tasks: [
      c("ch", "She ___ to music every evening.", ["listen", "listens", "listening", "is listen"], "listens", "He/she/it → глагол + -s.", "He/she/it → етістік + -s."),
      n("fi", "My brother ___ (watch) TV every evening.", "watches", "После -ch добавляем -es: watches.", "-ch-тан кейін -es жалғанады: watches."),
      c("ch", "___ you like pizza?", ["Do", "Does", "Are", "Is"], "Do", "С you вопрос начинается с Do.", "You кезінде сұрақ Do-дан басталады."),
      n("co", "He don't play football.", ["He doesn't play football.", "He does not play football."], "С he — doesn't.", "He кезінде doesn't қолданылады."),
      c("er", "She often go to the gym.", ["She", "often", "go", "the gym"], "go", "Нужно goes: с she глагол получает -es.", "Goes болуы керек: she кезінде етістікке -es жалғанады."),
      o({ ru: "Мы обычно ужинаем в семь.", kk: "Біз әдетте сағат жетіде кешкі ас ішеміз." }, "We usually have dinner at seven.", "Наречие usually стоит перед глаголом.", "Usually үстеуі етістіктің алдында тұрады."),
    ],
    test: [
      c("te", "The sun ___ in the east.", ["rise", "rises", "is rising", "rose"], "rises", "Научный факт — Present Simple, с it → -s.", "Ғылыми факт — Present Simple, it кезінде -s жалғанады."),
      c("ch", "My parents ___ in Shymkent.", ["lives", "live", "living", "is live"], "live", "Parents = they, глагол без -s.", "Parents = they, етістік -s-сыз."),
      c("ch", "___ he work on Saturdays?", ["Do", "Does", "Is", "Has"], "Does", "С he в вопросе — Does.", "He кезінде сұрақта Does қолданылады."),
      n("fi", "She ___ (study) English every day.", "studies", "Согласная + y → -ies.", "Дауыссыз + y → -ies."),
      c("er", "Does she speaks French?", ["Does", "she", "speaks", "French"], "speaks", "После does — speak без -s.", "Does-тан кейін -s-сыз speak болады."),
      n("co", "They doesn't eat meat.", ["They don't eat meat.", "They do not eat meat."], "С they — don't.", "They кезінде don't қолданылады."),
      c("te", "I ___ coffee every morning.", ["drink", "am drinking", "drank", "have drunk"], "drink", "Every morning — привычка, Present Simple.", "Every morning — әдет, Present Simple."),
      o({ ru: "Она никогда не пьёт кофе.", kk: "Ол ешқашан кофе ішпейді." }, "She never drinks coffee.", "Never уже отрицание, поэтому doesn't не нужен.", "Never өзі болымсыздық білдіреді, сондықтан doesn't керек емес."),
    ],
  });

  /* ---------- PRESENT CONTINUOUS ---------- */
  G.push({
    id: "present-continuous", level: "A1", group: "tenses",
    title: { ru: "Present Continuous — настоящее длительное время", kk: "Present Continuous — созылыңқы осы шақ", en: "Present Continuous" },
    simple: {
      ru: "Present Continuous описывает действие, которое происходит прямо сейчас или в текущий период. Также им выражают планы на ближайшее будущее. Формула: am/is/are + глагол с -ing.",
      kk: "Present Continuous дәл қазір немесе осы кезеңде болып жатқан іс-әрекетті білдіреді. Сондай-ақ жақын болашақтағы жоспарларды айтуға қолданылады. Формуласы: am/is/are + етістік + -ing.",
    },
    formula: ["S + am/is/are + V-ing", "S + am/is/are + not + V-ing", "Am/Is/Are + S + V-ing?"],
    rules: {
      ru: [
        "I am, he/she/it is, we/you/they are + глагол с -ing.",
        "Действие в момент речи: now, right now, at the moment, Look!, Listen!",
        "Временная ситуация: I'm living with my aunt this month.",
        "Запланированное будущее: We're meeting tomorrow.",
        "Правописание: -e выпадает (make → making), после краткой гласной согласная удваивается (run → running), -ie → -ying (lie → lying).",
        "Глаголы состояния (know, want, like, love, understand, believe) обычно не ставятся в Continuous.",
      ],
      kk: [
        "I am, he/she/it is, we/you/they are + етістік + -ing.",
        "Сөйлеп тұрған сәттегі іс-әрекет: now, right now, at the moment, Look!, Listen!",
        "Уақытша жағдай: I'm living with my aunt this month.",
        "Жоспарланған болашақ: We're meeting tomorrow.",
        "Жазылуы: соңғы -e түсіп қалады (make → making), қысқа дауыстыдан кейін дауыссыз екі еселенеді (run → running), -ie → -ying (lie → lying).",
        "Күйді білдіретін етістіктер (know, want, like, love, understand, believe) әдетте Continuous-та қолданылмайды.",
      ],
    },
    examples: [
      { en: "I'm reading a book now.", ru: "Я сейчас читаю книгу.", kk: "Мен қазір кітап оқып отырмын." },
      { en: "Look! It's snowing.", ru: "Смотри! Идёт снег.", kk: "Қара! Қар жауып тұр." },
      { en: "She isn't working today.", ru: "Она сегодня не работает.", kk: "Ол бүгін жұмыс істемейді." },
      { en: "Are you listening to me?", ru: "Ты меня слушаешь?", kk: "Сен мені тыңдап отырсың ба?" },
      { en: "We're meeting our teacher tomorrow.", ru: "Завтра мы встречаемся с преподавателем.", kk: "Біз ертең мұғаліммен кездесеміз." },
      { en: "They are preparing for the exam this week.", ru: "На этой неделе они готовятся к экзамену.", kk: "Олар осы аптада емтиханға дайындалып жатыр." },
    ],
    exceptions: {
      ru: ["Глаголы состояния: I know (не I'm knowing), I want, I like.", "have = «иметь» не ставится в Continuous, но в выражениях можно: I'm having lunch (я обедаю).", "think = «считать» — Simple (I think you're right); think = «обдумывать» — Continuous (I'm thinking about it)."],
      kk: ["Күй етістіктері: I'm knowing емес, I know; I want, I like.", "have = «ие болу» мағынасында Continuous-та қолданылмайды, бірақ тіркестерде болады: I'm having lunch (түскі ас ішіп отырмын).", "think = «деп ойлау» — Simple (I think you're right); think = «ойлану» — Continuous (I'm thinking about it)."],
    },
    mistakes: [
      { wrong: "I reading now.", right: "I'm reading now.", ru: "Пропущен вспомогательный глагол am.", kk: "Am көмекші етістігі түсіп қалған." },
      { wrong: "She is knowing the answer.", right: "She knows the answer.", ru: "know — глагол состояния, нужен Present Simple.", kk: "Know — күй етістігі, Present Simple керек." },
      { wrong: "They are siting in the café.", right: "They are sitting in the café.", ru: "sit → sitting: согласная удваивается.", kk: "sit → sitting: дауыссыз екі еселенеді." },
    ],
    tasks: [
      c("te", "Listen! Somebody ___ at the door.", ["knocks", "is knocking", "knock", "knocked"], "is knocking", "Listen! — действие сейчас.", "Listen! — дәл қазіргі іс-әрекет."),
      n("fi", "She ___ (write) an email right now.", ["is writing", "'s writing"], "Right now → is + writing (e выпадает).", "Right now → is + writing (e түсіп қалады)."),
      c("ch", "___ they watching a film?", ["Is", "Are", "Do", "Am"], "Are", "С they — are.", "They кезінде are қолданылады."),
      c("er", "I am understanding you now.", ["I", "am understanding", "you", "now"], "am understanding", "understand не ставится в Continuous: I understand you now.", "Understand Continuous-та қолданылмайды: I understand you now."),
      n("co", "He are playing tennis.", ["He is playing tennis.", "He's playing tennis."], "С he — is.", "He кезінде is қолданылады."),
      o({ ru: "Мы сейчас не работаем.", kk: "Біз қазір жұмыс істеп жатқан жоқпыз." }, "We aren't working now.", "Отрицание: are + not + V-ing.", "Болымсыз түрі: are + not + V-ing."),
    ],
    test: [
      c("te", "I ___ my homework at the moment.", ["do", "am doing", "does", "did"], "am doing", "At the moment — Present Continuous.", "At the moment — Present Continuous."),
      c("te", "She usually ___ the bus, but today she ___.", ["takes / is walking", "is taking / walks", "takes / walks", "is taking / is walking"], "takes / is walking", "usually — Simple, today (сейчас) — Continuous.", "usually — Simple, today (қазір) — Continuous."),
      n("fi", "Look! The children ___ (swim) in the lake.", ["are swimming", "'re swimming"], "swim → swimming, с children — are.", "swim → swimming, children кезінде are."),
      c("ch", "Why ___ you crying?", ["is", "are", "do", "am"], "are", "С you — are.", "You кезінде are."),
      c("er", "She is liking this song.", ["She", "is liking", "this", "song"], "is liking", "like — глагол состояния: She likes this song.", "Like — күй етістігі: She likes this song."),
      n("co", "They is talking on the phone.", ["They are talking on the phone.", "They're talking on the phone."], "С they — are.", "They кезінде are."),
      c("ch", "make → ___", ["makeing", "making", "makking", "maked"], "making", "Немое -e выпадает перед -ing.", "Соңғы -e -ing алдында түсіп қалады."),
      o({ ru: "Ты сейчас слушаешь музыку?", kk: "Сен қазір музыка тыңдап отырсың ба?" }, "Are you listening to music now?", "Вопрос: Are + you + V-ing.", "Сұрақ: Are + you + V-ing."),
    ],
  });

  /* ---------- PRESENT PERFECT ---------- */
  G.push({
    id: "present-perfect", level: "A2", group: "tenses",
    title: { ru: "Present Perfect — настоящее совершённое время", kk: "Present Perfect — аяқталған осы шақ", en: "Present Perfect" },
    simple: {
      ru: "Present Perfect связывает прошлое с настоящим: действие уже произошло, а его результат важен сейчас. Точное время не называется. Формула: have/has + третья форма глагола (V3).",
      kk: "Present Perfect өткенді қазіргімен байланыстырады: іс-әрекет болып қойған, ал оның нәтижесі қазір маңызды. Нақты уақыт аталмайды. Формуласы: have/has + етістіктің үшінші формасы (V3).",
    },
    formula: ["S + have/has + V3", "S + have/has + not + V3", "Have/Has + S + V3?"],
    rules: {
      ru: [
        "I/you/we/they have, he/she/it has + V3 (worked, seen, done).",
        "Результат в настоящем: I've lost my keys (ключей нет сейчас).",
        "Жизненный опыт: Have you ever been to London?",
        "Действие началось в прошлом и продолжается сейчас (for, since): I've known her for five years.",
        "Маркеры: already, just, yet, ever, never, recently, so far, this week.",
        "Нельзя с точным прошедшим временем (yesterday, last year, in 2020, ago) — там нужен Past Simple.",
      ],
      kk: [
        "I/you/we/they have, he/she/it has + V3 (worked, seen, done).",
        "Қазіргі нәтиже: I've lost my keys (кілттер қазір жоқ).",
        "Өмірлік тәжірибе: Have you ever been to London?",
        "Өткенде басталып, әлі жалғасып жатқан іс-әрекет (for, since): I've known her for five years.",
        "Белгі сөздер: already, just, yet, ever, never, recently, so far, this week.",
        "Нақты өткен уақытпен (yesterday, last year, in 2020, ago) қолданылмайды — онда Past Simple керек.",
      ],
    },
    examples: [
      { en: "I have already finished my essay.", ru: "Я уже закончила эссе.", kk: "Мен эссемді әлдеқашан аяқтадым." },
      { en: "She has never been to Paris.", ru: "Она никогда не была в Париже.", kk: "Ол Парижде ешқашан болған емес." },
      { en: "Have you seen my phone?", ru: "Ты не видела мой телефон?", kk: "Менің телефонымды көрдің бе?" },
      { en: "We haven't decided yet.", ru: "Мы ещё не решили.", kk: "Біз әлі шешкен жоқпыз." },
      { en: "They have lived here since 2019.", ru: "Они живут здесь с 2019 года.", kk: "Олар мұнда 2019 жылдан бері тұрады." },
      { en: "He has just left.", ru: "Он только что ушёл.", kk: "Ол жаңа ғана кетті." },
    ],
    exceptions: {
      ru: ["been и gone: She has been to Astana (была и вернулась); She has gone to Astana (уехала и сейчас там).", "yet — в отрицаниях и вопросах, в конце; already — в утверждениях, перед V3.", "У неправильных глаголов особая V3: go – gone, see – seen, write – written."],
      kk: ["been және gone: She has been to Astana (барып қайтты); She has gone to Astana (кетті, қазір сонда).", "yet — болымсыз және сұраулы сөйлемдерде, соңында; already — болымды сөйлемде, V3 алдында.", "Бұрыс етістіктердің V3 формасы ерекше: go – gone, see – seen, write – written."],
    },
    mistakes: [
      { wrong: "I have seen him yesterday.", right: "I saw him yesterday.", ru: "С yesterday нужен Past Simple.", kk: "Yesterday сөзімен Past Simple қолданылады." },
      { wrong: "She have finished.", right: "She has finished.", ru: "С she — has.", kk: "She кезінде has қолданылады." },
      { wrong: "I know him since 2015.", right: "I have known him since 2015.", ru: "Период до настоящего с since — Present Perfect.", kk: "Since арқылы қазірге дейінгі кезең — Present Perfect." },
    ],
    tasks: [
      c("ch", "She ___ her homework already.", ["has done", "have done", "did", "does"], "has done", "already + has + V3.", "already + has + V3."),
      c("te", "I ___ this film. Let's watch something else.", ["have seen", "saw", "see", "am seeing"], "have seen", "Опыт, важный сейчас — Present Perfect.", "Қазір маңызды тәжірибе — Present Perfect."),
      n("fi", "They ___ (not / finish) the project yet.", ["haven't finished", "have not finished"], "yet в отрицании — haven't + V3.", "Болымсыз сөйлемдегі yet — haven't + V3."),
      c("ch", "We have lived here ___ ten years.", ["since", "for", "ago", "during"], "for", "for + период (ten years).", "for + уақыт аралығы (ten years)."),
      c("er", "I have met her last week.", ["I", "have met", "her", "last week"], "have met", "С last week — Past Simple: I met her last week.", "Last week кезінде Past Simple: I met her last week."),
      o({ ru: "Ты когда-нибудь была в Лондоне?", kk: "Сен Лондонда болған кезің бар ма?" }, "Have you ever been to London?", "ever ставится между подлежащим и V3.", "Ever бастауыш пен V3 арасына қойылады."),
    ],
    test: [
      c("te", "I ___ my keys. I can't open the door.", ["lost", "have lost", "lose", "am losing"], "have lost", "Результат сейчас — Present Perfect.", "Қазіргі нәтиже — Present Perfect."),
      c("te", "She ___ to Turkey in 2022.", ["has been", "went", "has gone", "goes"], "went", "in 2022 — точное время, Past Simple.", "in 2022 — нақты уақыт, Past Simple."),
      c("ch", "Has he called you ___?", ["already", "yet", "just", "since"], "yet", "yet — в вопросе, в конце.", "Yet сұрақтың соңында қолданылады."),
      n("fi", "He ___ (just / arrive).", ["has just arrived", "'s just arrived"], "just стоит между has и V3.", "Just has пен V3 арасында тұрады."),
      c("ch", "I've known Aliya ___ 2018.", ["for", "since", "from", "ago"], "since", "since + точка отсчёта (2018).", "since + басталған уақыт (2018)."),
      c("er", "Have you ever went to Japan?", ["Have", "you", "ever", "went"], "went", "Нужна V3: been (Have you ever been to Japan?).", "V3 керек: been (Have you ever been to Japan?)."),
      n("co", "She have written three books.", ["She has written three books.", "She's written three books."], "С she — has.", "She кезінде has."),
      o({ ru: "Мы ещё не ели.", kk: "Біз әлі тамақ ішкен жоқпыз." }, "We haven't eaten yet.", "yet в конце отрицательного предложения.", "Yet болымсыз сөйлемнің соңында тұрады."),
    ],
  });

  /* ---------- PRESENT PERFECT CONTINUOUS ---------- */
  G.push({
    id: "present-perfect-continuous", level: "B1", group: "tenses",
    title: { ru: "Present Perfect Continuous — настоящее совершённое длительное", kk: "Present Perfect Continuous — аяқталған созылыңқы осы шақ", en: "Present Perfect Continuous" },
    simple: {
      ru: "Это время показывает действие, которое началось в прошлом и длится до сих пор или только что закончилось. Важен процесс и его длительность. Формула: have/has been + V-ing.",
      kk: "Бұл шақ өткенде басталып, әлі жалғасып жатқан немесе жаңа ғана аяқталған іс-әрекетті білдіреді. Мұнда процесс пен оның ұзақтығы маңызды. Формуласы: have/has been + V-ing.",
    },
    formula: ["S + have/has been + V-ing", "S + have/has not been + V-ing", "Have/Has + S + been + V-ing?"],
    rules: {
      ru: [
        "I/you/we/they have been, he/she/it has been + V-ing.",
        "Длительность до настоящего момента с for и since: I've been studying for two hours.",
        "Вопрос о длительности — How long: How long have you been waiting?",
        "Видимый результат недавнего процесса: Your eyes are red. Have you been crying?",
        "Present Perfect — результат (I've written three letters), Perfect Continuous — процесс (I've been writing letters all morning).",
        "Глаголы состояния (know, like, own) не используются — вместо них Present Perfect: I've known him for years.",
      ],
      kk: [
        "I/you/we/they have been, he/she/it has been + V-ing.",
        "Қазіргі сәтке дейінгі ұзақтық for және since арқылы: I've been studying for two hours.",
        "Ұзақтық туралы сұрақ — How long: How long have you been waiting?",
        "Жақында болған процестің көрінетін нәтижесі: Your eyes are red. Have you been crying?",
        "Present Perfect — нәтиже (I've written three letters), Perfect Continuous — процесс (I've been writing letters all morning).",
        "Күй етістіктері (know, like, own) қолданылмайды — орнына Present Perfect: I've known him for years.",
      ],
    },
    examples: [
      { en: "I have been learning English for three years.", ru: "Я учу английский уже три года.", kk: "Мен ағылшын тілін үш жылдан бері оқып келемін." },
      { en: "She has been working here since March.", ru: "Она работает здесь с марта.", kk: "Ол мұнда наурыздан бері жұмыс істеп келеді." },
      { en: "How long have you been waiting?", ru: "Сколько ты уже ждёшь?", kk: "Сен қанша уақыттан бері күтіп тұрсың?" },
      { en: "It has been raining all day.", ru: "Весь день идёт дождь.", kk: "Күні бойы жаңбыр жауып тұр." },
      { en: "We haven't been sleeping well lately.", ru: "В последнее время мы плохо спим.", kk: "Соңғы кезде біз жақсы ұйықтай алмай жүрміз." },
      { en: "You look tired. Have you been running?", ru: "Ты выглядишь уставшей. Ты бегала?", kk: "Шаршаған сияқтысың. Жүгірдің бе?" },
    ],
    exceptions: {
      ru: ["Глаголы состояния (know, believe, have = «иметь») — только Present Perfect.", "live и work можно в обоих временах почти без разницы: I've lived / I've been living here for years."],
      kk: ["Күй етістіктері (know, believe, have = «ие болу») — тек Present Perfect.", "Live және work екі шақта да айтарлықтай айырмашылықсыз қолданылады: I've lived / I've been living here for years."],
    },
    mistakes: [
      { wrong: "I am waiting for an hour.", right: "I have been waiting for an hour.", ru: "Длительность до сейчас — Perfect Continuous, а не Present Continuous.", kk: "Қазірге дейінгі ұзақтық — Present Continuous емес, Perfect Continuous." },
      { wrong: "She has been knowing him for years.", right: "She has known him for years.", ru: "know не ставится в Continuous.", kk: "Know Continuous-та қолданылмайды." },
      { wrong: "How long are you studying here?", right: "How long have you been studying here?", ru: "How long + до сейчас → have been + V-ing.", kk: "How long + қазірге дейін → have been + V-ing." },
    ],
    tasks: [
      c("te", "I ___ for you for forty minutes!", ["wait", "am waiting", "have been waiting", "waited"], "have been waiting", "for + период до сейчас — Perfect Continuous.", "for + қазірге дейінгі уақыт — Perfect Continuous."),
      n("fi", "She ___ (study) since morning.", ["has been studying", "'s been studying"], "since + до сейчас → has been + V-ing.", "since + қазірге дейін → has been + V-ing."),
      c("ch", "How long ___ they been living in Astana?", ["have", "has", "are", "did"], "have", "С they — have been.", "They кезінде have been."),
      c("te", "I ___ three essays this week.", ["have written", "have been writing", "write", "am writing"], "have written", "Количество (three) — результат, Present Perfect.", "Сан (three) — нәтиже, Present Perfect."),
      c("er", "He has been knowing her since school.", ["He", "has been knowing", "her", "since school"], "has been knowing", "know — глагол состояния: He has known her.", "Know — күй етістігі: He has known her."),
      o({ ru: "Мы ждём автобус уже двадцать минут.", kk: "Біз автобусты жиырма минуттан бері күтіп тұрмыз." }, "We have been waiting for the bus for twenty minutes.", "have been + V-ing + for + период.", "have been + V-ing + for + уақыт аралығы."),
    ],
    test: [
      c("te", "It ___ since morning, and the streets are wet.", ["rains", "is raining", "has been raining", "rained"], "has been raining", "since morning — процесс до сейчас.", "since morning — қазірге дейінгі процесс."),
      c("ch", "She has been working here ___ 2021.", ["for", "since", "ago", "during"], "since", "since + год.", "since + жыл."),
      n("fi", "They ___ (talk) on the phone for an hour.", ["have been talking", "'ve been talking"], "for an hour — Perfect Continuous.", "for an hour — Perfect Continuous."),
      c("te", "You're out of breath. ___", ["Have you been running?", "Do you run?", "Did you run tomorrow?", "Are you run?"], "Have you been running?", "Видимый результат недавнего процесса.", "Жақындағы процестің көрінетін нәтижесі."),
      c("te", "I ___ him for ten years.", ["have been knowing", "have known", "know", "am knowing"], "have known", "know — только Present Perfect.", "Know — тек Present Perfect."),
      c("er", "How long are you learning English?", ["How long", "are you learning", "English"], "are you learning", "Нужно have you been learning.", "Have you been learning болуы керек."),
      n("co", "She is working here since May.", ["She has been working here since May.", "She's been working here since May."], "since + до сейчас → has been working.", "since + қазірге дейін → has been working."),
      o({ ru: "Как долго ты учишь английский?", kk: "Сен ағылшын тілін қанша уақыттан бері оқып жүрсің?" }, "How long have you been learning English?", "How long + have + you + been + V-ing.", "How long + have + you + been + V-ing."),
    ],
  });

  /* ---------- PAST SIMPLE ---------- */
  G.push({
    id: "past-simple", level: "A1", group: "tenses",
    title: { ru: "Past Simple — прошедшее простое время", kk: "Past Simple — жай өткен шақ", en: "Past Simple" },
    simple: {
      ru: "Past Simple — время для завершённых действий в прошлом, когда понятно, когда это было. Правильные глаголы получают -ed, у неправильных своя вторая форма (V2). В отрицаниях и вопросах помогает did.",
      kk: "Past Simple — өткенде аяқталған, уақыты белгілі іс-әрекеттерге арналған шақ. Дұрыс етістіктерге -ed жалғанады, бұрыс етістіктердің өз екінші формасы (V2) бар. Болымсыз және сұраулы сөйлемдерде did көмектеседі.",
    },
    formula: ["S + V-ed / V2", "S + did not + V", "Did + S + V?"],
    rules: {
      ru: [
        "Правильные глаголы: V + -ed (work → worked, live → lived, study → studied, stop → stopped).",
        "Неправильные глаголы берут вторую форму: go → went, see → saw, buy → bought.",
        "Форма одинакова для всех лиц: I/she/they worked.",
        "Отрицание: didn't + начальная форма: She didn't go.",
        "Вопрос: Did + S + начальная форма: Did you call him?",
        "Маркеры: yesterday, last week/year, ago, in 2020, when I was a child.",
      ],
      kk: [
        "Дұрыс етістіктер: V + -ed (work → worked, live → lived, study → studied, stop → stopped).",
        "Бұрыс етістіктер екінші формада тұрады: go → went, see → saw, buy → bought.",
        "Барлық жақта форма бірдей: I/she/they worked.",
        "Болымсыз түрі: didn't + бастапқы форма: She didn't go.",
        "Сұраулы түрі: Did + S + бастапқы форма: Did you call him?",
        "Белгі сөздер: yesterday, last week/year, ago, in 2020, when I was a child.",
      ],
    },
    examples: [
      { en: "I visited my grandmother last weekend.", ru: "В прошлые выходные я навестила бабушку.", kk: "Өткен демалыста әжеме барып қайттым." },
      { en: "She bought a new dress yesterday.", ru: "Вчера она купила новое платье.", kk: "Ол кеше жаңа көйлек сатып алды." },
      { en: "We didn't see the film.", ru: "Мы не посмотрели фильм.", kk: "Біз фильмді көрмедік." },
      { en: "Did you pass the exam?", ru: "Ты сдала экзамен?", kk: "Емтиханды тапсырдың ба?" },
      { en: "They moved to Astana two years ago.", ru: "Они переехали в Астану два года назад.", kk: "Олар екі жыл бұрын Астанаға көшті." },
      { en: "When I was a child, I lived in a village.", ru: "В детстве я жила в деревне.", kk: "Бала кезімде ауылда тұрдым." },
    ],
    exceptions: {
      ru: ["to be: was (I/he/she/it), were (you/we/they); с was/were did не нужен: Were you at home?", "Около 200 частых глаголов неправильные — их нужно выучить: go – went, have – had, make – made."],
      kk: ["To be: was (I/he/she/it), were (you/we/they); was/were-мен did қажет емес: Were you at home?", "Жиі қолданылатын 200-ге жуық етістік бұрыс — оларды жаттау керек: go – went, have – had, make – made."],
    },
    mistakes: [
      { wrong: "I goed to the park.", right: "I went to the park.", ru: "go — неправильный глагол: went.", kk: "Go — бұрыс етістік: went." },
      { wrong: "She didn't went home.", right: "She didn't go home.", ru: "После didn't — начальная форма.", kk: "Didn't-тан кейін бастапқы форма тұрады." },
      { wrong: "Did you saw him?", right: "Did you see him?", ru: "После did — начальная форма.", kk: "Did-тен кейін бастапқы форма тұрады." },
    ],
    tasks: [
      c("ch", "We ___ a great time at the party last night.", ["have", "had", "has", "having"], "had", "last night — Past Simple, have → had.", "Last night — Past Simple, have → had."),
      n("fi", "She ___ (study) all night before the exam.", "studied", "study → studied (y → ied).", "study → studied (y → ied)."),
      c("ch", "___ you go out yesterday?", ["Do", "Did", "Were", "Was"], "Did", "Вопрос о прошлом с обычным глаголом — Did.", "Өткен шақтағы сұрақ — Did."),
      c("er", "He didn't called me yesterday.", ["He", "didn't", "called", "yesterday"], "called", "После didn't — call.", "Didn't-тан кейін call."),
      n("co", "I buyed a new phone.", "I bought a new phone.", "buy — неправильный: bought.", "Buy — бұрыс етістік: bought."),
      o({ ru: "Мы познакомились три года назад.", kk: "Біз үш жыл бұрын таныстық." }, "We met three years ago.", "ago ставится после периода.", "Ago уақыт аралығынан кейін тұрады."),
    ],
    test: [
      c("te", "I ___ her at the library yesterday.", ["see", "saw", "have seen", "am seeing"], "saw", "yesterday — Past Simple.", "Yesterday — Past Simple."),
      n("fi", "They ___ (stop) at a café on the way.", "stopped", "stop → stopped: согласная удваивается.", "stop → stopped: дауыссыз екі еселенеді."),
      c("ch", "She ___ at home last night.", ["was", "were", "did", "is"], "was", "she — was.", "She — was."),
      c("te", "We ___ to Turkey in 2023.", ["have flown", "flew", "fly", "are flying"], "flew", "in 2023 — Past Simple.", "In 2023 — Past Simple."),
      c("er", "Did she wrote the report?", ["Did", "she", "wrote", "the report"], "wrote", "После did — write.", "Did-тен кейін write."),
      n("co", "They wasn't at the lesson.", ["They weren't at the lesson.", "They were not at the lesson."], "they — were.", "They — were."),
      c("ch", "What ___ you do last summer?", ["did", "do", "were", "have"], "did", "Вопрос о прошлом — did.", "Өткен туралы сұрақ — did."),
      o({ ru: "Я не поняла вопрос.", kk: "Мен сұрақты түсінбедім." }, "I didn't understand the question.", "didn't + начальная форма.", "didn't + бастапқы форма."),
    ],
  });

  /* ---------- PAST CONTINUOUS ---------- */
  G.push({
    id: "past-continuous", level: "A2", group: "tenses",
    title: { ru: "Past Continuous — прошедшее длительное время", kk: "Past Continuous — созылыңқы өткен шақ", en: "Past Continuous" },
    simple: {
      ru: "Past Continuous описывает действие, которое длилось в определённый момент в прошлом. Часто его прерывает короткое действие в Past Simple. Формула: was/were + V-ing.",
      kk: "Past Continuous өткендегі белгілі бір сәтте созылып жатқан іс-әрекетті білдіреді. Оны жиі Past Simple-дегі қысқа іс-әрекет бөліп жібереді. Формуласы: was/were + V-ing.",
    },
    formula: ["S + was/were + V-ing", "S + was/were + not + V-ing", "Was/Were + S + V-ing?"],
    rules: {
      ru: [
        "I/he/she/it was, you/we/they were + V-ing.",
        "Процесс в конкретный момент прошлого: At 8 pm I was having dinner.",
        "Длительное действие прерывается коротким (when + Past Simple): I was sleeping when you called.",
        "Два параллельных процесса (while): While she was cooking, he was reading.",
        "Фон в рассказе: The sun was shining and birds were singing.",
        "Глаголы состояния не используются: I knew (не I was knowing).",
      ],
      kk: [
        "I/he/she/it was, you/we/they were + V-ing.",
        "Өткендегі нақты сәттегі процесс: At 8 pm I was having dinner.",
        "Созылып жатқан іс-әрекетті қысқа іс-әрекет бөледі (when + Past Simple): I was sleeping when you called.",
        "Қатар жүрген екі процесс (while): While she was cooking, he was reading.",
        "Әңгімедегі көрініс: The sun was shining and birds were singing.",
        "Күй етістіктері қолданылмайды: I was knowing емес, I knew.",
      ],
    },
    examples: [
      { en: "I was reading when the lights went out.", ru: "Я читала, когда погас свет.", kk: "Жарық сөнгенде мен кітап оқып отыр едім." },
      { en: "At ten o'clock yesterday we were having a lecture.", ru: "Вчера в десять у нас шла лекция.", kk: "Кеше сағат онда бізде дәріс жүріп жатқан." },
      { en: "She wasn't listening to the teacher.", ru: "Она не слушала преподавателя.", kk: "Ол мұғалімді тыңдамай отырды." },
      { en: "What were you doing at 7 pm?", ru: "Что ты делала в семь вечера?", kk: "Кешкі сағат жетіде не істеп жатыр едің?" },
      { en: "While I was cooking, my sister was cleaning.", ru: "Пока я готовила, сестра убиралась.", kk: "Мен тамақ пісіріп жатқанда, сіңлім үй жинап жатты." },
      { en: "It was raining when we left the café.", ru: "Когда мы вышли из кафе, шёл дождь.", kk: "Кафеден шыққанымызда жаңбыр жауып тұрған." },
    ],
    exceptions: {
      ru: ["Глаголы состояния (know, want, like, believe) остаются в Past Simple.", "Последовательные короткие действия — Past Simple: She opened the door and came in."],
      kk: ["Күй етістіктері (know, want, like, believe) Past Simple-де қалады.", "Бірінен соң бірі болған қысқа іс-әрекеттер — Past Simple: She opened the door and came in."],
    },
    mistakes: [
      { wrong: "They was watching TV.", right: "They were watching TV.", ru: "С they — were.", kk: "They кезінде were." },
      { wrong: "I was sleep when you called.", right: "I was sleeping when you called.", ru: "После was нужен V-ing.", kk: "Was-тан кейін V-ing керек." },
      { wrong: "When I was walking, I was seeing an accident.", right: "When I was walking, I saw an accident.", ru: "Короткое событие — Past Simple.", kk: "Қысқа оқиға — Past Simple." },
    ],
    tasks: [
      c("te", "I ___ a shower when the phone rang.", ["took", "was taking", "take", "have taken"], "was taking", "Длительный процесс, прерванный звонком.", "Қоңырау бөліп жіберген созылыңқы процесс."),
      n("fi", "They ___ (play) volleyball at 5 pm yesterday.", "were playing", "they — were + V-ing.", "They — were + V-ing."),
      c("ch", "While she ___ , I was studying.", ["slept", "was sleeping", "sleeps", "is sleeping"], "was sleeping", "while — два параллельных процесса.", "While — қатар жүрген екі процесс."),
      c("er", "We was walking in the park.", ["We", "was", "walking", "in the park"], "was", "С we — were.", "We кезінде were."),
      n("co", "She was cook dinner at 7.", "She was cooking dinner at 7.", "was + V-ing.", "was + V-ing."),
      o({ ru: "Что ты делала вчера вечером?", kk: "Кеше кешке не істеп жатыр едің?" }, "What were you doing last night?", "Вопрос: What + were + you + V-ing.", "Сұрақ: What + were + you + V-ing."),
    ],
    test: [
      c("te", "When I arrived, they ___ dinner.", ["had", "were having", "have", "are having"], "were having", "Процесс в момент прихода.", "Келген сәттегі процесс."),
      c("te", "She ___ her leg while she was skiing.", ["was breaking", "broke", "breaks", "has broken"], "broke", "Короткое событие — Past Simple.", "Қысқа оқиға — Past Simple."),
      n("fi", "At midnight I ___ (still / work).", "was still working", "still ставится после was.", "Still was-тан кейін тұрады."),
      c("ch", "___ you sleeping when I called?", ["Was", "Were", "Did", "Are"], "Were", "С you — were.", "You кезінде were."),
      c("er", "I was knowing the answer.", ["I", "was knowing", "the answer"], "was knowing", "know — Past Simple: I knew the answer.", "Know — Past Simple: I knew the answer."),
      n("co", "It were snowing all evening.", "It was snowing all evening.", "С it — was.", "It кезінде was."),
      c("te", "The sun ___ and the birds were singing.", ["shone", "was shining", "shines", "has shone"], "was shining", "Описание фона — Past Continuous.", "Көріністі сипаттау — Past Continuous."),
      o({ ru: "Мы не слушали музыку.", kk: "Біз музыка тыңдап отырған жоқпыз." }, "We weren't listening to music.", "weren't + V-ing.", "weren't + V-ing."),
    ],
  });

  /* ---------- PAST PERFECT ---------- */
  G.push({
    id: "past-perfect", level: "B1", group: "tenses",
    title: { ru: "Past Perfect — прошедшее совершённое время", kk: "Past Perfect — аяқталған өткен шақ", en: "Past Perfect" },
    simple: {
      ru: "Past Perfect — это «прошлое до прошлого». Оно показывает, что одно действие закончилось раньше другого действия или момента в прошлом. Формула: had + V3.",
      kk: "Past Perfect — «өткеннің алдындағы өткен». Ол бір іс-әрекеттің өткендегі басқа іс-әрекеттен немесе сәттен бұрын аяқталғанын көрсетеді. Формуласы: had + V3.",
    },
    formula: ["S + had + V3", "S + had not + V3", "Had + S + V3?"],
    rules: {
      ru: [
        "had + V3 для всех лиц: I/she/they had finished.",
        "Более раннее из двух прошлых действий: When I arrived, the film had started.",
        "Действие к определённому моменту в прошлом: By 2020 she had graduated.",
        "Маркеры: before, after, already, by the time, by + время, never ... before.",
        "Часто в косвенной речи: She said she had lost her bag.",
        "Если порядок ясен из after/before, можно использовать Past Simple: After I ate, I went out.",
      ],
      kk: [
        "Барлық жақта had + V3: I/she/they had finished.",
        "Өткендегі екі іс-әрекеттің ертерегі: When I arrived, the film had started.",
        "Өткендегі белгілі бір сәтке дейін аяқталған іс-әрекет: By 2020 she had graduated.",
        "Белгі сөздер: before, after, already, by the time, by + уақыт, never ... before.",
        "Төлеу сөзде жиі кездеседі: She said she had lost her bag.",
        "Реті after/before арқылы түсінікті болса, Past Simple-ді де қолдануға болады: After I ate, I went out.",
      ],
    },
    examples: [
      { en: "When we got to the station, the train had left.", ru: "Когда мы приехали на вокзал, поезд уже ушёл.", kk: "Вокзалға жеткенімізде пойыз кетіп қалған еді." },
      { en: "She had never flown before that trip.", ru: "До той поездки она никогда не летала.", kk: "Сол сапарға дейін ол ешқашан ұшақпен ұшпаған еді." },
      { en: "I had finished my essay by midnight.", ru: "К полуночи я закончила эссе.", kk: "Түн ортасына қарай эссемді аяқтап қойған едім." },
      { en: "Had you met him before the party?", ru: "Ты была знакома с ним до вечеринки?", kk: "Кешке дейін онымен таныс па едің?" },
      { en: "They hadn't eaten, so they were hungry.", ru: "Они не ели, поэтому были голодны.", kk: "Олар тамақ ішпеген еді, сондықтан қарындары ашты." },
      { en: "He said he had forgotten his passport.", ru: "Он сказал, что забыл паспорт.", kk: "Ол төлқұжатын ұмытып кеткенін айтты." },
    ],
    exceptions: {
      ru: ["Если действия идут по порядку одно за другим, используем Past Simple: I came home, had dinner and went to bed.", "had had — это нормально: She had had a long day."],
      kk: ["Іс-әрекеттер ретімен бірінен соң бірі болса, Past Simple қолданылады: I came home, had dinner and went to bed.", "had had — қалыпты құрылым: She had had a long day."],
    },
    mistakes: [
      { wrong: "When I came, she already left.", right: "When I came, she had already left.", ru: "Более раннее действие — had + V3.", kk: "Ертерек болған іс-әрекет — had + V3." },
      { wrong: "I had saw that film before.", right: "I had seen that film before.", ru: "После had — V3 (seen).", kk: "Had-тан кейін V3 (seen)." },
      { wrong: "By 2019 I have finished school.", right: "By 2019 I had finished school.", ru: "By + прошедшая дата — Past Perfect.", kk: "By + өткен уақыт — Past Perfect." },
    ],
    tasks: [
      c("te", "When I got home, my mom ___ dinner.", ["cooked", "had cooked", "has cooked", "cooks"], "had cooked", "Ужин был готов до моего прихода.", "Кешкі ас мен келгенге дейін дайын болған."),
      n("fi", "By the time we arrived, the concert ___ (start).", ["had started", "'d started"], "by the time + Past — had + V3.", "by the time + Past — had + V3."),
      c("ch", "She ___ never seen the sea before.", ["has", "had", "was", "did"], "had", "Опыт до момента в прошлом — had.", "Өткендегі сәтке дейінгі тәжірибе — had."),
      c("er", "After he had went out, I called.", ["After", "had went", "out", "I called"], "had went", "Нужна V3: had gone.", "V3 керек: had gone."),
      n("co", "I didn't know that he already left.", "I didn't know that he had already left.", "Более раннее действие — had left.", "Ертерек іс-әрекет — had left."),
      o({ ru: "Они ушли до того, как мы пришли.", kk: "Біз келгенге дейін олар кетіп қалған еді." }, "They had left before we came.", "had + V3 + before + Past Simple.", "had + V3 + before + Past Simple."),
    ],
    test: [
      c("te", "The plane ___ when we reached the airport.", ["took off", "had taken off", "has taken off", "takes off"], "had taken off", "Самолёт взлетел раньше нашего приезда.", "Ұшақ біз жеткенге дейін ұшып кеткен."),
      c("te", "I ___ him before, so I didn't recognize him.", ["never met", "had never met", "have never met", "never meet"], "had never met", "Опыт до момента в прошлом.", "Өткендегі сәтке дейінгі тәжірибе."),
      n("fi", "She was sad because she ___ (lose) her ring.", ["had lost", "'d lost"], "Причина произошла раньше — had lost.", "Себеп ертерек болған — had lost."),
      c("ch", "___ they finished the work before you came?", ["Have", "Had", "Did", "Were"], "Had", "Вопрос в Past Perfect — Had.", "Past Perfect сұрағы — Had."),
      c("er", "By 2020 we have moved to Almaty.", ["By 2020", "we", "have moved", "to Almaty"], "have moved", "By + прошлое → had moved.", "By + өткен уақыт → had moved."),
      n("co", "He said he has lost his keys.", "He said he had lost his keys.", "После said — сдвиг времени: had lost.", "Said-тан кейін шақ ығысады: had lost."),
      c("ch", "They were hungry because they ___ all day.", ["didn't eat", "hadn't eaten", "haven't eaten", "don't eat"], "hadn't eaten", "Причина до момента в прошлом.", "Өткендегі сәтке дейінгі себеп."),
      o({ ru: "Я уже прочитала эту книгу (к тому моменту).", kk: "Мен бұл кітапты (сол кезде) оқып қойған едім." }, "I had already read this book.", "already между had и V3.", "Already had пен V3 арасында."),
    ],
  });

  /* ---------- PAST PERFECT CONTINUOUS ---------- */
  G.push({
    id: "past-perfect-continuous", level: "B2", group: "tenses",
    title: { ru: "Past Perfect Continuous — прошедшее совершённое длительное", kk: "Past Perfect Continuous — аяқталған созылыңқы өткен шақ", en: "Past Perfect Continuous" },
    simple: {
      ru: "Это время показывает, что действие длилось какое-то время до определённого момента в прошлом. Важны процесс и длительность. Формула: had been + V-ing.",
      kk: "Бұл шақ іс-әрекеттің өткендегі белгілі бір сәтке дейін біраз уақыт созылғанын көрсетеді. Мұнда процесс пен ұзақтық маңызды. Формуласы: had been + V-ing.",
    },
    formula: ["S + had been + V-ing", "S + had not been + V-ing", "Had + S + been + V-ing?"],
    rules: {
      ru: [
        "had been + V-ing для всех лиц.",
        "Длительность до момента в прошлом: She had been working there for two years when she got promoted.",
        "Причина видимого результата в прошлом: He was tired because he had been running.",
        "Маркеры: for, since, how long, all day, before, when.",
        "Past Perfect — результат (I had written two pages), Perfect Continuous — процесс (I had been writing for hours).",
        "Глаголы состояния не используются: I had known her (не had been knowing).",
      ],
      kk: [
        "Барлық жақта had been + V-ing.",
        "Өткендегі сәтке дейінгі ұзақтық: She had been working there for two years when she got promoted.",
        "Өткендегі көрінетін нәтиженің себебі: He was tired because he had been running.",
        "Белгі сөздер: for, since, how long, all day, before, when.",
        "Past Perfect — нәтиже (I had written two pages), Perfect Continuous — процесс (I had been writing for hours).",
        "Күй етістіктері қолданылмайды: had been knowing емес, I had known her.",
      ],
    },
    examples: [
      { en: "I had been waiting for an hour when the bus came.", ru: "Я ждала уже час, когда пришёл автобус.", kk: "Автобус келгенде мен бір сағат күтіп тұрған едім." },
      { en: "Her eyes were red because she had been crying.", ru: "Глаза у неё были красные, потому что она плакала.", kk: "Ол жылағандықтан көздері қызарып кеткен еді." },
      { en: "They had been living in Karaganda before they moved.", ru: "До переезда они жили в Караганде.", kk: "Көшкенге дейін олар Қарағандыда тұрып келген еді." },
      { en: "How long had you been studying before the exam?", ru: "Сколько ты занималась перед экзаменом?", kk: "Емтиханға дейін қанша уақыт дайындалдың?" },
      { en: "We hadn't been talking long when the teacher came in.", ru: "Мы недолго разговаривали, когда вошёл преподаватель.", kk: "Мұғалім кіргенде біз ұзақ сөйлеспеген едік." },
      { en: "The ground was wet. It had been raining.", ru: "Земля была мокрой. Шёл дождь.", kk: "Жер дымқыл еді. Жаңбыр жауған екен." },
    ],
    exceptions: {
      ru: ["Глаголы состояния (know, be, have = «иметь») — Past Perfect: I had known him for years.", "Если важен результат или количество, выбираем Past Perfect: She had written three letters."],
      kk: ["Күй етістіктері (know, be, have = «ие болу») — Past Perfect: I had known him for years.", "Нәтиже немесе сан маңызды болса, Past Perfect таңдалады: She had written three letters."],
    },
    mistakes: [
      { wrong: "I was waiting for two hours when he came.", right: "I had been waiting for two hours when he came.", ru: "Длительность до момента в прошлом — had been + V-ing.", kk: "Өткендегі сәтке дейінгі ұзақтық — had been + V-ing." },
      { wrong: "She had been knowing him for years.", right: "She had known him for years.", ru: "know — глагол состояния, Past Perfect.", kk: "Know — күй етістігі, Past Perfect." },
      { wrong: "They had being working all day.", right: "They had been working all day.", ru: "После had — been, а не being.", kk: "Had-тан кейін being емес, been." },
    ],
    tasks: [
      c("te", "He was out of breath because he ___ .", ["ran", "had been running", "has been running", "runs"], "had been running", "Причина состояния в прошлом — процесс до этого.", "Өткендегі күйдің себебі — оған дейінгі процесс."),
      n("fi", "We ___ (walk) for hours before we found the hotel.", ["had been walking", "'d been walking"], "Длительность до момента в прошлом.", "Өткендегі сәтке дейінгі ұзақтық."),
      c("ch", "How long ___ she been working there before she left?", ["has", "had", "was", "did"], "had", "Past Perfect Continuous — had been.", "Past Perfect Continuous — had been."),
      c("er", "I had been knowing her for ten years.", ["I", "had been knowing", "her", "for ten years"], "had been knowing", "know — Past Perfect: had known.", "Know — Past Perfect: had known."),
      n("co", "They had being studying all night.", "They had been studying all night.", "had + been.", "had + been."),
      o({ ru: "Она работала там пять лет до переезда.", kk: "Ол көшкенге дейін сол жерде бес жыл жұмыс істеген еді." }, "She had been working there for five years before she moved.", "had been + V-ing + for + период.", "had been + V-ing + for + уақыт аралығы."),
    ],
    test: [
      c("te", "The streets were wet. It ___ all night.", ["rained", "had been raining", "has been raining", "is raining"], "had been raining", "Причина результата в прошлом.", "Өткендегі нәтиженің себебі."),
      c("te", "I ___ three chapters by the evening.", ["had been reading", "had read", "have read", "read"], "had read", "Количество — результат, Past Perfect.", "Сан — нәтиже, Past Perfect."),
      n("fi", "She was tired because she ___ (work) all day.", ["had been working", "'d been working"], "all day + причина — Perfect Continuous.", "all day + себеп — Perfect Continuous."),
      c("ch", "They had been ___ for an hour when the film started.", ["wait", "waited", "waiting", "waits"], "waiting", "had been + V-ing.", "had been + V-ing."),
      c("er", "We had been live there since 2015.", ["We", "had been live", "there", "since 2015"], "had been live", "Нужно had been living.", "Had been living болуы керек."),
      n("co", "He was studying for three hours when I called.", "He had been studying for three hours when I called.", "for three hours до момента в прошлом.", "Өткендегі сәтке дейін for three hours."),
      c("te", "When I met Dana, she ___ English for two years.", ["learned", "had been learning", "has learned", "learns"], "had been learning", "Процесс до момента встречи.", "Кездесуге дейінгі процесс."),
      o({ ru: "Как долго вы ждали?", kk: "Сіздер қанша уақыт күттіңіздер?" }, "How long had you been waiting?", "How long + had + S + been + V-ing.", "How long + had + S + been + V-ing."),
    ],
  });

  /* ---------- FUTURE SIMPLE ---------- */
  G.push({
    id: "future-simple", level: "A1", group: "tenses",
    title: { ru: "Future Simple — будущее простое время", kk: "Future Simple — жай келер шақ", en: "Future Simple" },
    simple: {
      ru: "Future Simple (will + глагол) — для спонтанных решений, обещаний, предсказаний и фактов о будущем. Для заранее запланированных намерений чаще используют be going to. Will одинаков для всех лиц.",
      kk: "Future Simple (will + етістік) — кенет қабылданған шешімдер, уәделер, болжамдар және болашақ туралы фактілер үшін қолданылады. Алдын ала жоспарланған ниет үшін көбіне be going to қолданылады. Will барлық жақта бірдей.",
    },
    formula: ["S + will + V", "S + will not (won't) + V", "Will + S + V?"],
    rules: {
      ru: [
        "will + начальная форма глагола для всех лиц: I/she/they will go.",
        "Сокращения: I'll, she'll, we'll; отрицание won't = will not.",
        "Спонтанное решение в момент речи: I'm thirsty. I'll get some water.",
        "Обещания, предложения, просьбы: I'll help you. Will you open the window?",
        "Предсказания на основе мнения: I think it will rain. (be going to — если есть явные признаки: Look at the clouds! It's going to rain.)",
        "В придаточных времени и условия после when, if, before, after, as soon as — Present Simple, а не will: When she comes, I'll call you.",
      ],
      kk: [
        "Барлық жақта will + етістіктің бастапқы формасы: I/she/they will go.",
        "Қысқартулар: I'll, she'll, we'll; болымсыз түрі won't = will not.",
        "Сөйлеп тұрған сәтте кенет қабылданған шешім: I'm thirsty. I'll get some water.",
        "Уәде, ұсыныс, өтініш: I'll help you. Will you open the window?",
        "Пікірге негізделген болжам: I think it will rain. (be going to — анық белгілер болса: Look at the clouds! It's going to rain.)",
        "When, if, before, after, as soon as сөздерінен кейінгі бағыныңқы сөйлемде will емес, Present Simple қолданылады: When she comes, I'll call you.",
      ],
    },
    examples: [
      { en: "I'll call you tomorrow.", ru: "Я позвоню тебе завтра.", kk: "Мен саған ертең қоңырау шаламын." },
      { en: "She will be twenty next month.", ru: "В следующем месяце ей исполнится двадцать.", kk: "Келесі айда оған жиырма жас толады." },
      { en: "I think you'll pass the exam.", ru: "Думаю, ты сдашь экзамен.", kk: "Менің ойымша, сен емтиханды тапсырасың." },
      { en: "We won't be late, I promise.", ru: "Мы не опоздаем, обещаю.", kk: "Біз кешікпейміз, уәде беремін." },
      { en: "Will you help me with my homework?", ru: "Ты поможешь мне с домашним заданием?", kk: "Үй тапсырмасына көмектесесің бе?" },
      { en: "I'm going to study medicine next year.", ru: "В следующем году я собираюсь изучать медицину.", kk: "Келесі жылы медицинаны оқымақпын." },
    ],
    exceptions: {
      ru: ["shall используется с I/we в предложениях: Shall we go? Shall I open the window?", "После if/when в значении условия и времени — Present Simple: If it rains, we'll stay home.", "Расписание в будущем — Present Simple: The train leaves at 6."],
      kk: ["Shall I/we-мен ұсыныс жасағанда қолданылады: Shall we go? Shall I open the window?", "Шарт пен уақыт мағынасындағы if/when-нен кейін Present Simple: If it rains, we'll stay home.", "Болашақтағы кесте — Present Simple: The train leaves at 6."],
    },
    mistakes: [
      { wrong: "I will to call you.", right: "I will call you.", ru: "После will — глагол без to.", kk: "Will-ден кейін етістік to-сыз тұрады." },
      { wrong: "When she will come, I'll tell her.", right: "When she comes, I'll tell her.", ru: "После when (о будущем) — Present Simple.", kk: "Болашақ мағынасындағы when-нен кейін Present Simple." },
      { wrong: "She wills go.", right: "She will go.", ru: "will не меняется, -s не добавляется.", kk: "Will өзгермейді, оған -s жалғанбайды." },
    ],
    tasks: [
      c("ch", "It's cold. I ___ the window.", ["close", "will close", "closed", "am close"], "will close", "Спонтанное решение — will.", "Кенет шешім — will."),
      n("fi", "They ___ (not / come) to the party.", ["won't come", "will not come"], "Отрицание: won't + V.", "Болымсыз: won't + V."),
      c("ch", "If it ___ tomorrow, we'll stay at home.", ["will rain", "rains", "rain", "rained"], "rains", "После if — Present Simple.", "If-тен кейін Present Simple."),
      c("er", "I will to help you.", ["I", "will", "to help", "you"], "to help", "После will — help без to.", "Will-ден кейін to-сыз help."),
      n("co", "When I will finish, I'll call you.", "When I finish, I'll call you.", "После when — Present Simple.", "When-нен кейін Present Simple."),
      o({ ru: "Я думаю, она тебе понравится.", kk: "Менің ойымша, ол саған ұнайды." }, "I think you will like her.", "Предсказание: I think + will.", "Болжам: I think + will."),
    ],
    test: [
      c("te", "Don't worry, I ___ anyone your secret.", ["don't tell", "won't tell", "am not telling", "didn't tell"], "won't tell", "Обещание — will/won't.", "Уәде — will/won't."),
      c("te", "Look at those clouds! It ___ rain.", ["will", "is going to", "rains", "is raining"], "is going to", "Явные признаки — be going to.", "Анық белгілер — be going to."),
      c("ch", "___ you marry me?", ["Do", "Will", "Are", "Shall"], "Will", "Просьба/предложение — Will you...?", "Өтініш/ұсыныс — Will you...?"),
      n("fi", "I think she ___ (be) a great doctor.", ["will be", "'ll be"], "Мнение о будущем — will.", "Болашақ туралы пікір — will."),
      c("ch", "___ we dance?", ["Will", "Shall", "Do", "Are"], "Shall", "Предложение с we — Shall.", "We-мен ұсыныс — Shall."),
      c("er", "As soon as he will arrive, we'll start.", ["As soon as", "he", "will arrive", "we'll start"], "will arrive", "После as soon as — arrives.", "As soon as-тан кейін arrives."),
      n("co", "She wills study abroad.", "She will study abroad.", "will не изменяется.", "Will өзгермейді."),
      o({ ru: "Мы не будем ждать.", kk: "Біз күтпейміз." }, "We won't wait.", "won't + V.", "won't + V."),
    ],
  });

  /* ---------- FUTURE CONTINUOUS ---------- */
  G.push({
    id: "future-continuous", level: "B1", group: "tenses",
    title: { ru: "Future Continuous — будущее длительное время", kk: "Future Continuous — созылыңқы келер шақ", en: "Future Continuous" },
    simple: {
      ru: "Future Continuous показывает действие, которое будет идти в определённый момент в будущем. Также им вежливо спрашивают о планах. Формула: will be + V-ing.",
      kk: "Future Continuous болашақтағы белгілі бір сәтте жүріп жатқан іс-әрекетті білдіреді. Сондай-ақ жоспарлар туралы сыпайы сұрау үшін қолданылады. Формуласы: will be + V-ing.",
    },
    formula: ["S + will be + V-ing", "S + won't be + V-ing", "Will + S + be + V-ing?"],
    rules: {
      ru: [
        "will be + V-ing для всех лиц.",
        "Процесс в конкретный момент будущего: This time tomorrow I'll be flying to Istanbul.",
        "Действие, которое будет идти, когда произойдёт другое: When you arrive, I'll be waiting.",
        "Вежливый вопрос о планах: Will you be using the car tonight?",
        "Действие, которое случится само собой, по ходу событий: I'll be seeing her at work anyway.",
        "Маркеры: this time tomorrow, at 5 pm tomorrow, all day tomorrow, when you come.",
      ],
      kk: [
        "Барлық жақта will be + V-ing.",
        "Болашақтағы нақты сәттегі процесс: This time tomorrow I'll be flying to Istanbul.",
        "Басқа оқиға болғанда жүріп жатқан іс-әрекет: When you arrive, I'll be waiting.",
        "Жоспарлар туралы сыпайы сұрақ: Will you be using the car tonight?",
        "Оқиғалардың барысында өздігінен болатын іс-әрекет: I'll be seeing her at work anyway.",
        "Белгі сөздер: this time tomorrow, at 5 pm tomorrow, all day tomorrow, when you come.",
      ],
    },
    examples: [
      { en: "This time next week I'll be lying on the beach.", ru: "В это время на следующей неделе я буду лежать на пляже.", kk: "Келесі аптада дәл осы уақытта жағажайда жатқан боламын." },
      { en: "At 9 am tomorrow we'll be taking the exam.", ru: "Завтра в 9 утра мы будем сдавать экзамен.", kk: "Ертең таңғы сағат 9-да біз емтихан тапсырып жатамыз." },
      { en: "Don't call at eight — I'll be having dinner.", ru: "Не звони в восемь — я буду ужинать.", kk: "Сағат сегізде қоңырау шалма — кешкі ас ішіп отырамын." },
      { en: "Will you be using your laptop this evening?", ru: "Ты будешь пользоваться ноутбуком сегодня вечером?", kk: "Бүгін кешке ноутбугыңды пайдаланасың ба?" },
      { en: "She won't be working on Saturday.", ru: "В субботу она не будет работать.", kk: "Сенбі күні ол жұмыс істемейді." },
      { en: "When you land, I'll be waiting at the exit.", ru: "Когда ты приземлишься, я буду ждать у выхода.", kk: "Сен қонғанда мен шығатын жерде күтіп тұрамын." },
    ],
    exceptions: {
      ru: ["Глаголы состояния (know, want, be) в Future Continuous не используются: I'll know, а не I'll be knowing.", "После when/if — Present Simple, даже если главное предложение в Future Continuous."],
      kk: ["Күй етістіктері (know, want, be) Future Continuous-та қолданылмайды: I'll be knowing емес, I'll know.", "When/if-тен кейін Present Simple, басыңқы сөйлем Future Continuous-та болса да."],
    },
    mistakes: [
      { wrong: "At 6 pm I will work.", right: "At 6 pm I will be working.", ru: "Процесс в момент будущего — will be + V-ing.", kk: "Болашақтағы сәттегі процесс — will be + V-ing." },
      { wrong: "I will be work tomorrow.", right: "I will be working tomorrow.", ru: "После will be — V-ing.", kk: "Will be-ден кейін V-ing." },
      { wrong: "She will being studying.", right: "She will be studying.", ru: "После will — be, а не being.", kk: "Will-ден кейін being емес, be." },
    ],
    tasks: [
      c("te", "This time tomorrow I ___ to Almaty.", ["fly", "will fly", "will be flying", "flew"], "will be flying", "Процесс в момент будущего.", "Болашақтағы сәттегі процесс."),
      n("fi", "At 10 am she ___ (teach).", ["will be teaching", "'ll be teaching"], "will be + V-ing.", "will be + V-ing."),
      c("ch", "___ you be using the printer later?", ["Do", "Will", "Are", "Shall"], "Will", "Вежливый вопрос о планах — Will you be...?", "Жоспар туралы сыпайы сұрақ — Will you be...?"),
      c("er", "I will be know the results tomorrow.", ["I", "will be know", "the results", "tomorrow"], "will be know", "know — глагол состояния: I will know.", "Know — күй етістігі: I will know."),
      n("co", "Tomorrow at 5 we will be play tennis.", "Tomorrow at 5 we will be playing tennis.", "will be + V-ing.", "will be + V-ing."),
      o({ ru: "Я буду ждать тебя у входа.", kk: "Мен сені кіреберісте күтіп тұрамын." }, "I will be waiting for you at the entrance.", "will be + waiting.", "will be + waiting."),
    ],
    test: [
      c("te", "Don't phone at 7 — we ___ dinner.", ["have", "will have", "will be having", "had"], "will be having", "Процесс в 7 часов.", "Сағат 7-дегі процесс."),
      c("ch", "She ___ working tomorrow, she has a day off.", ["won't be", "isn't", "doesn't", "wasn't"], "won't be", "Отрицание: won't be + V-ing.", "Болымсыз: won't be + V-ing."),
      n("fi", "When you arrive, I ___ (sleep).", ["will be sleeping", "'ll be sleeping"], "Процесс в момент прихода.", "Келген сәттегі процесс."),
      c("te", "I ___ you as soon as I get home.", ["will call", "will be calling", "call", "am calling"], "will call", "Однократное действие — Future Simple.", "Бір реттік іс-әрекет — Future Simple."),
      c("er", "This time next year she will studying in London.", ["This time next year", "she", "will studying", "in London"], "will studying", "Пропущен be: will be studying.", "Be түсіп қалған: will be studying."),
      n("co", "At noon they will being driving.", "At noon they will be driving.", "will + be + V-ing.", "will + be + V-ing."),
      c("ch", "Will you ___ the car tonight?", ["use", "be using", "using", "used"], "be using", "Вежливый вопрос о планах.", "Жоспарлар туралы сыпайы сұрақ."),
      o({ ru: "Завтра в это время мы будем сдавать экзамен.", kk: "Ертең дәл осы уақытта біз емтихан тапсырып жатамыз." }, "This time tomorrow we will be taking the exam.", "this time tomorrow + will be + V-ing.", "this time tomorrow + will be + V-ing."),
    ],
  });

  /* ---------- FUTURE PERFECT ---------- */
  G.push({
    id: "future-perfect", level: "B2", group: "tenses",
    title: { ru: "Future Perfect — будущее совершённое время", kk: "Future Perfect — аяқталған келер шақ", en: "Future Perfect" },
    simple: {
      ru: "Future Perfect показывает, что действие будет завершено к определённому моменту в будущем. Главный маркер — by (к). Формула: will have + V3.",
      kk: "Future Perfect іс-әрекеттің болашақтағы белгілі бір сәтке дейін аяқталатынын көрсетеді. Негізгі белгі сөз — by (…-ға дейін). Формуласы: will have + V3.",
    },
    formula: ["S + will have + V3", "S + won't have + V3", "Will + S + have + V3?"],
    rules: {
      ru: [
        "will have + V3 для всех лиц.",
        "Завершение к моменту в будущем: By June I will have graduated.",
        "Маркеры: by + время (by Friday, by 2030), by the time, before, in two years' time.",
        "После by the time в придаточном — Present Simple: By the time you come, I'll have cooked dinner.",
        "Подсчёт к будущему моменту: Next year we will have been married for ten years / will have lived here for ten years.",
        "Предположение о прошлом: She will have arrived by now (наверное, уже приехала).",
      ],
      kk: [
        "Барлық жақта will have + V3.",
        "Болашақтағы сәтке дейін аяқталу: By June I will have graduated.",
        "Белгі сөздер: by + уақыт (by Friday, by 2030), by the time, before, in two years' time.",
        "By the time-нан кейінгі бағыныңқыда Present Simple: By the time you come, I'll have cooked dinner.",
        "Болашақтағы сәтке дейінгі есеп: Next year we will have lived here for ten years.",
        "Өткен туралы болжам: She will have arrived by now (қазір келіп те қалған шығар).",
      ],
    },
    examples: [
      { en: "By 2027 I will have finished university.", ru: "К 2027 году я окончу университет.", kk: "2027 жылға қарай университетті бітіремін." },
      { en: "She will have cooked dinner by the time we get home.", ru: "К тому времени, как мы придём домой, она приготовит ужин.", kk: "Біз үйге жеткенше ол кешкі асты дайындап қояды." },
      { en: "We won't have finished the project by Friday.", ru: "К пятнице мы не закончим проект.", kk: "Жұмаға дейін біз жобаны аяқтап үлгермейміз." },
      { en: "Will you have read the book by Monday?", ru: "Ты прочитаешь книгу к понедельнику?", kk: "Дүйсенбіге дейін кітапты оқып шығасың ба?" },
      { en: "In two years she will have saved enough money.", ru: "Через два года она накопит достаточно денег.", kk: "Екі жылдан кейін ол жеткілікті ақша жинап қояды." },
      { en: "Don't worry, they will have landed by now.", ru: "Не волнуйся, они, наверное, уже приземлились.", kk: "Уайымдама, олар қазір қонып та қалған шығар." },
    ],
    exceptions: {
      ru: ["После by the time, when, before — Present Simple, а не will have.", "by = «к» (сроку), until = «до» (всё время до момента) — не путайте."],
      kk: ["By the time, when, before сөздерінен кейін will have емес, Present Simple.", "By = «белгілі мерзімге дейін», until = «сол сәтке дейін үздіксіз» — шатастырмаңыз."],
    },
    mistakes: [
      { wrong: "By Friday I will finish the essay.", right: "By Friday I will have finished the essay.", ru: "by + срок — will have + V3.", kk: "by + мерзім — will have + V3." },
      { wrong: "By the time you will come, I'll have left.", right: "By the time you come, I'll have left.", ru: "После by the time — Present Simple.", kk: "By the time-нан кейін Present Simple." },
      { wrong: "She will has done it.", right: "She will have done it.", ru: "После will — всегда have.", kk: "Will-ден кейін әрқашан have." },
    ],
    tasks: [
      c("te", "By 9 pm I ___ all my homework.", ["will do", "will have done", "do", "have done"], "will have done", "by + время — Future Perfect.", "by + уақыт — Future Perfect."),
      n("fi", "By next year they ___ (build) the new bridge.", ["will have built", "'ll have built"], "build – built – built.", "build – built – built."),
      c("ch", "By the time you ___ , we will have eaten.", ["will arrive", "arrive", "arrived", "will have arrived"], "arrive", "После by the time — Present Simple.", "By the time-нан кейін Present Simple."),
      c("er", "By June she will has graduated.", ["By June", "she", "will has", "graduated"], "will has", "После will — have.", "Will-ден кейін have."),
      n("co", "By Monday I will finish the report.", "By Monday I will have finished the report.", "by + срок — will have + V3.", "by + мерзім — will have + V3."),
      o({ ru: "К пятнице я уже уеду.", kk: "Жұмаға қарай мен кетіп қалған боламын." }, "I will have left by Friday.", "will have + V3 + by.", "will have + V3 + by."),
    ],
    test: [
      c("te", "By 2030 scientists ___ a cure.", ["will find", "will have found", "find", "found"], "will have found", "by 2030 — завершённость к сроку.", "by 2030 — мерзімге дейін аяқталу."),
      c("ch", "I will have finished ___ 6 o'clock.", ["until", "by", "since", "for"], "by", "by = к сроку.", "by = мерзімге дейін."),
      n("fi", "She ___ (not / finish) the book by tomorrow.", ["won't have finished", "will not have finished"], "won't have + V3.", "won't have + V3."),
      c("ch", "___ you have written the essay by Monday?", ["Do", "Will", "Have", "Are"], "Will", "Вопрос: Will + S + have + V3.", "Сұрақ: Will + S + have + V3."),
      c("er", "By the time she will arrive, the film will have started.", ["By the time", "she", "will arrive", "will have started"], "will arrive", "После by the time — arrives.", "By the time-нан кейін arrives."),
      n("co", "By next month we will move to a new flat.", "By next month we will have moved to a new flat.", "by + срок — will have moved.", "by + мерзім — will have moved."),
      c("te", "It's 10 pm. They ___ home by now.", ["will get", "will have got", "get", "are getting"], "will have got", "Предположение о завершённом действии.", "Аяқталған іс-әрекет туралы болжам."),
      o({ ru: "К тому времени мы уже закончим.", kk: "Сол уақытқа дейін біз аяқтап қоямыз." }, "We will have finished by then.", "will have + V3 + by then.", "will have + V3 + by then."),
    ],
  });

  /* ---------- FUTURE PERFECT CONTINUOUS ---------- */
  G.push({
    id: "future-perfect-continuous", level: "C1", group: "tenses",
    title: { ru: "Future Perfect Continuous — будущее совершённое длительное", kk: "Future Perfect Continuous — аяқталған созылыңқы келер шақ", en: "Future Perfect Continuous" },
    simple: {
      ru: "Это время показывает, как долго действие будет длиться к определённому моменту в будущем. Используется редко, чаще в формальной речи и для подчёркивания длительности. Формула: will have been + V-ing.",
      kk: "Бұл шақ іс-әрекеттің болашақтағы белгілі бір сәтке дейін қанша уақыт созылатынын көрсетеді. Сирек, көбіне ресми сөйлеуде және ұзақтықты ерекше атап өту үшін қолданылады. Формуласы: will have been + V-ing.",
    },
    formula: ["S + will have been + V-ing", "S + won't have been + V-ing", "Will + S + have been + V-ing?"],
    rules: {
      ru: [
        "will have been + V-ing для всех лиц.",
        "Длительность к моменту в будущем: By June I will have been working here for five years.",
        "Обязательно указывается период: for two hours, for ten years.",
        "Маркеры: by + время, by the time, for + период, next month/year.",
        "Причина будущего состояния: She'll be tired because she will have been travelling all day.",
        "Глаголы состояния не используются — вместо них Future Perfect: By May we will have known each other for a year.",
      ],
      kk: [
        "Барлық жақта will have been + V-ing.",
        "Болашақтағы сәтке дейінгі ұзақтық: By June I will have been working here for five years.",
        "Уақыт аралығы міндетті түрде көрсетіледі: for two hours, for ten years.",
        "Белгі сөздер: by + уақыт, by the time, for + уақыт аралығы, next month/year.",
        "Болашақтағы күйдің себебі: She'll be tired because she will have been travelling all day.",
        "Күй етістіктері қолданылмайды — орнына Future Perfect: By May we will have known each other for a year.",
      ],
    },
    examples: [
      { en: "By December I will have been studying English for four years.", ru: "К декабрю я буду учить английский уже четыре года.", kk: "Желтоқсанға қарай ағылшын тілін оқығаныма төрт жыл болады." },
      { en: "Next month she will have been working at the bank for a year.", ru: "В следующем месяце будет год, как она работает в банке.", kk: "Келесі айда оның банкте жұмыс істегеніне бір жыл болады." },
      { en: "By the time you arrive, we will have been waiting for two hours.", ru: "К твоему приезду мы будем ждать уже два часа.", kk: "Сен келгенше біз екі сағат күтіп отырған боламыз." },
      { en: "They will be exhausted because they will have been driving all night.", ru: "Они будут без сил, ведь проведут за рулём всю ночь.", kk: "Олар түні бойы көлік айдағандықтан қатты шаршайды." },
      { en: "How long will you have been living here by 2030?", ru: "Сколько лет ты будешь жить здесь к 2030 году?", kk: "2030 жылға қарай мұнда тұрғаныңа қанша жыл болады?" },
      { en: "In May he won't have been teaching for long.", ru: "В мае он будет преподавать ещё недолго.", kk: "Мамырда оның сабақ бергеніне көп уақыт болмайды." },
    ],
    exceptions: {
      ru: ["Глаголы состояния (know, be, love) — Future Perfect: will have known.", "В разговорной речи это время часто заменяют простыми конструкциями: In June it'll be five years since I started working here."],
      kk: ["Күй етістіктері (know, be, love) — Future Perfect: will have known.", "Ауызекі сөйлеуде бұл шақ жиі қарапайым құрылыммен ауыстырылады: In June it'll be five years since I started working here."],
    },
    mistakes: [
      { wrong: "By May I will have been knowing her for a year.", right: "By May I will have known her for a year.", ru: "know — Future Perfect.", kk: "Know — Future Perfect." },
      { wrong: "By 2026 I will be working here for five years.", right: "By 2026 I will have been working here for five years.", ru: "Длительность к сроку — will have been + V-ing.", kk: "Мерзімге дейінгі ұзақтық — will have been + V-ing." },
      { wrong: "She will has been studying.", right: "She will have been studying.", ru: "После will — have.", kk: "Will-ден кейін have." },
    ],
    tasks: [
      c("te", "By 5 pm I ___ for eight hours.", ["will work", "will be working", "will have been working", "worked"], "will have been working", "Длительность к моменту в будущем.", "Болашақтағы сәтке дейінгі ұзақтық."),
      n("fi", "Next year we ___ (live) here for ten years.", ["will have been living", "'ll have been living"], "for ten years к будущему моменту.", "Болашақтағы сәтке дейін for ten years."),
      c("ch", "By June she will have been ___ for a year.", ["teach", "taught", "teaching", "teaches"], "teaching", "will have been + V-ing.", "will have been + V-ing."),
      c("er", "By then we will have been knowing each other for years.", ["By then", "we", "will have been knowing", "each other"], "will have been knowing", "know — will have known.", "Know — will have known."),
      n("co", "By 2030 she will be teaching for 20 years.", "By 2030 she will have been teaching for 20 years.", "Длительность к сроку — will have been + V-ing.", "Мерзімге дейінгі ұзақтық — will have been + V-ing."),
      o({ ru: "К полудню мы будем ехать уже пять часов.", kk: "Түске қарай біз бес сағат жол жүрген боламыз." }, "By noon we will have been driving for five hours.", "by + время + will have been + V-ing + for.", "by + уақыт + will have been + V-ing + for."),
    ],
    test: [
      c("te", "In March I ___ at this company for two years.", ["will work", "will have been working", "am working", "have worked"], "will have been working", "Длительность к марту.", "Наурызға дейінгі ұзақтық."),
      c("ch", "How long will you have been ___ English by the end of the year?", ["learn", "learning", "learned", "learns"], "learning", "will have been + V-ing.", "will have been + V-ing."),
      n("fi", "She will be tired because she ___ (travel) all day.", ["will have been travelling", "will have been traveling", "'ll have been travelling", "'ll have been traveling"], "Причина будущего состояния.", "Болашақтағы күйдің себебі."),
      c("te", "By 2028 they ___ married for twenty years.", ["will have been", "will have been being", "will be", "are"], "will have been", "be — глагол состояния: will have been married.", "Be — күй етістігі: will have been married."),
      c("er", "By Friday he will have being working for a week.", ["By Friday", "he", "will have being working", "for a week"], "will have being working", "Нужно will have been working.", "Will have been working болуы керек."),
      n("co", "By next month I will work here for a year.", "By next month I will have been working here for a year.", "Длительность к сроку — will have been + V-ing.", "Мерзімге дейінгі ұзақтық — will have been + V-ing."),
      c("ch", "This tense always needs ___ .", ["a period of time", "a question word", "the article the", "a modal verb"], "a period of time", "Нужен период: for two hours, for years.", "Уақыт аралығы керек: for two hours, for years."),
      o({ ru: "К июню она будет работать здесь уже пять лет.", kk: "Маусымға қарай оның мұнда жұмыс істегеніне бес жыл болады." }, "By June she will have been working here for five years.", "by + месяц + will have been + V-ing.", "by + ай + will have been + V-ing."),
    ],
  });

  /* ---------- TO BE ---------- */
  G.push({
    id: "to-be", level: "A0", group: "verbs",
    title: { ru: "Глагол to be (am, is, are)", kk: "To be етістігі (am, is, are)", en: "The verb to be" },
    simple: {
      ru: "To be значит «быть, находиться, являться». В русском в настоящем времени его обычно пропускают («Я студентка»), а в английском он обязателен: I am a student. В настоящем у него три формы: am, is, are.",
      kk: "To be — «болу, бар болу, табылу» деген мағынаны білдіреді. Қазақ тілінде оның орнына жіктік жалғау қолданылады («Мен студентпін»), ал ағылшын тілінде ол міндетті: I am a student. Осы шақта оның үш формасы бар: am, is, are.",
    },
    formula: ["I am / he, she, it is / we, you, they are", "S + am/is/are + not", "Am/Is/Are + S ...?"],
    rules: {
      ru: [
        "I → am; he, she, it → is; we, you, they → are.",
        "Сокращения: I'm, she's, it's, we're, they're; isn't, aren't (но I'm not).",
        "Используем для имени, профессии, возраста, места, состояния: She is 19. We are in Almaty. I'm tired.",
        "Вопрос — меняем порядок: Is she a teacher? Are you ready?",
        "В прошедшем: was (I, he, she, it) и were (you, we, they).",
        "В будущем: will be для всех лиц: I will be at home.",
      ],
      kk: [
        "I → am; he, she, it → is; we, you, they → are.",
        "Қысқартулар: I'm, she's, it's, we're, they're; isn't, aren't (бірақ I'm not).",
        "Аты, мамандығы, жасы, орны, күйі туралы айтқанда қолданылады: She is 19. We are in Almaty. I'm tired.",
        "Сұрақта сөз тәртібі ауысады: Is she a teacher? Are you ready?",
        "Өткен шақта: was (I, he, she, it) және were (you, we, they).",
        "Келер шақта барлық жақта will be: I will be at home.",
      ],
    },
    examples: [
      { en: "I am a student.", ru: "Я студентка.", kk: "Мен студентпін." },
      { en: "She is from Kazakhstan.", ru: "Она из Казахстана.", kk: "Ол Қазақстаннан." },
      { en: "We aren't at home.", ru: "Мы не дома.", kk: "Біз үйде емеспіз." },
      { en: "Are you hungry?", ru: "Ты голодна?", kk: "Қарның аш па?" },
      { en: "It was cold yesterday.", ru: "Вчера было холодно.", kk: "Кеше суық болды." },
      { en: "They were at the cinema.", ru: "Они были в кино.", kk: "Олар кинотеатрда болды." },
      { en: "My name is Aruzhan.", ru: "Меня зовут Аружан.", kk: "Менің атым — Аружан." },
    ],
    exceptions: {
      ru: ["I'm not, но не I amn't. В вопросе-хвосте: I'm right, aren't I?", "Возраст — с to be: I am 20 (не I have 20).", "Чувства и состояния — с to be: I'm cold, I'm afraid, I'm late."],
      kk: ["I'm not деп айтылады, I amn't деп айтылмайды. Құйрықты сұрақта: I'm right, aren't I?", "Жас to be арқылы айтылады: I am 20 (I have 20 емес).", "Сезім мен күй to be арқылы айтылады: I'm cold, I'm afraid, I'm late."],
    },
    mistakes: [
      { wrong: "I student.", right: "I am a student.", ru: "В английском am обязателен.", kk: "Ағылшын тілінде am міндетті." },
      { wrong: "She are my friend.", right: "She is my friend.", ru: "С she — is.", kk: "She кезінде is." },
      { wrong: "I have 19 years.", right: "I am 19.", ru: "Возраст выражается через to be.", kk: "Жас to be арқылы беріледі." },
    ],
    tasks: [
      c("ch", "My sister ___ a nurse.", ["am", "is", "are", "be"], "is", "sister = she → is.", "sister = she → is."),
      c("ch", "We ___ students.", ["am", "is", "are", "be"], "are", "we → are.", "we → are."),
      n("fi", "I ___ from Shymkent.", ["am", "'m"], "I → am.", "I → am."),
      c("er", "They is my classmates.", ["They", "is", "my", "classmates"], "is", "they → are.", "they → are."),
      n("co", "He not at home.", ["He isn't at home.", "He is not at home.", "He's not at home."], "Нужен is: He isn't at home.", "Is керек: He isn't at home."),
      o({ ru: "Ты готова?", kk: "Сен дайынсың ба?" }, "Are you ready?", "В вопросе are стоит первым.", "Сұрақта are бірінші тұрады."),
    ],
    test: [
      c("ch", "___ your parents at home?", ["Is", "Are", "Am", "Be"], "Are", "parents = they → Are.", "parents = they → Are."),
      c("ch", "I ___ 20 years old.", ["have", "am", "is", "has"], "am", "Возраст — to be.", "Жас — to be."),
      n("fi", "It ___ very hot yesterday.", "was", "Прошлое, it → was.", "Өткен шақ, it → was."),
      c("ch", "You ___ late again!", ["is", "are", "am", "was"], "are", "you → are.", "you → are."),
      c("er", "She are a good student.", ["She", "are", "a good", "student"], "are", "she → is.", "she → is."),
      n("co", "We was in Astana last week.", "We were in Astana last week.", "we в прошлом → were.", "we өткен шақта → were."),
      c("ch", "I ___ not tired.", ["am", "is", "are", "be"], "am", "I → am not.", "I → am not."),
      o({ ru: "Где твой телефон?", kk: "Телефоның қайда?" }, "Where is your phone?", "Where + is + подлежащее.", "Where + is + бастауыш."),
    ],
  });

  /* ---------- TO HAVE ---------- */
  G.push({
    id: "to-have", level: "A0", group: "verbs",
    title: { ru: "Глагол to have (иметь)", kk: "To have етістігі (ие болу)", en: "The verb to have" },
    simple: {
      ru: "To have значит «иметь». Там, где по-русски говорят «у меня есть», по-английски говорят I have. С he, she, it используется форма has. Также have входит в устойчивые выражения: have breakfast, have a shower.",
      kk: "To have — «ие болу» деген мағынаны білдіреді. Қазақша «менде бар» немесе «менің ... бар» деген жерде ағылшынша I have деп айтылады. He, she, it кезінде has формасы қолданылады. Have тұрақты тіркестерде де кездеседі: have breakfast, have a shower.",
    },
    formula: ["I/you/we/they have; he/she/it has", "S + don't/doesn't have", "Do/Does + S + have ...?"],
    rules: {
      ru: [
        "I, you, we, they → have; he, she, it → has.",
        "Отрицание и вопрос — через do/does: I don't have a car. Does she have a sister?",
        "В британском английском также: I have got / She has got (I've got a cat).",
        "Прошедшее время — had для всех лиц: We had a dog.",
        "Выражения с have: have breakfast/lunch/dinner, have a shower, have a good time, have a rest.",
        "В выражениях have = «делать», поэтому они могут стоять в Continuous: I'm having lunch.",
      ],
      kk: [
        "I, you, we, they → have; he, she, it → has.",
        "Болымсыз және сұраулы түрі do/does арқылы: I don't have a car. Does she have a sister?",
        "Британ ағылшынында бұлай да айтылады: I have got / She has got (I've got a cat).",
        "Өткен шақта барлық жақта had: We had a dog.",
        "Have тіркестері: have breakfast/lunch/dinner, have a shower, have a good time, have a rest.",
        "Тіркестерде have «істеу» мағынасында, сондықтан Continuous-та тұра алады: I'm having lunch.",
      ],
    },
    examples: [
      { en: "I have two brothers.", ru: "У меня два брата.", kk: "Менің екі ағам бар." },
      { en: "She has long dark hair.", ru: "У неё длинные тёмные волосы.", kk: "Оның шашы ұзын әрі қара." },
      { en: "We don't have classes on Sunday.", ru: "По воскресеньям у нас нет занятий.", kk: "Жексенбіде бізде сабақ жоқ." },
      { en: "Do you have a pen?", ru: "У тебя есть ручка?", kk: "Сенде қалам бар ма?" },
      { en: "He has got a new laptop.", ru: "У него новый ноутбук.", kk: "Оның жаңа ноутбугы бар." },
      { en: "We had a great time in Burabay.", ru: "Мы прекрасно провели время в Бурабае.", kk: "Біз Бурабайда керемет уақыт өткіздік." },
    ],
    exceptions: {
      ru: ["has got → отрицание hasn't got, вопрос Has she got...? (без does).", "Возраст не выражается через have: I am 18.", "have to = «должна»: I have to go."],
      kk: ["Has got → болымсызы hasn't got, сұрағы Has she got...? (does-сыз).", "Жас have арқылы айтылмайды: I am 18.", "Have to = «тиіспін, керек»: I have to go."],
    },
    mistakes: [
      { wrong: "She have a cat.", right: "She has a cat.", ru: "С she — has.", kk: "She кезінде has." },
      { wrong: "Does he has a car?", right: "Does he have a car?", ru: "После does — have.", kk: "Does-тан кейін have." },
      { wrong: "I haven't a car.", right: "I don't have a car.", ru: "Обычное отрицание — don't have (или haven't got).", kk: "Әдеттегі болымсыз түрі — don't have (немесе haven't got)." },
    ],
    tasks: [
      c("ch", "My friend ___ a beautiful voice.", ["have", "has", "having", "is"], "has", "friend = he/she → has.", "friend = he/she → has."),
      c("ch", "___ you have any sisters?", ["Do", "Does", "Are", "Have"], "Do", "С you — Do.", "You кезінде Do."),
      n("fi", "We ___ (not / have) a car.", ["don't have", "do not have"], "Отрицание: don't have.", "Болымсыз: don't have."),
      c("er", "Does she has a boyfriend?", ["Does", "she", "has", "a boyfriend"], "has", "После does — have.", "Does-тан кейін have."),
      n("co", "He have got a dog.", ["He has got a dog.", "He's got a dog."], "С he — has got.", "He кезінде has got."),
      o({ ru: "Я обычно завтракаю в восемь.", kk: "Мен әдетте сағат сегізде таңғы ас ішемін." }, "I usually have breakfast at eight.", "have breakfast — завтракать.", "Have breakfast — таңғы ас ішу."),
    ],
    test: [
      c("ch", "They ___ a big house.", ["has", "have", "is", "are"], "have", "they → have.", "they → have."),
      c("ch", "She ___ got blue eyes.", ["have", "has", "is", "does"], "has", "she → has got.", "she → has got."),
      n("fi", "Last year we ___ a dog.", "had", "Прошлое — had.", "Өткен шақ — had."),
      c("ch", "I'm hungry. Let's ___ lunch.", ["make", "have", "do", "take"], "have", "have lunch — обедать.", "Have lunch — түскі ас ішу."),
      c("er", "He don't have a phone.", ["He", "don't", "have", "a phone"], "don't", "С he — doesn't.", "He кезінде doesn't."),
      n("co", "Do she have a car?", "Does she have a car?", "С she — Does.", "She кезінде Does."),
      c("ch", "___ he got a brother?", ["Do", "Does", "Has", "Have"], "Has", "have got → Has he got...?", "have got → Has he got...?"),
      o({ ru: "У тебя есть время?", kk: "Сенің уақытың бар ма?" }, "Do you have time?", "Do + you + have.", "Do + you + have."),
    ],
  });

  /* ---------- ARTICLES ---------- */
  G.push({
    id: "articles", level: "A1", group: "nouns",
    title: { ru: "Артикли a, an, the", kk: "A, an, the артикльдері", en: "Articles" },
    simple: {
      ru: "Артикль — маленькое слово перед существительным. A/an значит «один, какой-то» (впервые упоминаем), the — «тот самый, конкретный» (уже известный). В русском и казахском артиклей нет, поэтому их легко забыть.",
      kk: "Артикль — зат есімнің алдында тұратын шағын сөз. A/an «бір, қандай да бір» дегенді білдіреді (алғаш айтылғанда), the — «нақ сол, белгілі» дегенді білдіреді. Қазақ және орыс тілдерінде артикль жоқ, сондықтан оны ұмытып кету оңай.",
    },
    formula: ["a + согласный звук: a book, a university", "an + гласный звук: an apple, an hour", "the + конкретный / известный предмет"],
    rules: {
      ru: [
        "a/an — только с исчисляемыми существительными в единственном числе: a cat, an egg.",
        "an — перед гласным звуком (не буквой): an hour, an umbrella; но a university, a European.",
        "the — когда предмет известен или единственный: the sun, the teacher (наш преподаватель), the book I bought.",
        "При первом упоминании — a, при повторном — the: I saw a film. The film was great.",
        "Без артикля: имена, города, большинство стран, языки, приёмы пищи, общие понятия во множественном числе: Aliya, Almaty, English, breakfast, Cats are cute.",
        "Профессия — с a: She is a doctor.",
        "the — с превосходной степенью, рядами числительных, океанами, реками, некоторыми странами: the best, the first, the Caspian Sea, the USA.",
      ],
      kk: [
        "A/an — тек жекеше түрдегі саналатын зат есімдермен: a cat, an egg.",
        "An — дауысты дыбыстың (әріптің емес) алдында: an hour, an umbrella; бірақ a university, a European.",
        "The — зат белгілі немесе жалғыз болғанда: the sun, the teacher (біздің мұғалім), the book I bought.",
        "Алғаш айтылғанда — a, қайталанғанда — the: I saw a film. The film was great.",
        "Артикльсіз: адам аттары, қалалар, көптеген елдер, тілдер, ас ішу атаулары, көпше түрдегі жалпы ұғымдар: Aliya, Almaty, English, breakfast, Cats are cute.",
        "Мамандық a арқылы айтылады: She is a doctor.",
        "The — күшейтпелі шырайда, реттік сан есімдерде, мұхиттар, өзендер және кейбір елдер атауларында: the best, the first, the Caspian Sea, the USA.",
      ],
    },
    examples: [
      { en: "I have a sister and a brother.", ru: "У меня есть сестра и брат.", kk: "Менің бір әпкем және бір ағам бар." },
      { en: "She bought an umbrella.", ru: "Она купила зонт.", kk: "Ол қолшатыр сатып алды." },
      { en: "The teacher is in the classroom.", ru: "Преподаватель в аудитории.", kk: "Мұғалім аудиторияда." },
      { en: "I saw a dress. The dress was pink.", ru: "Я увидела платье. Платье было розовым.", kk: "Мен бір көйлек көрдім. Көйлек қызғылт түсті еді." },
      { en: "My mother is a doctor.", ru: "Моя мама — врач.", kk: "Менің анам — дәрігер." },
      { en: "We speak English at the university.", ru: "В университете мы говорим по-английски.", kk: "Университетте біз ағылшынша сөйлейміз." },
      { en: "It's the best café in Astana.", ru: "Это лучшее кафе в Астане.", kk: "Бұл — Астанадағы ең жақсы кафе." },
    ],
    exceptions: {
      ru: ["go to school / to bed / to work — без артикля (по назначению).", "at home, at night, by bus — без артикля.", "play the piano (инструменты), но play football (игры)."],
      kk: ["go to school / to bed / to work — артикльсіз (мақсатына қарай).", "at home, at night, by bus — артикльсіз.", "play the piano (аспаптар), бірақ play football (ойындар)."],
    },
    mistakes: [
      { wrong: "She is doctor.", right: "She is a doctor.", ru: "Перед профессией нужен a.", kk: "Мамандық алдында a керек." },
      { wrong: "I ate a apple.", right: "I ate an apple.", ru: "Перед гласным звуком — an.", kk: "Дауысты дыбыс алдында an." },
      { wrong: "The life is beautiful.", right: "Life is beautiful.", ru: "Общие понятия — без артикля.", kk: "Жалпы ұғымдар артикльсіз айтылады." },
      { wrong: "I live in the Almaty.", right: "I live in Almaty.", ru: "Названия городов — без артикля.", kk: "Қала атаулары артикльсіз." },
    ],
    tasks: [
      c("ch", "She is ___ engineer.", ["a", "an", "the", "—"], "an", "engineer начинается с гласного звука.", "Engineer дауысты дыбыстан басталады."),
      c("ch", "Look at ___ moon!", ["a", "an", "the", "—"], "the", "Луна единственная — the.", "Ай жалғыз — the."),
      c("ch", "I study at ___ university.", ["a", "an", "the", "—"], "a", "university звучит с [j] — согласный звук, поэтому a.", "University [j] дыбысынан басталады — дауыссыз, сондықтан a."),
      c("er", "I want to be an teacher.", ["I", "want to be", "an", "teacher"], "an", "teacher — согласный звук, нужен a.", "Teacher — дауыссыз дыбыс, a керек."),
      n("co", "My father is pilot.", "My father is a pilot.", "Профессия — с a.", "Мамандық — a арқылы."),
      c("ch", "I bought a bag. ___ bag is red.", ["A", "An", "The", "—"], "The", "Повторное упоминание — the.", "Қайта айтылғанда — the."),
    ],
    test: [
      c("ch", "It takes ___ hour to get there.", ["a", "an", "the", "—"], "an", "hour — h не читается, гласный звук.", "Hour — h оқылмайды, дауысты дыбыс."),
      c("ch", "___ Caspian Sea is beautiful.", ["A", "An", "The", "—"], "The", "Моря — с the.", "Теңіз атаулары the арқылы."),
      c("ch", "She speaks ___ Kazakh and English.", ["a", "the", "an", "—"], "—", "Языки — без артикля.", "Тілдер артикльсіз."),
      c("ch", "This is ___ most interesting book I've read.", ["a", "an", "the", "—"], "the", "Превосходная степень — the.", "Күшейтпелі шырай — the."),
      c("er", "We had a breakfast at eight.", ["We", "had", "a breakfast", "at eight"], "a breakfast", "Приёмы пищи — без артикля: had breakfast.", "Ас ішу атаулары артикльсіз: had breakfast."),
      n("co", "I live in the Kazakhstan.", "I live in Kazakhstan.", "Большинство стран — без артикля.", "Көптеген ел атаулары артикльсіз."),
      c("ch", "Can you play ___ guitar?", ["a", "an", "the", "—"], "the", "Музыкальные инструменты — the.", "Музыкалық аспаптар — the."),
      c("ch", "___ dogs are loyal animals.", ["A", "The", "An", "—"], "—", "Общее утверждение во множественном числе — без артикля.", "Көпше түрдегі жалпы тұжырым артикльсіз."),
    ],
  });

  /* ---------- PRONOUNS ---------- */
  G.push({
    id: "pronouns", level: "A0", group: "nouns",
    title: { ru: "Местоимения", kk: "Есімдіктер", en: "Pronouns" },
    simple: {
      ru: "Местоимения заменяют существительные. Личные (I, you, he) стоят на месте подлежащего, объектные (me, you, him) — после глагола и предлогов. Притяжательные показывают принадлежность: my, your, his и mine, yours, his.",
      kk: "Есімдіктер зат есімнің орнына қолданылады. Жіктеу есімдіктері (I, you, he) бастауыш орнында тұрады, объектілік түрі (me, you, him) етістік пен предлогтан кейін келеді. Тәуелдік есімдіктері тиесілікті білдіреді: my, your, his және mine, yours, his.",
    },
    formula: ["I / you / he / she / it / we / they", "me / you / him / her / it / us / them", "my / your / his / her / its / our / their — mine / yours / his / hers / ours / theirs"],
    rules: {
      ru: [
        "Личные местоимения — подлежащее: She works. They study.",
        "Объектные — после глагола и предлогов: I love him. Come with us.",
        "Притяжательные перед существительным: my bag, her phone, their house.",
        "Абсолютные — без существительного: This bag is mine. Is it yours?",
        "Возвратные (-self/-selves): I did it myself. They enjoyed themselves.",
        "it — для предметов, животных и безличных фраз: It's raining. It's five o'clock.",
        "I всегда пишется с большой буквы.",
      ],
      kk: [
        "Жіктеу есімдіктері — бастауыш: She works. They study.",
        "Объектілік түрі — етістік пен предлогтан кейін: I love him. Come with us.",
        "Тәуелдік есімдіктері зат есімнің алдында: my bag, her phone, their house.",
        "Абсолютті түрі — зат есімсіз: This bag is mine. Is it yours?",
        "Өздік есімдіктері (-self/-selves): I did it myself. They enjoyed themselves.",
        "It — заттар, жануарлар және жақсыз сөйлемдер үшін: It's raining. It's five o'clock.",
        "I әрқашан бас әріппен жазылады.",
      ],
    },
    examples: [
      { en: "She loves her job.", ru: "Она любит свою работу.", kk: "Ол өз жұмысын жақсы көреді." },
      { en: "Can you help me?", ru: "Ты можешь мне помочь?", kk: "Маған көмектесе аласың ба?" },
      { en: "This phone is mine, not yours.", ru: "Этот телефон мой, а не твой.", kk: "Бұл телефон сенікі емес, менікі." },
      { en: "We invited them to our party.", ru: "Мы пригласили их на нашу вечеринку.", kk: "Біз оларды кешімізге шақырдық." },
      { en: "I made this cake myself.", ru: "Я сама испекла этот торт.", kk: "Бұл тортты өзім пісірдім." },
      { en: "The cat is eating its food.", ru: "Кошка ест свой корм.", kk: "Мысық өз тамағын жеп жатыр." },
    ],
    exceptions: {
      ru: ["its (его/её — о предмете) ≠ it's (it is).", "Русское «свой» переводится по лицу: I love my mom, she loves her mom.", "В английском нет рода у предметов: стол, книга — всё it."],
      kk: ["Its (оның — зат туралы) ≠ it's (it is).", "Қазақшадағы «өз» сөзі жаққа қарай аударылады: I love my mom, she loves her mom.", "Ағылшын тілінде заттардың тегі жоқ: үстел, кітап — бәрі it."],
    },
    mistakes: [
      { wrong: "Me and my friend went shopping.", right: "My friend and I went shopping.", ru: "В роли подлежащего — I, и его ставят вторым.", kk: "Бастауыш қызметінде I қолданылады және ол екінші тұрады." },
      { wrong: "She loves his mother.", right: "She loves her mother.", ru: "«Свою» для she — her.", kk: "She үшін «өз» — her." },
      { wrong: "This book is my.", right: "This book is mine.", ru: "Без существительного — mine.", kk: "Зат есімсіз — mine." },
    ],
    tasks: [
      c("ch", "Where is Dana? I can't see ___ .", ["she", "her", "hers", "herself"], "her", "После глагола — объектная форма her.", "Етістіктен кейін объектілік түрі her."),
      c("ch", "This is Arman and ___ sister.", ["he", "him", "his", "himself"], "his", "Перед существительным — притяжательное his.", "Зат есім алдында тәуелдік his."),
      c("ch", "Is this pen ___ ?", ["your", "yours", "you", "yourself"], "yours", "Без существительного — yours.", "Зат есімсіз — yours."),
      c("er", "Him is my best friend.", ["Him", "is", "my", "best friend"], "Him", "Подлежащее — He.", "Бастауыш — He."),
      n("co", "The dog wagged it's tail.", "The dog wagged its tail.", "Притяжательное — its без апострофа.", "Тәуелдік түрі — апострофсыз its."),
      o({ ru: "Она сделала это сама.", kk: "Ол мұны өзі жасады." }, "She did it herself.", "Возвратное herself в конце.", "Өздік есімдігі herself соңында."),
    ],
    test: [
      c("ch", "Can you give ___ your number?", ["I", "me", "my", "mine"], "me", "После give — объектная форма.", "Give-тен кейін объектілік түрі."),
      c("ch", "They love ___ new flat.", ["they", "them", "their", "theirs"], "their", "Перед существительным — their.", "Зат есім алдында their."),
      c("ch", "We enjoyed ___ at the party.", ["us", "our", "ourselves", "ours"], "ourselves", "enjoy oneself — хорошо провести время.", "Enjoy oneself — көңілді уақыт өткізу."),
      c("ch", "This bag isn't mine. It's ___ .", ["her", "hers", "she", "herself"], "hers", "Без существительного — hers.", "Зат есімсіз — hers."),
      c("er", "Me am a student.", ["Me", "am", "a", "student"], "Me", "Подлежащее — I.", "Бастауыш — I."),
      n("co", "Aliya called his mother.", "Aliya called her mother.", "Aliya — она, поэтому her.", "Aliya — қыз, сондықтан her."),
      c("ch", "___ is raining.", ["It", "He", "This", "There"], "It", "Безличные фразы о погоде — It.", "Ауа райы туралы жақсыз сөйлемдер — It."),
      o({ ru: "Это не их машина.", kk: "Бұл олардың көлігі емес." }, "This is not their car.", "their перед существительным.", "Their зат есімнің алдында."),
    ],
  });

  /* ---------- PREPOSITIONS ---------- */
  G.push({
    id: "prepositions", level: "A1", group: "syntax",
    title: { ru: "Предлоги места и времени", kk: "Мекен мен уақыт предлогтары", en: "Prepositions" },
    simple: {
      ru: "Предлоги показывают, где и когда что-то происходит. Самые важные — in, on, at. В русском и казахском их роль часто выполняют падежи и окончания, поэтому предлоги нужно запоминать вместе с выражениями.",
      kk: "Предлогтар бір нәрсенің қайда және қашан болатынын көрсетеді. Ең маңыздылары — in, on, at. Қазақ тілінде олардың қызметін көбіне септік жалғаулары мен септеуліктер атқарады, сондықтан предлогтарды тіркестерімен бірге жаттаған дұрыс.",
    },
    formula: ["at + точное время / точка: at 5 o'clock, at the bus stop", "on + день / дата / поверхность: on Monday, on the table", "in + месяц / год / внутри: in May, in 2025, in the bag"],
    rules: {
      ru: [
        "Время: at 7 pm, at night, at the weekend (брит.); on Monday, on 5 May, on my birthday; in June, in 2026, in the morning, in summer.",
        "Место: in — внутри (in the room, in Almaty); on — на поверхности (on the wall, on the floor); at — в точке (at the door, at university, at home).",
        "Движение: to — к/в (go to school), into — внутрь, from — из/от.",
        "under — под, next to — рядом, between — между, behind — позади, in front of — перед, opposite — напротив.",
        "Транспорт: by bus, by car, by plane, но on foot.",
        "Многие глаголы и прилагательные требуют своих предлогов: listen to, wait for, depend on, good at, interested in, afraid of.",
      ],
      kk: [
        "Уақыт: at 7 pm, at night, at the weekend (брит.); on Monday, on 5 May, on my birthday; in June, in 2026, in the morning, in summer.",
        "Мекен: in — ішінде (in the room, in Almaty); on — бетінде (on the wall, on the floor); at — нақты нүктеде (at the door, at university, at home).",
        "Қозғалыс: to — бір жерге қарай (go to school), into — ішіне, from — бір жерден.",
        "Under — астында, next to — жанында, between — арасында, behind — артында, in front of — алдында, opposite — қарсысында.",
        "Көлік: by bus, by car, by plane, бірақ on foot.",
        "Көптеген етістіктер мен сын есімдер белгілі предлогты талап етеді: listen to, wait for, depend on, good at, interested in, afraid of.",
      ],
    },
    examples: [
      { en: "The lecture starts at nine.", ru: "Лекция начинается в девять.", kk: "Дәріс сағат тоғызда басталады." },
      { en: "My birthday is on 14 April.", ru: "Мой день рождения 14 апреля.", kk: "Менің туған күнім — 14 сәуірде." },
      { en: "I was born in 2006.", ru: "Я родилась в 2006 году.", kk: "Мен 2006 жылы туылдым." },
      { en: "Your keys are on the table.", ru: "Твои ключи на столе.", kk: "Кілттерің үстелдің үстінде." },
      { en: "She is waiting for you at the entrance.", ru: "Она ждёт тебя у входа.", kk: "Ол сені кіреберісте күтіп тұр." },
      { en: "The café is between the bank and the pharmacy.", ru: "Кафе находится между банком и аптекой.", kk: "Кафе банк пен дәріхананың арасында орналасқан." },
      { en: "I go to university by bus.", ru: "Я езжу в университет на автобусе.", kk: "Мен университетке автобуспен барамын." },
    ],
    exceptions: {
      ru: ["at night, но in the morning / in the afternoon / in the evening.", "go home — без to; arrive in (город, страна), arrive at (здание, аэропорт).", "Перед next, last, this, every предлог времени не ставится: next week, last Monday."],
      kk: ["at night, бірақ in the morning / in the afternoon / in the evening.", "Go home — to-сыз; arrive in (қала, ел), arrive at (ғимарат, әуежай).", "Next, last, this, every сөздерінің алдында уақыт предлогы қойылмайды: next week, last Monday."],
    },
    mistakes: [
      { wrong: "I was born at 2005.", right: "I was born in 2005.", ru: "С годами — in.", kk: "Жылдармен in қолданылады." },
      { wrong: "See you in Monday.", right: "See you on Monday.", ru: "С днями недели — on.", kk: "Апта күндерімен on." },
      { wrong: "I'm waiting you.", right: "I'm waiting for you.", ru: "wait for — ждать кого-то.", kk: "Wait for — біреуді күту." },
      { wrong: "We met on last Friday.", right: "We met last Friday.", ru: "Перед last предлог не нужен.", kk: "Last алдында предлог керек емес." },
    ],
    tasks: [
      c("ch", "The film starts ___ 8 pm.", ["in", "on", "at", "by"], "at", "Точное время — at.", "Нақты уақыт — at."),
      c("ch", "We have English ___ Tuesdays.", ["in", "on", "at", "to"], "on", "Дни недели — on.", "Апта күндері — on."),
      c("ch", "She lives ___ Astana.", ["in", "on", "at", "to"], "in", "Город — in.", "Қала — in."),
      c("er", "I am interested on art.", ["I am", "interested", "on", "art"], "on", "interested in.", "interested in."),
      n("co", "I go to work by foot.", "I go to work on foot.", "Пешком — on foot.", "Жаяу — on foot."),
      c("ch", "The cat is hiding ___ the bed.", ["under", "between", "at", "to"], "under", "под — under.", "астында — under."),
    ],
    test: [
      c("ch", "I usually drink tea ___ the morning.", ["at", "on", "in", "by"], "in", "in the morning.", "in the morning."),
      c("ch", "My birthday is ___ 3 March.", ["in", "on", "at", "to"], "on", "Дата — on.", "Күн-ай — on."),
      c("ch", "Please listen ___ me.", ["at", "to", "for", "on"], "to", "listen to.", "listen to."),
      c("ch", "We arrived ___ the airport at 6.", ["in", "at", "to", "on"], "at", "arrive at + здание/аэропорт.", "arrive at + ғимарат/әуежай."),
      c("er", "She is very good in maths.", ["She is", "very good", "in", "maths"], "in", "good at.", "good at."),
      n("co", "We'll meet on next week.", "We'll meet next week.", "Перед next предлог не нужен.", "Next алдында предлог қойылмайды."),
      c("ch", "I'm afraid ___ spiders.", ["from", "of", "at", "with"], "of", "afraid of.", "afraid of."),
      c("ch", "The pharmacy is ___ the bank and the café.", ["between", "among", "under", "at"], "between", "Между двумя — between.", "Екеуінің арасында — between."),
    ],
  });

  /* ---------- MODAL VERBS ---------- */
  G.push({
    id: "modal-verbs", level: "A2", group: "verbs",
    title: { ru: "Модальные глаголы", kk: "Модаль етістіктер", en: "Modal verbs" },
    simple: {
      ru: "Модальные глаголы (can, must, should, may, might, could, have to) выражают умение, разрешение, обязанность, совет или вероятность. После них глагол стоит без to. Они не меняются по лицам: she can, he must.",
      kk: "Модаль етістіктер (can, must, should, may, might, could, have to) қабілетті, рұқсатты, міндетті, кеңесті немесе ықтималдықты білдіреді. Олардан кейін етістік to-сыз тұрады. Олар жаққа қарай өзгермейді: she can, he must.",
    },
    formula: ["S + modal + V", "S + modal + not + V (can't, mustn't, shouldn't)", "Modal + S + V?"],
    rules: {
      ru: [
        "can — умею/могу: I can swim. could — умела (в прошлом) или вежливая просьба: Could you help me?",
        "must — сильная обязанность или вывод: You must wear a seat belt. She must be tired.",
        "have to — обязанность из-за обстоятельств: I have to work on Saturday. В прошлом — had to.",
        "should — совет: You should see a doctor.",
        "may/might — возможность или вежливое разрешение: It might rain. May I come in?",
        "mustn't — запрещено; don't have to — не обязательно: You mustn't smoke here. You don't have to come.",
        "После модальных — глагол без to, без -s; вопрос и отрицание без do: Can she drive? He can't drive.",
      ],
      kk: [
        "Can — істей аламын: I can swim. Could — өткенде істей алатынмын немесе сыпайы өтініш: Could you help me?",
        "Must — күшті міндет немесе тұжырым: You must wear a seat belt. She must be tired.",
        "Have to — жағдайға байланысты міндет: I have to work on Saturday. Өткен шақта — had to.",
        "Should — кеңес: You should see a doctor.",
        "May/might — мүмкіндік немесе сыпайы рұқсат: It might rain. May I come in?",
        "Mustn't — болмайды, тыйым салынған; don't have to — міндетті емес: You mustn't smoke here. You don't have to come.",
        "Модаль етістіктен кейін етістік to-сыз, -s-сыз тұрады; сұрақ пен болымсыз түрі do-сыз жасалады: Can she drive? He can't drive.",
      ],
    },
    examples: [
      { en: "I can speak three languages.", ru: "Я говорю на трёх языках.", kk: "Мен үш тілде сөйлей аламын." },
      { en: "Could you repeat that, please?", ru: "Не могли бы вы повторить?", kk: "Қайталап жібересіз бе?" },
      { en: "You should drink more water.", ru: "Тебе стоит пить больше воды.", kk: "Саған көбірек су ішу керек." },
      { en: "Students must not use phones during the exam.", ru: "Студентам запрещено пользоваться телефонами на экзамене.", kk: "Емтихан кезінде студенттерге телефон қолдануға болмайды." },
      { en: "I have to get up early tomorrow.", ru: "Завтра мне нужно рано встать.", kk: "Ертең маған ерте тұру керек." },
      { en: "She might come later.", ru: "Она, возможно, придёт позже.", kk: "Ол кейінірек келуі мүмкін." },
      { en: "You don't have to pay — it's free.", ru: "Платить не нужно — это бесплатно.", kk: "Ақша төлеудің қажеті жоқ — бұл тегін." },
    ],
    exceptions: {
      ru: ["У must нет прошедшего времени — используем had to.", "can в будущем — will be able to: I'll be able to drive next year.", "ought to = should, но с to: You ought to rest."],
      kk: ["Must-тың өткен шағы жоқ — орнына had to қолданылады.", "Can келер шақта — will be able to: I'll be able to drive next year.", "Ought to = should, бірақ to-мен: You ought to rest."],
    },
    mistakes: [
      { wrong: "She cans dance.", right: "She can dance.", ru: "Модальные глаголы не получают -s.", kk: "Модаль етістіктерге -s жалғанбайды." },
      { wrong: "You must to study.", right: "You must study.", ru: "После must — без to.", kk: "Must-тан кейін to жоқ." },
      { wrong: "Do you can swim?", right: "Can you swim?", ru: "Вопрос без do.", kk: "Сұрақ do-сыз жасалады." },
      { wrong: "Yesterday I must stay home.", right: "Yesterday I had to stay home.", ru: "В прошлом — had to.", kk: "Өткен шақта — had to." },
    ],
    tasks: [
      c("ch", "You look tired. You ___ go to bed early.", ["should", "can", "may", "have"], "should", "Совет — should.", "Кеңес — should."),
      c("ch", "___ I open the window?", ["Must", "May", "Should to", "Have"], "May", "Вежливое разрешение — May I...?", "Сыпайы рұқсат — May I...?"),
      c("ch", "It's free. You ___ pay.", ["mustn't", "don't have to", "can't", "shouldn't to"], "don't have to", "Не обязательно — don't have to.", "Міндетті емес — don't have to."),
      c("er", "He can to play the guitar.", ["He", "can", "to play", "the guitar"], "to play", "После can — без to.", "Can-нан кейін to жоқ."),
      n("co", "She musts finish the report.", "She must finish the report.", "must не меняется.", "Must өзгермейді."),
      o({ ru: "Не могли бы вы мне помочь?", kk: "Маған көмектесе аласыз ба?" }, "Could you help me?", "Вежливая просьба — Could you...?", "Сыпайы өтініш — Could you...?"),
    ],
    test: [
      c("ch", "You ___ smoke in the hospital. It's forbidden.", ["mustn't", "don't have to", "needn't", "might not"], "mustn't", "Запрет — mustn't.", "Тыйым — mustn't."),
      c("ch", "When I was five, I ___ read.", ["can", "could", "must", "should"], "could", "Умение в прошлом — could.", "Өткендегі қабілет — could."),
      n("fi", "Yesterday we ___ (have to) wait for an hour.", "had to", "Прошедшее от have to — had to.", "Have to өткен шақта — had to."),
      c("ch", "Take an umbrella. It ___ rain.", ["might", "must to", "can to", "should to"], "might", "Возможность — might.", "Мүмкіндік — might."),
      c("er", "Do you can help me?", ["Do", "you", "can", "help me"], "Do", "Вопрос с can — без do: Can you help me?", "Can-мен сұрақ do-сыз: Can you help me?"),
      n("co", "Next year I can drive.", ["Next year I will be able to drive.", "Next year I'll be able to drive."], "Будущее от can — will be able to.", "Can келер шақта — will be able to."),
      c("ch", "She has studied all night. She ___ be tired.", ["must", "can't", "mustn't", "has"], "must", "Логический вывод — must.", "Логикалық тұжырым — must."),
      o({ ru: "Тебе стоит обратиться к врачу.", kk: "Саған дәрігерге қаралу керек." }, "You should see a doctor.", "should + V.", "should + V."),
    ],
  });

  /* ---------- PASSIVE VOICE ---------- */
  G.push({
    id: "passive-voice", level: "B1", group: "verbs",
    title: { ru: "Страдательный залог (Passive Voice)", kk: "Ырықсыз етіс (Passive Voice)", en: "Passive voice" },
    simple: {
      ru: "В страдательном залоге важно не кто делает, а что происходит с предметом: The house was built in 1990. Формула: to be в нужном времени + V3. Исполнителя можно добавить через by.",
      kk: "Ырықсыз етісте іс-әрекетті кім жасағаны емес, затқа не болғаны маңызды: The house was built in 1990. Формуласы: тиісті шақтағы to be + V3. Орындаушыны by арқылы қосуға болады.",
    },
    formula: ["Object + be + V3 (+ by ...)", "Object + be + not + V3", "Be + object + V3?"],
    rules: {
      ru: [
        "Present Simple: am/is/are + V3 — English is spoken here.",
        "Past Simple: was/were + V3 — The letter was written yesterday.",
        "Present Perfect: have/has been + V3 — The work has been done.",
        "Future: will be + V3 — The results will be announced tomorrow.",
        "Continuous: is/was being + V3 — The room is being cleaned.",
        "С модальными: modal + be + V3 — It must be done today.",
        "Исполнителя вводим через by, только если он важен: The book was written by Abai.",
      ],
      kk: [
        "Present Simple: am/is/are + V3 — English is spoken here.",
        "Past Simple: was/were + V3 — The letter was written yesterday.",
        "Present Perfect: have/has been + V3 — The work has been done.",
        "Future: will be + V3 — The results will be announced tomorrow.",
        "Continuous: is/was being + V3 — The room is being cleaned.",
        "Модаль етістіктермен: modal + be + V3 — It must be done today.",
        "Орындаушы маңызды болса ғана by арқылы беріледі: The book was written by Abai.",
      ],
    },
    examples: [
      { en: "This dress was made in Italy.", ru: "Это платье сшито в Италии.", kk: "Бұл көйлек Италияда тігілген." },
      { en: "Kazakh is spoken by millions of people.", ru: "На казахском говорят миллионы людей.", kk: "Қазақ тілінде миллиондаған адам сөйлейді." },
      { en: "The exam results will be published on Friday.", ru: "Результаты экзамена опубликуют в пятницу.", kk: "Емтихан нәтижелері жұмада жарияланады." },
      { en: "My phone has been stolen!", ru: "У меня украли телефон!", kk: "Менің телефонымды ұрлап кетті!" },
      { en: "The room is being cleaned now.", ru: "Комнату сейчас убирают.", kk: "Бөлме қазір жиналып жатыр." },
      { en: "The poem was written by Abai.", ru: "Это стихотворение написал Абай.", kk: "Бұл өлеңді Абай жазған." },
    ],
    exceptions: {
      ru: ["Непереходные глаголы (arrive, happen, die, sleep) не имеют пассива.", "Неопределённо-личные фразы по-русски («говорят», «мне сказали») часто переводятся пассивом: I was told..., It is said that..."],
      kk: ["Салт етістіктердің (arrive, happen, die, sleep) ырықсыз етісі болмайды.", "«Айтады», «маған айтты» сияқты белгісіз жақты сөйлемдер көбіне ырықсыз етіспен аударылады: I was told..., It is said that..."],
    },
    mistakes: [
      { wrong: "The house built in 1990.", right: "The house was built in 1990.", ru: "Пропущен глагол be.", kk: "Be етістігі түсіп қалған." },
      { wrong: "The letter was wrote yesterday.", right: "The letter was written yesterday.", ru: "Нужна V3: written.", kk: "V3 керек: written." },
      { wrong: "The accident was happened at night.", right: "The accident happened at night.", ru: "happen не имеет пассива.", kk: "Happen-нің ырықсыз етісі жоқ." },
    ],
    tasks: [
      c("ch", "This bridge ___ in 2010.", ["built", "was built", "is building", "has built"], "was built", "Прошлое + пассив — was + V3.", "Өткен шақ + ырықсыз етіс — was + V3."),
      c("ch", "English ___ all over the world.", ["speaks", "is spoken", "is speaking", "spoke"], "is spoken", "Present Simple Passive.", "Present Simple Passive."),
      n("fi", "The results ___ (announce) tomorrow.", "will be announced", "Будущее: will be + V3.", "Келер шақ: will be + V3."),
      c("er", "The cake was eat by the children.", ["The cake", "was", "eat", "by the children"], "eat", "Нужна V3: eaten.", "V3 керек: eaten."),
      n("co", "My bag has stolen.", "My bag has been stolen.", "Present Perfect Passive — has been + V3.", "Present Perfect Passive — has been + V3."),
      o({ ru: "Комнату убирают каждый день.", kk: "Бөлме күн сайын жиналады." }, "The room is cleaned every day.", "is + V3.", "is + V3."),
    ],
    test: [
      c("ch", "The new library ___ next year.", ["will open", "will be opened", "is opened", "opened"], "will be opened", "Будущее, пассив.", "Келер шақ, ырықсыз етіс."),
      c("ch", "The documents ___ right now.", ["are checked", "are being checked", "checked", "have checked"], "are being checked", "Сейчас — is/are being + V3.", "Қазір — is/are being + V3."),
      n("fi", "This song ___ (sing) by Dimash.", "is sung", "sing – sang – sung.", "sing – sang – sung."),
      c("ch", "The homework must ___ by Monday.", ["do", "be done", "been done", "doing"], "be done", "modal + be + V3.", "modal + be + V3."),
      c("er", "The film was directed from a famous director.", ["The film", "was directed", "from", "a famous director"], "from", "Исполнитель — by.", "Орындаушы — by."),
      n("co", "The letters was sent yesterday.", "The letters were sent yesterday.", "letters — множественное число: were.", "Letters — көпше түр: were."),
      c("ch", "Something strange ___ last night.", ["was happened", "happened", "has been happened", "is happened"], "happened", "happen — без пассива.", "Happen ырықсыз етіске түспейді."),
      o({ ru: "Мне сказали прийти в десять.", kk: "Маған сағат онда келу керектігін айтты." }, "I was told to come at ten.", "Пассив: I was told...", "Ырықсыз етіс: I was told..."),
    ],
  });

  /* ---------- REPORTED SPEECH ---------- */
  G.push({
    id: "reported-speech", level: "B1", group: "syntax",
    title: { ru: "Косвенная речь", kk: "Төлеу сөз", en: "Reported speech" },
    simple: {
      ru: "Косвенная речь — пересказ чужих слов без кавычек: She said she was tired. Если глагол said в прошедшем, время в пересказе обычно сдвигается на шаг назад. Местоимения и слова времени тоже меняются.",
      kk: "Төлеу сөз — біреудің сөзін тырнақшасыз жеткізу: She said she was tired. Егер said етістігі өткен шақта болса, жеткізілетін сөйлемдегі шақ әдетте бір саты артқа ығысады. Есімдіктер мен уақыт сөздері де өзгереді.",
    },
    formula: ["S + said (that) + S + V (сдвиг времени)", "S + told + someone + (that) ...", "S + asked + if/whether / wh-word + S + V"],
    rules: {
      ru: [
        "Present Simple → Past Simple: «I like it» → She said she liked it.",
        "Present Continuous → Past Continuous; Present Perfect и Past Simple → Past Perfect.",
        "will → would, can → could, may → might, must → had to.",
        "said — без дополнения (He said that...); told — с дополнением (He told me that...).",
        "Вопросы: прямой порядок слов, без do/did; общие — с if/whether: She asked if I was ready. He asked where I lived.",
        "Просьбы и приказы: told/asked + to + V: She told me to wait. He asked me not to be late.",
        "Меняются слова: now → then, today → that day, tomorrow → the next day, yesterday → the day before, here → there, this → that.",
      ],
      kk: [
        "Present Simple → Past Simple: «I like it» → She said she liked it.",
        "Present Continuous → Past Continuous; Present Perfect пен Past Simple → Past Perfect.",
        "will → would, can → could, may → might, must → had to.",
        "Said — толықтауышсыз (He said that...); told — толықтауышпен (He told me that...).",
        "Сұрақтар: тура сөз тәртібі, do/did жоқ; жалпы сұрақтар if/whether арқылы: She asked if I was ready. He asked where I lived.",
        "Өтініш пен бұйрық: told/asked + to + V: She told me to wait. He asked me not to be late.",
        "Сөздер өзгереді: now → then, today → that day, tomorrow → the next day, yesterday → the day before, here → there, this → that.",
      ],
    },
    examples: [
      { en: "She said she was busy.", ru: "Она сказала, что занята.", kk: "Ол бос емес екенін айтты." },
      { en: "He told me he had lost his keys.", ru: "Он сказал мне, что потерял ключи.", kk: "Ол маған кілттерін жоғалтып алғанын айтты." },
      { en: "They said they would come the next day.", ru: "Они сказали, что придут на следующий день.", kk: "Олар келесі күні келетіндерін айтты." },
      { en: "The teacher asked if we had finished.", ru: "Преподаватель спросил, закончили ли мы.", kk: "Мұғалім біздің аяқтаған-аяқтамағанымызды сұрады." },
      { en: "She asked me where I lived.", ru: "Она спросила, где я живу.", kk: "Ол менен қайда тұратынымды сұрады." },
      { en: "Mom told me to call her.", ru: "Мама велела мне позвонить ей.", kk: "Анам маған өзіне қоңырау шалуымды айтты." },
    ],
    exceptions: {
      ru: ["Если главный глагол в настоящем (says), время не меняется: She says she is tired.", "Общеизвестные факты можно не сдвигать: He said the Earth goes round the Sun.", "Past Perfect, would, could, should, might не меняются."],
      kk: ["Басыңқы етістік осы шақта болса (says), шақ өзгермейді: She says she is tired.", "Жалпыға белгілі фактілер ығыспауы мүмкін: He said the Earth goes round the Sun.", "Past Perfect, would, could, should, might өзгермейді."],
    },
    mistakes: [
      { wrong: "She said me that she was tired.", right: "She told me that she was tired.", ru: "С дополнением — told, а не said.", kk: "Толықтауышпен said емес, told." },
      { wrong: "He asked where did I live.", right: "He asked where I lived.", ru: "В косвенном вопросе — прямой порядок, без did.", kk: "Төлеу сұрақта тура сөз тәртібі, did жоқ." },
      { wrong: "She said she will come.", right: "She said she would come.", ru: "will → would.", kk: "will → would." },
    ],
    tasks: [
      c("ch", "«I am hungry.» → She said she ___ hungry.", ["is", "was", "has been", "will be"], "was", "is → was.", "is → was."),
      c("ch", "He ___ me that he was leaving.", ["said", "told", "asked", "spoke"], "told", "told + кому.", "told + кімге."),
      n("fi", "«I will help you.» → He said he ___ help me.", "would", "will → would.", "will → would."),
      c("er", "She asked me what was my name.", ["She asked me", "what", "was my name"], "was my name", "Прямой порядок: what my name was.", "Тура сөз тәртібі: what my name was."),
      n("co", "He said me he was busy.", ["He told me he was busy.", "He said he was busy.", "He told me that he was busy.", "He said that he was busy."], "said — без me; told me.", "Said — me-сіз; told me."),
      o({ ru: "Она попросила меня подождать.", kk: "Ол менен күте тұруымды өтінді." }, "She asked me to wait.", "asked + кого + to + V.", "asked + кімді + to + V."),
    ],
    test: [
      c("ch", "«I have finished.» → He said he ___ .", ["has finished", "had finished", "finished", "finishes"], "had finished", "Present Perfect → Past Perfect.", "Present Perfect → Past Perfect."),
      c("ch", "«Are you ready?» → She asked ___ I was ready.", ["that", "if", "what", "do"], "if", "Общий вопрос — if/whether.", "Жалпы сұрақ — if/whether."),
      c("ch", "«Don't be late.» → The teacher told us ___ late.", ["don't be", "not to be", "to not being", "not be"], "not to be", "Отрицательная просьба — not to + V.", "Болымсыз өтініш — not to + V."),
      n("fi", "«I can swim.» → She said she ___ swim.", "could", "can → could.", "can → could."),
      c("ch", "«I'll call you tomorrow.» → He said he would call me ___ .", ["tomorrow", "the next day", "yesterday", "today"], "the next day", "tomorrow → the next day.", "tomorrow → the next day."),
      c("er", "He asked me where did I work.", ["He asked me", "where", "did I work"], "did I work", "Нужно where I worked.", "Where I worked болуы керек."),
      n("co", "She said that she is a student. (сдвиг)", "She said that she was a student.", "После said — was.", "Said-тан кейін was."),
      o({ ru: "Он спросил, где я живу.", kk: "Ол менің қайда тұратынымды сұрады." }, "He asked where I lived.", "Косвенный вопрос: прямой порядок слов.", "Төлеу сұрақ: тура сөз тәртібі."),
    ],
  });

  /* ---------- CONDITIONALS ---------- */
  G.push({
    id: "conditionals", level: "B1", group: "syntax",
    title: { ru: "Условные предложения", kk: "Шартты сөйлемдер", en: "Conditionals" },
    simple: {
      ru: "Условные предложения состоят из двух частей: условие (if...) и результат. Есть четыре основных типа: от реальных фактов (0) до сожалений о прошлом (3). Главное правило: после if не ставим will.",
      kk: "Шартты сөйлем екі бөліктен тұрады: шарт (if...) және нәтиже. Төрт негізгі түрі бар: нақты фактілерден (0) бастап өткенге өкінуге (3) дейін. Басты ереже: if-тен кейін will қойылмайды.",
    },
    formula: ["0: If + Present, Present", "1: If + Present, will + V", "2: If + Past, would + V", "3: If + Past Perfect, would have + V3"],
    rules: {
      ru: [
        "Zero — общие истины: If you heat ice, it melts.",
        "First — реальное будущее: If it rains, we will stay home.",
        "Second — нереальное настоящее/будущее: If I had money, I would travel. (С to be — were для всех: If I were you...)",
        "Third — нереальное прошлое, сожаление: If I had studied, I would have passed.",
        "После if (и when, unless) — никогда will/would в условной части.",
        "unless = if not: Unless you hurry, you'll be late.",
        "Части можно менять местами; запятая ставится, если if стоит в начале.",
      ],
      kk: [
        "Zero — жалпы ақиқат: If you heat ice, it melts.",
        "First — нақты болашақ: If it rains, we will stay home.",
        "Second — шындыққа жанаспайтын осы/келер шақ: If I had money, I would travel. (To be барлық жақта were: If I were you...)",
        "Third — шындыққа жанаспайтын өткен, өкініш: If I had studied, I would have passed.",
        "If-тен (when, unless) кейінгі шарт бөлігінде will/would ешқашан қойылмайды.",
        "Unless = if not: Unless you hurry, you'll be late.",
        "Бөліктердің орнын ауыстыруға болады; if басында тұрса, үтір қойылады.",
      ],
    },
    examples: [
      { en: "If you mix red and white, you get pink.", ru: "Если смешать красный и белый, получится розовый.", kk: "Қызыл мен ақты араластырсаң, қызғылт түс шығады." },
      { en: "If I finish early, I'll call you.", ru: "Если я закончу рано, я тебе позвоню.", kk: "Ерте бітірсем, саған қоңырау шаламын." },
      { en: "If I were you, I would apply for the grant.", ru: "На твоём месте я бы подала заявку на грант.", kk: "Сенің орныңда болсам, грантқа өтінім берер едім." },
      { en: "If I had more time, I would learn Korean.", ru: "Если бы у меня было больше времени, я бы учила корейский.", kk: "Уақытым көбірек болса, корей тілін үйренер едім." },
      { en: "If she had left earlier, she wouldn't have missed the bus.", ru: "Если бы она вышла раньше, она бы не опоздала на автобус.", kk: "Ол ертерек шыққанда, автобустан қалмас еді." },
      { en: "Unless you practise, you won't improve.", ru: "Если не будешь практиковаться, не станешь лучше.", kk: "Жаттықпасаң, жетілмейсің." },
    ],
    exceptions: {
      ru: ["If I were — нормативная форма во втором типе; If I was — разговорная.", "Смешанный тип: If I had studied medicine, I would be a doctor now.", "Вместо will в главной части возможны can, may, might: If you ask, she might help."],
      kk: ["If I were — екінші түрдегі нормативтік форма; If I was — ауызекі түрі.", "Аралас түр: If I had studied medicine, I would be a doctor now.", "Басыңқы бөлікте will орнына can, may, might болуы мүмкін: If you ask, she might help."],
    },
    mistakes: [
      { wrong: "If it will rain, we'll stay home.", right: "If it rains, we'll stay home.", ru: "После if — без will.", kk: "If-тен кейін will жоқ." },
      { wrong: "If I would have money, I would buy it.", right: "If I had money, I would buy it.", ru: "В условии второго типа — Past Simple.", kk: "Екінші түрдің шарт бөлігінде Past Simple." },
      { wrong: "If I had known, I would come.", right: "If I had known, I would have come.", ru: "Третий тип — would have + V3.", kk: "Үшінші түр — would have + V3." },
    ],
    tasks: [
      c("ch", "If you ___ water to 100°C, it boils.", ["heat", "will heat", "heated", "would heat"], "heat", "Zero conditional — Present.", "Zero conditional — Present."),
      c("ch", "If she studies hard, she ___ the exam.", ["passes", "will pass", "would pass", "passed"], "will pass", "First conditional — will + V.", "First conditional — will + V."),
      n("fi", "If I ___ (be) you, I would talk to her.", "were", "If I were you — второй тип.", "If I were you — екінші түр."),
      c("er", "If I will see him, I'll tell him.", ["If", "I will see", "him", "I'll tell him"], "I will see", "После if — Present: I see.", "If-тен кейін Present: I see."),
      n("co", "If I had known, I would help you.", "If I had known, I would have helped you.", "Третий тип — would have + V3.", "Үшінші түр — would have + V3."),
      o({ ru: "Если бы у меня была машина, я бы тебя подвезла.", kk: "Көлігім болса, сені апарып салар едім." }, "If I had a car, I would give you a lift.", "Второй тип: If + Past, would + V.", "Екінші түр: If + Past, would + V."),
    ],
    test: [
      c("ch", "If I won the lottery, I ___ a house for my parents.", ["will buy", "would buy", "buy", "bought"], "would buy", "Второй тип — would + V.", "Екінші түр — would + V."),
      c("ch", "If we had left earlier, we ___ the train.", ["would catch", "would have caught", "will catch", "caught"], "would have caught", "Третий тип.", "Үшінші түр."),
      c("ch", "___ you hurry, you'll miss the bus.", ["If", "Unless", "When", "Because"], "Unless", "unless = if not.", "unless = if not."),
      n("fi", "If it ___ (rain) tomorrow, we'll stay home.", "rains", "First conditional: If + Present.", "First conditional: If + Present."),
      c("te", "Which type is this: If I had wings, I would fly.", ["Zero", "First", "Second", "Third"], "Second", "Нереальное настоящее — второй тип.", "Шындыққа жанаспайтын осы шақ — екінші түр."),
      c("er", "If I would know the answer, I would tell you.", ["If", "I would know", "the answer", "I would tell you"], "I would know", "Нужно If I knew.", "If I knew болуы керек."),
      n("co", "If she will call, tell her I'm busy.", "If she calls, tell her I'm busy.", "После if — Present.", "If-тен кейін Present."),
      o({ ru: "Если ты нагреешь лёд, он тает.", kk: "Мұзды қыздырсаң, ол ериді." }, "If you heat ice, it melts.", "Zero conditional.", "Zero conditional."),
    ],
  });

  /* ---------- GERUND ---------- */
  G.push({
    id: "gerund", level: "B1", group: "verbs",
    title: { ru: "Герундий (V-ing как существительное)", kk: "Герундий (зат есім ретіндегі V-ing)", en: "Gerund" },
    simple: {
      ru: "Герундий — глагол с -ing, который работает как существительное: Swimming is fun. Он стоит после некоторых глаголов (enjoy, finish, avoid), после всех предлогов и может быть подлежащим.",
      kk: "Герундий — зат есім қызметін атқаратын -ing жалғаулы етістік: Swimming is fun. Ол кейбір етістіктерден (enjoy, finish, avoid) кейін, барлық предлогтардан кейін келеді және бастауыш бола алады.",
    },
    formula: ["V-ing + V... (подлежащее): Reading is useful.", "Verb + V-ing: enjoy reading", "Preposition + V-ing: good at drawing"],
    rules: {
      ru: [
        "Герундий как подлежащее: Learning languages opens doors.",
        "После глаголов: enjoy, finish, avoid, mind, suggest, keep, practise, miss, can't stand, give up, consider.",
        "После любого предлога: interested in learning, good at singing, before leaving, without saying.",
        "После выражений: It's no use..., It's worth..., I'm looking forward to..., I'm used to...",
        "Отрицание: not + V-ing: I enjoy not working on Sundays.",
        "like, love, hate, prefer, start, begin — можно и с -ing, и с to + V почти без разницы в значении.",
      ],
      kk: [
        "Герундий бастауыш ретінде: Learning languages opens doors.",
        "Мына етістіктерден кейін: enjoy, finish, avoid, mind, suggest, keep, practise, miss, can't stand, give up, consider.",
        "Кез келген предлогтан кейін: interested in learning, good at singing, before leaving, without saying.",
        "Мына тіркестерден кейін: It's no use..., It's worth..., I'm looking forward to..., I'm used to...",
        "Болымсыз түрі: not + V-ing: I enjoy not working on Sundays.",
        "Like, love, hate, prefer, start, begin — -ing-пен де, to + V-мен де айтарлықтай мағына айырмасыз қолданылады.",
      ],
    },
    examples: [
      { en: "I enjoy reading novels.", ru: "Мне нравится читать романы.", kk: "Мен роман оқығанды жақсы көремін." },
      { en: "Smoking is bad for your health.", ru: "Курение вредно для здоровья.", kk: "Темекі шегу денсаулыққа зиянды." },
      { en: "She is good at drawing.", ru: "Она хорошо рисует.", kk: "Ол сурет салуды жақсы біледі." },
      { en: "I'm looking forward to seeing you.", ru: "С нетерпением жду встречи с тобой.", kk: "Сенімен кездесуді асыға күтемін." },
      { en: "Would you mind opening the window?", ru: "Вы не против открыть окно?", kk: "Терезені ашып жіберуге қарсы емессіз бе?" },
      { en: "He left without saying goodbye.", ru: "Он ушёл, не попрощавшись.", kk: "Ол қоштаспастан кетіп қалды." },
    ],
    exceptions: {
      ru: ["stop doing — перестать делать; stop to do — остановиться, чтобы сделать.", "remember doing — помнить, что сделал; remember to do — не забыть сделать.", "try doing — попробовать (как способ); try to do — постараться."],
      kk: ["Stop doing — істеуді тоқтату; stop to do — бір нәрсе істеу үшін тоқтау.", "Remember doing — істегенін есте сақтау; remember to do — істеуді ұмытпау.", "Try doing — байқап көру (тәсіл ретінде); try to do — тырысу."],
    },
    mistakes: [
      { wrong: "I enjoy to dance.", right: "I enjoy dancing.", ru: "После enjoy — V-ing.", kk: "Enjoy-дан кейін V-ing." },
      { wrong: "I'm looking forward to see you.", right: "I'm looking forward to seeing you.", ru: "to здесь предлог — нужен V-ing.", kk: "Мұндағы to — предлог, V-ing керек." },
      { wrong: "She is interested in learn Spanish.", right: "She is interested in learning Spanish.", ru: "После предлога — V-ing.", kk: "Предлогтан кейін V-ing." },
    ],
    tasks: [
      c("ch", "I finished ___ my essay at midnight.", ["write", "to write", "writing", "wrote"], "writing", "finish + V-ing.", "finish + V-ing."),
      c("ch", "She's afraid of ___ alone.", ["fly", "to fly", "flying", "flew"], "flying", "После предлога — V-ing.", "Предлогтан кейін V-ing."),
      n("fi", "___ (swim) is my favourite sport.", "Swimming", "Подлежащее — герундий.", "Бастауыш — герундий."),
      c("er", "He avoided to answer the question.", ["He", "avoided", "to answer", "the question"], "to answer", "avoid + V-ing: answering.", "avoid + V-ing: answering."),
      n("co", "Thank you for help me.", "Thank you for helping me.", "После for — V-ing.", "For-дан кейін V-ing."),
      o({ ru: "Я не против подождать.", kk: "Мен күтуге қарсы емеспін." }, "I don't mind waiting.", "mind + V-ing.", "mind + V-ing."),
    ],
    test: [
      c("ch", "Would you mind ___ the door?", ["close", "to close", "closing", "closed"], "closing", "mind + V-ing.", "mind + V-ing."),
      c("ch", "I'm used to ___ up early.", ["get", "getting", "got", "to get"], "getting", "be used to + V-ing.", "be used to + V-ing."),
      c("ch", "He gave up ___ last year.", ["smoke", "smoking", "to smoke", "smoked"], "smoking", "give up + V-ing.", "give up + V-ing."),
      n("fi", "She left without ___ (say) a word.", "saying", "without + V-ing.", "without + V-ing."),
      c("ch", "I remember ___ him at the party. (это было)", ["meeting", "to meet", "meet", "met"], "meeting", "remember + V-ing — помнить прошлое.", "remember + V-ing — өткенді есте сақтау."),
      c("er", "I look forward to hear from you.", ["I", "look forward", "to hear", "from you"], "to hear", "look forward to + V-ing: hearing.", "look forward to + V-ing: hearing."),
      n("co", "She is good at sing.", "She is good at singing.", "После at — V-ing.", "At-тан кейін V-ing."),
      o({ ru: "Эту книгу стоит прочитать.", kk: "Бұл кітапты оқуға тұрарлық." }, "This book is worth reading.", "worth + V-ing.", "worth + V-ing."),
    ],
  });

  /* ---------- INFINITIVE ---------- */
  G.push({
    id: "infinitive", level: "B1", group: "verbs",
    title: { ru: "Инфинитив (to + глагол)", kk: "Инфинитив (to + етістік)", en: "Infinitive" },
    simple: {
      ru: "Инфинитив — начальная форма глагола, обычно с to: to study, to travel. Он стоит после некоторых глаголов (want, decide, hope), выражает цель («чтобы») и используется после прилагательных: It's easy to learn.",
      kk: "Инфинитив — етістіктің бастапқы формасы, әдетте to-мен: to study, to travel. Ол кейбір етістіктерден (want, decide, hope) кейін келеді, мақсатты білдіреді («…у үшін») және сын есімдерден кейін қолданылады: It's easy to learn.",
    },
    formula: ["Verb + to + V: want to go", "Adjective + to + V: happy to help", "Modal / make / let + V (без to)"],
    rules: {
      ru: [
        "После глаголов: want, need, decide, hope, plan, agree, promise, refuse, learn, manage, would like.",
        "Цель («чтобы»): I came here to study. She saves money to buy a car.",
        "После прилагательных: It's difficult to choose. I'm glad to see you.",
        "Verb + object + to + V: I want you to come. She asked me to help.",
        "Без to — после модальных глаголов, make, let, had better, would rather: She made me laugh. Let me go.",
        "Отрицание: not to + V: I decided not to go.",
        "После вопросительных слов: I don't know what to say. Tell me how to do it.",
      ],
      kk: [
        "Мына етістіктерден кейін: want, need, decide, hope, plan, agree, promise, refuse, learn, manage, would like.",
        "Мақсат («…у үшін»): I came here to study. She saves money to buy a car.",
        "Сын есімдерден кейін: It's difficult to choose. I'm glad to see you.",
        "Етістік + толықтауыш + to + V: I want you to come. She asked me to help.",
        "To-сыз — модаль етістіктерден, make, let, had better, would rather-ден кейін: She made me laugh. Let me go.",
        "Болымсыз түрі: not to + V: I decided not to go.",
        "Сұрау сөздерден кейін: I don't know what to say. Tell me how to do it.",
      ],
    },
    examples: [
      { en: "I want to become an interpreter.", ru: "Я хочу стать переводчиком.", kk: "Мен аудармашы болғым келеді." },
      { en: "She went to the shop to buy some milk.", ru: "Она пошла в магазин, чтобы купить молока.", kk: "Ол сүт сатып алу үшін дүкенге барды." },
      { en: "It's nice to meet you.", ru: "Приятно познакомиться.", kk: "Танысқаныма қуаныштымын." },
      { en: "My parents want me to study abroad.", ru: "Родители хотят, чтобы я училась за границей.", kk: "Ата-анам менің шетелде оқығанымды қалайды." },
      { en: "Let me help you.", ru: "Давай я помогу тебе.", kk: "Саған көмектесейін." },
      { en: "I don't know what to wear.", ru: "Я не знаю, что надеть.", kk: "Не киерімді білмеймін." },
    ],
    exceptions: {
      ru: ["make и let — без to в активе, но в пассиве make — с to: I was made to wait.", "help + V с to или без: Help me (to) carry this.", "would like + to + V, но like + V-ing или to + V."],
      kk: ["Make пен let белсенді етісте to-сыз, бірақ ырықсыз етісте make to-мен: I was made to wait.", "Help + V to-мен де, to-сыз да: Help me (to) carry this.", "Would like + to + V, бірақ like + V-ing немесе to + V."],
    },
    mistakes: [
      { wrong: "I want that you come.", right: "I want you to come.", ru: "want + кого + to + V.", kk: "want + кімді + to + V." },
      { wrong: "She made me to cry.", right: "She made me cry.", ru: "После make — без to.", kk: "Make-тен кейін to жоқ." },
      { wrong: "I came here for study.", right: "I came here to study.", ru: "Цель — to + V.", kk: "Мақсат — to + V." },
    ],
    tasks: [
      c("ch", "We decided ___ a taxi.", ["take", "taking", "to take", "took"], "to take", "decide + to + V.", "decide + to + V."),
      c("ch", "My mom let me ___ to the party.", ["go", "to go", "going", "went"], "go", "let + V без to.", "let + to-сыз V."),
      n("fi", "I'm happy ___ (help) you.", "to help", "Прилагательное + to + V.", "Сын есім + to + V."),
      c("er", "He wants that I call him.", ["He", "wants", "that I call", "him"], "that I call", "want + me + to call.", "want + me + to call."),
      n("co", "She went to London for learn English.", "She went to London to learn English.", "Цель — to + V.", "Мақсат — to + V."),
      o({ ru: "Я не знаю, что сказать.", kk: "Не айтарымды білмеймін." }, "I don't know what to say.", "what + to + V.", "what + to + V."),
    ],
    test: [
      c("ch", "I would like ___ a coffee, please.", ["have", "having", "to have", "had"], "to have", "would like + to + V.", "would like + to + V."),
      c("ch", "The teacher made us ___ the text again.", ["read", "to read", "reading", "reads"], "read", "make + V без to.", "make + to-сыз V."),
      c("ch", "She promised ___ late again.", ["not be", "not to be", "to not being", "don't be"], "not to be", "not to + V.", "not to + V."),
      n("fi", "I saved money ___ (buy) a laptop.", "to buy", "Цель — to + V.", "Мақсат — to + V."),
      c("ch", "It's important ___ enough sleep.", ["get", "getting", "to get", "got"], "to get", "It's + adj + to + V.", "It's + adj + to + V."),
      c("er", "You had better to leave now.", ["You", "had better", "to leave", "now"], "to leave", "had better + V без to.", "had better + to-сыз V."),
      n("co", "They asked me help them.", "They asked me to help them.", "ask + кого + to + V.", "ask + кімді + to + V."),
      o({ ru: "Родители хотят, чтобы я стала врачом.", kk: "Ата-анам менің дәрігер болғанымды қалайды." }, "My parents want me to become a doctor.", "want + me + to + V.", "want + me + to + V."),
    ],
  });

  /* ---------- COMPARATIVES ---------- */
  G.push({
    id: "comparatives", level: "A1", group: "nouns",
    title: { ru: "Степени сравнения прилагательных", kk: "Сын есімнің шырайлары", en: "Comparatives and superlatives" },
    simple: {
      ru: "Чтобы сравнить два предмета, используем сравнительную степень: taller, more beautiful + than. Чтобы сказать «самый», — превосходную: the tallest, the most beautiful. Короткие слова получают -er/-est, длинные — more/most.",
      kk: "Екі нәрсені салыстыру үшін салыстырмалы шырай қолданылады: taller, more beautiful + than. «Ең» деп айту үшін күшейтпелі шырай қолданылады: the tallest, the most beautiful. Қысқа сөздерге -er/-est жалғанады, ұзын сөздердің алдына more/most қойылады.",
    },
    formula: ["short: adj + -er + than / the + adj + -est", "long: more + adj + than / the most + adj", "as + adj + as (такой же, как)"],
    rules: {
      ru: [
        "Односложные: tall → taller → the tallest; nice → nicer → the nicest.",
        "Краткая гласная + согласная — удвоение: big → bigger → the biggest, hot → hotter.",
        "На -y: happy → happier → the happiest, easy → easier.",
        "Длинные (2+ слога): beautiful → more beautiful → the most beautiful.",
        "Сравнение — than: She is older than me. Превосходная — всегда the: the best student.",
        "Равенство — as ... as: I'm as tall as my sister. Не так, как — not as ... as.",
        "Усиление: much/far/a lot + сравнительная: much cheaper, far more interesting.",
      ],
      kk: [
        "Бір буынды сөздер: tall → taller → the tallest; nice → nicer → the nicest.",
        "Қысқа дауысты + дауыссыз — екі еселену: big → bigger → the biggest, hot → hotter.",
        "-y-ке аяқталатындар: happy → happier → the happiest, easy → easier.",
        "Ұзын сөздер (2+ буын): beautiful → more beautiful → the most beautiful.",
        "Салыстыру — than: She is older than me. Күшейтпелі шырай — әрқашан the-мен: the best student.",
        "Теңдік — as ... as: I'm as tall as my sister. Тең емес — not as ... as.",
        "Күшейту: much/far/a lot + салыстырмалы шырай: much cheaper, far more interesting.",
      ],
    },
    examples: [
      { en: "Almaty is bigger than Taraz.", ru: "Алматы больше Тараза.", kk: "Алматы Тараздан үлкен." },
      { en: "This is the most beautiful dress in the shop.", ru: "Это самое красивое платье в магазине.", kk: "Бұл — дүкендегі ең әдемі көйлек." },
      { en: "My sister is younger than me.", ru: "Моя сестра младше меня.", kk: "Сіңлім менен кіші." },
      { en: "English is easier than Chinese.", ru: "Английский легче китайского.", kk: "Ағылшын тілі қытай тілінен жеңіл." },
      { en: "She is as smart as her brother.", ru: "Она такая же умная, как её брат.", kk: "Ол ағасы сияқты ақылды." },
      { en: "Today is much colder than yesterday.", ru: "Сегодня намного холоднее, чем вчера.", kk: "Бүгін кешегіден әлдеқайда суық." },
      { en: "It was the best day of my life.", ru: "Это был лучший день в моей жизни.", kk: "Бұл менің өмірімдегі ең жақсы күн болды." },
    ],
    exceptions: {
      ru: ["good → better → the best", "bad → worse → the worst", "far → farther/further → the farthest/furthest; many/much → more → the most; little → less → the least"],
      kk: ["good → better → the best", "bad → worse → the worst", "far → farther/further → the farthest/furthest; many/much → more → the most; little → less → the least"],
    },
    mistakes: [
      { wrong: "She is more tall than me.", right: "She is taller than me.", ru: "Короткое прилагательное — -er.", kk: "Қысқа сын есім — -er." },
      { wrong: "This is the most good café.", right: "This is the best café.", ru: "good → the best.", kk: "good → the best." },
      { wrong: "He is older then me.", right: "He is older than me.", ru: "Сравнение — than, а не then.", kk: "Салыстыру — then емес, than." },
      { wrong: "It's the more expensive phone in the shop.", right: "It's the most expensive phone in the shop.", ru: "«Самый» — the most.", kk: "«Ең» — the most." },
    ],
    tasks: [
      c("ch", "My room is ___ than yours.", ["big", "bigger", "biggest", "more big"], "bigger", "big → bigger (удвоение g).", "big → bigger (g екі еселенеді)."),
      c("ch", "This is ___ film I've ever seen.", ["the worse", "the worst", "worse", "the baddest"], "the worst", "bad → the worst.", "bad → the worst."),
      n("fi", "Maths is ___ (difficult) than art.", "more difficult", "Длинное слово — more.", "Ұзын сөз — more."),
      c("er", "She is the most happy girl in our group.", ["She is", "the most happy", "girl", "in our group"], "the most happy", "happy → the happiest.", "happy → the happiest."),
      n("co", "I'm not as tall than my mom.", "I'm not as tall as my mom.", "as ... as.", "as ... as."),
      o({ ru: "Сегодня теплее, чем вчера.", kk: "Бүгін кешегіден жылы." }, "Today is warmer than yesterday.", "adj-er + than.", "adj-er + than."),
    ],
    test: [
      c("ch", "Astana is ___ than Almaty in winter.", ["cold", "colder", "coldest", "more cold"], "colder", "cold → colder.", "cold → colder."),
      c("ch", "She is ___ student in the class.", ["better", "the best", "the most good", "best"], "the best", "good → the best.", "good → the best."),
      c("ch", "This bag is ___ than that one.", ["expensiver", "more expensive", "most expensive", "the more expensive"], "more expensive", "Длинное прилагательное — more.", "Ұзын сын есім — more."),
      n("fi", "Today is the ___ (hot) day of the year.", "hottest", "hot → hottest.", "hot → hottest."),
      c("ch", "My English is ___ better now.", ["much", "very", "more", "most"], "much", "Усиление сравнительной — much.", "Салыстырмалы шырайды күшейту — much."),
      c("er", "This exercise is more easy than that one.", ["This exercise", "is", "more easy", "than that one"], "more easy", "easy → easier.", "easy → easier."),
      n("co", "He is more good at maths than me.", "He is better at maths than me.", "good → better.", "good → better."),
      o({ ru: "Это самый длинный день в году.", kk: "Бұл — жылдың ең ұзақ күні." }, "This is the longest day of the year.", "the + adj-est.", "the + adj-est."),
    ],
  });

  /* ---------- WORD ORDER ---------- */
  G.push({
    id: "word-order", level: "A1", group: "syntax",
    title: { ru: "Порядок слов в предложении", kk: "Сөйлемдегі сөз тәртібі", en: "Word order" },
    simple: {
      ru: "В английском порядок слов строгий: подлежащее → сказуемое → дополнение → место → время. В русском можно переставлять слова, а в казахском глагол стоит в конце, но в английском глагол идёт сразу после подлежащего. В вопросе вспомогательный глагол выходит вперёд.",
      kk: "Ағылшын тілінде сөз тәртібі қатаң: бастауыш → баяндауыш → толықтауыш → мекен → уақыт. Қазақ тілінде етістік сөйлемнің соңында тұрады, ал ағылшын тілінде ол бастауыштан кейін бірден келеді. Сұраулы сөйлемде көмекші етістік алға шығады.",
    },
    formula: ["S + V + O + Place + Time", "(Wh-) + Aux + S + V + O?", "S + Aux + not + V + O"],
    rules: {
      ru: [
        "Основной порядок: Subject + Verb + Object: I love music.",
        "Место перед временем: I study at the library every day.",
        "Вопрос: (вопросительное слово) + вспомогательный глагол + подлежащее + глагол: Where do you live?",
        "Наречия частоты — перед смысловым глаголом, но после to be: She often reads. She is often late.",
        "Прилагательное стоит перед существительным: a beautiful city.",
        "Предложение всегда имеет подлежащее, даже формальное: It is cold. There is a café here.",
        "Вопросы к подлежащему — без do: Who lives here? What happened?",
      ],
      kk: [
        "Негізгі тәртіп: бастауыш + етістік + толықтауыш: I love music.",
        "Мекен уақыттан бұрын тұрады: I study at the library every day.",
        "Сұрақ: (сұрау сөз) + көмекші етістік + бастауыш + етістік: Where do you live?",
        "Жиілік үстеулері негізгі етістіктің алдында, бірақ to be-дан кейін тұрады: She often reads. She is often late.",
        "Сын есім зат есімнің алдында тұрады: a beautiful city.",
        "Сөйлемде әрқашан бастауыш болады, тіпті формалды болса да: It is cold. There is a café here.",
        "Бастауышқа қойылатын сұрақтар do-сыз жасалады: Who lives here? What happened?",
      ],
    },
    examples: [
      { en: "I drink tea with milk every morning.", ru: "Каждое утро я пью чай с молоком.", kk: "Мен күнде таңертең сүт қосылған шай ішемін." },
      { en: "Where does your sister work?", ru: "Где работает твоя сестра?", kk: "Әпкең қайда жұмыс істейді?" },
      { en: "She is always on time.", ru: "Она всегда приходит вовремя.", kk: "Ол әрқашан уақытында келеді." },
      { en: "We usually meet at the café after classes.", ru: "Обычно мы встречаемся в кафе после пар.", kk: "Біз әдетте сабақтан кейін кафеде кездесеміз." },
      { en: "There is a new shop near my house.", ru: "Рядом с моим домом есть новый магазин.", kk: "Үйімнің жанында жаңа дүкен бар." },
      { en: "Who called you yesterday?", ru: "Кто звонил тебе вчера?", kk: "Кеше саған кім қоңырау шалды?" },
    ],
    exceptions: {
      ru: ["Время можно вынести в начало для акцента: Yesterday I met Aliya.", "В косвенных вопросах — прямой порядок: Do you know where she lives?", "Порядок прилагательных: мнение → размер → возраст → цвет → материал: a lovely small old pink silk scarf."],
      kk: ["Екпін түсіру үшін уақытты сөйлемнің басына қоюға болады: Yesterday I met Aliya.", "Жанама сұрақтарда тура тәртіп: Do you know where she lives?", "Сын есімдердің тәртібі: пікір → өлшем → жас → түс → материал: a lovely small old pink silk scarf."],
    },
    mistakes: [
      { wrong: "Every day I to university go.", right: "I go to university every day.", ru: "Глагол — сразу после подлежащего.", kk: "Етістік бастауыштан кейін бірден тұрады." },
      { wrong: "Where you live?", right: "Where do you live?", ru: "Нужен вспомогательный глагол do.", kk: "Do көмекші етістігі керек." },
      { wrong: "She goes often to the gym.", right: "She often goes to the gym.", ru: "often — перед смысловым глаголом.", kk: "Often негізгі етістіктің алдында." },
      { wrong: "Is cold today.", right: "It is cold today.", ru: "Нужно формальное подлежащее it.", kk: "Формалды бастауыш it керек." },
    ],
    tasks: [
      o({ ru: "Я учу английский каждый день.", kk: "Мен күн сайын ағылшын тілін оқимын." }, "I learn English every day.", "S + V + O + время.", "S + V + O + уақыт."),
      o({ ru: "Где ты живёшь?", kk: "Сен қайда тұрасың?" }, "Where do you live?", "Wh- + do + S + V.", "Wh- + do + S + V."),
      c("ch", "Choose the correct sentence.", ["She is never late.", "She never is late.", "Never she is late.", "She is late never."], "She is never late.", "Наречие — после to be.", "Үстеу to be-дан кейін тұрады."),
      c("er", "We every Sunday visit our grandparents.", ["We", "every Sunday", "visit", "our grandparents"], "every Sunday", "Время — в конце: We visit our grandparents every Sunday.", "Уақыт соңында: We visit our grandparents every Sunday."),
      n("co", "What you are doing?", "What are you doing?", "Вспомогательный глагол перед подлежащим.", "Көмекші етістік бастауыштың алдында."),
      c("ch", "Choose the correct sentence.", ["I met yesterday my friend.", "I met my friend yesterday.", "I yesterday met my friend.", "Met I my friend yesterday."], "I met my friend yesterday.", "S + V + O + время.", "S + V + O + уақыт."),
    ],
    test: [
      o({ ru: "Она обычно пьёт кофе утром.", kk: "Ол әдетте таңертең кофе ішеді." }, "She usually drinks coffee in the morning.", "usually — перед глаголом.", "Usually етістіктің алдында."),
      c("ch", "Choose the correct question.", ["Why you are sad?", "Why are you sad?", "Why sad are you?", "You are sad why?"], "Why are you sad?", "Wh- + are + S.", "Wh- + are + S."),
      c("ch", "Choose the correct sentence.", ["There is a park near here.", "Is a park near here.", "A park is there near here.", "Near here is park."], "There is a park near here.", "Конструкция there is.", "There is құрылымы."),
      c("er", "Who did call you?", ["Who", "did", "call", "you"], "did", "Вопрос к подлежащему — без did: Who called you?", "Бастауышқа сұрақ did-сіз: Who called you?"),
      n("co", "I play always tennis on Sundays.", "I always play tennis on Sundays.", "always — перед глаголом.", "Always етістіктің алдында."),
      c("ch", "Choose the correct order.", ["a pink beautiful dress", "a beautiful pink dress", "a dress beautiful pink", "pink a beautiful dress"], "a beautiful pink dress", "Мнение → цвет.", "Пікір → түс."),
      c("ch", "Do you know where ___ ?", ["does she live", "she lives", "lives she", "she does live"], "she lives", "Косвенный вопрос — прямой порядок.", "Жанама сұрақ — тура тәртіп."),
      o({ ru: "Мы встречаемся в библиотеке в пять.", kk: "Біз сағат бесте кітапханада кездесеміз." }, "We meet at the library at five.", "Место перед временем.", "Мекен уақыттан бұрын."),
    ],
  });

  /* ---------- SEQUENCE OF TENSES ---------- */
  G.push({
    id: "sequence-of-tenses", level: "B2", group: "syntax",
    title: { ru: "Согласование времён", kk: "Шақтардың қиысуы", en: "Sequence of tenses" },
    simple: {
      ru: "Если главное предложение стоит в прошедшем времени (I knew, she said, we thought), то время в придаточном «сдвигается» в прошлое. По-русски мы говорим «Я знала, что он живёт в Астане», а по-английски — I knew he lived in Astana.",
      kk: "Егер басыңқы сөйлем өткен шақта тұрса (I knew, she said, we thought), бағыныңқы сөйлемдегі шақ өткенге қарай «ығысады». Қазақша «Оның Астанада тұратынын білдім» дейміз, ал ағылшынша — I knew he lived in Astana.",
    },
    formula: ["Main (Past) + that + Past (одновременно)", "Main (Past) + that + Past Perfect (раньше)", "Main (Past) + that + would + V (позже)"],
    rules: {
      ru: [
        "Одновременное действие: Present → Past: I thought she was at home.",
        "Предшествующее действие: Past / Present Perfect → Past Perfect: He said he had seen the film.",
        "Будущее действие: will → would: I knew you would help me.",
        "Present Continuous → Past Continuous: She said she was waiting.",
        "can → could, may → might, must → had to (или must).",
        "Если главный глагол в настоящем или будущем, согласования нет: She says she is tired. I'll tell him you are here.",
      ],
      kk: [
        "Бір мезгілдегі іс-әрекет: Present → Past: I thought she was at home.",
        "Бұрынырақ болған іс-әрекет: Past / Present Perfect → Past Perfect: He said he had seen the film.",
        "Кейін болатын іс-әрекет: will → would: I knew you would help me.",
        "Present Continuous → Past Continuous: She said she was waiting.",
        "can → could, may → might, must → had to (немесе must).",
        "Басыңқы етістік осы немесе келер шақта болса, қиысу болмайды: She says she is tired. I'll tell him you are here.",
      ],
    },
    examples: [
      { en: "I knew that she lived in Astana.", ru: "Я знала, что она живёт в Астане.", kk: "Мен оның Астанада тұратынын білдім." },
      { en: "He said he was working on a project.", ru: "Он сказал, что работает над проектом.", kk: "Ол жобамен жұмыс істеп жатқанын айтты." },
      { en: "We thought the exam would be easy.", ru: "Мы думали, что экзамен будет лёгким.", kk: "Біз емтихан оңай болады деп ойладық." },
      { en: "She told me she had already eaten.", ru: "Она сказала мне, что уже поела.", kk: "Ол маған тамақ ішіп қойғанын айтты." },
      { en: "I didn't know you could sing.", ru: "Я не знала, что ты умеешь петь.", kk: "Сенің ән айта алатыныңды білмеппін." },
      { en: "They hoped they would win.", ru: "Они надеялись, что победят.", kk: "Олар жеңеміз деп үміттенді." },
    ],
    exceptions: {
      ru: ["Общеизвестные истины не сдвигаются: The teacher said that water boils at 100°C.", "Если ситуация всё ещё верна, сдвиг можно не делать в разговорной речи: She said she lives in Almaty (и сейчас живёт).", "Past Perfect, would, could, might, should не меняются."],
      kk: ["Жалпыға белгілі ақиқаттар ығыспайды: The teacher said that water boils at 100°C.", "Жағдай әлі де шын болса, ауызекі сөйлеуде ығыстырмауға болады: She said she lives in Almaty (қазір де сонда тұрады).", "Past Perfect, would, could, might, should өзгермейді."],
    },
    mistakes: [
      { wrong: "I thought you will come.", right: "I thought you would come.", ru: "После thought — would.", kk: "Thought-тан кейін would." },
      { wrong: "She said she is busy.", right: "She said she was busy.", ru: "После said — Past.", kk: "Said-тан кейін Past." },
      { wrong: "I didn't know he has moved.", right: "I didn't know he had moved.", ru: "Предшествующее действие — Past Perfect.", kk: "Бұрынырақ іс-әрекет — Past Perfect." },
    ],
    tasks: [
      c("ch", "I was sure she ___ the truth.", ["tells", "told", "will tell", "has told"], "told", "Одновременно — Past.", "Бір мезгілде — Past."),
      c("ch", "He promised he ___ me.", ["will call", "would call", "calls", "has called"], "would call", "Будущее в прошлом — would.", "Өткендегі болашақ — would."),
      n("fi", "I didn't know that you ___ (can) drive.", "could", "can → could.", "can → could."),
      c("er", "We thought the shop is closed.", ["We", "thought", "the shop", "is closed"], "is closed", "После thought — was closed.", "Thought-тан кейін was closed."),
      n("co", "She said she has finished the work.", "She said she had finished the work.", "Предшествующее — Past Perfect.", "Бұрынырақ — Past Perfect."),
      o({ ru: "Я думала, что ты спишь.", kk: "Мен сені ұйықтап жатыр деп ойладым." }, "I thought you were sleeping.", "Present Continuous → Past Continuous.", "Present Continuous → Past Continuous."),
    ],
    test: [
      c("ch", "They said they ___ tired.", ["are", "were", "will be", "have been"], "were", "После said — were.", "Said-тан кейін were."),
      c("ch", "I knew he ___ to Paris before.", ["has been", "had been", "is", "will be"], "had been", "Предшествующее — Past Perfect.", "Бұрынырақ — Past Perfect."),
      c("ch", "She says she ___ hungry.", ["was", "is", "had been", "would be"], "is", "says — настоящее, сдвига нет.", "Says — осы шақ, ығысу жоқ."),
      n("fi", "We hoped the weather ___ (be) good.", "would be", "Будущее в прошлом — would.", "Өткендегі болашақ — would."),
      c("ch", "The teacher said that the Earth ___ round the Sun.", ["goes", "went", "had gone", "would go"], "goes", "Общеизвестная истина — без сдвига.", "Жалпыға белгілі ақиқат — ығыспайды."),
      c("er", "I didn't know that she will leave.", ["I", "didn't know", "that she", "will leave"], "will leave", "Нужно would leave.", "Would leave болуы керек."),
      n("co", "He told me he is living in Almaty.", "He told me he was living in Almaty.", "Past Continuous.", "Past Continuous."),
      o({ ru: "Я знала, что ты мне поможешь.", kk: "Сенің маған көмектесетініңді білдім." }, "I knew you would help me.", "knew + would.", "knew + would."),
    ],
  });

  /* ---------- IRREGULAR VERBS ---------- */
  G.push({
    id: "irregular-verbs", level: "A1", group: "verbs",
    title: { ru: "Неправильные глаголы", kk: "Бұрыс етістіктер", en: "Irregular verbs" },
    simple: {
      ru: "У неправильных глаголов вторая (Past Simple) и третья (Past Participle) формы образуются не через -ed, а по-особому: go – went – gone. Их немного, но это самые частые глаголы, поэтому их нужно выучить. Учите тремя формами сразу.",
      kk: "Бұрыс етістіктердің екінші (Past Simple) және үшінші (Past Participle) формалары -ed арқылы емес, ерекше жасалады: go – went – gone. Олар көп емес, бірақ ең жиі қолданылатын етістіктер, сондықтан оларды жаттау керек. Үш формасын бірге жаттаңыз.",
    },
    formula: ["V1 – V2 – V3: go – went – gone", "V2 → Past Simple: I went", "V3 → Perfect / Passive: I have gone, it was written"],
    rules: {
      ru: [
        "V2 используется в Past Simple: She wrote a letter.",
        "V3 используется в Perfect-временах и пассиве: She has written. It was written.",
        "Группа A–A–A (все формы одинаковы): cut – cut – cut, put – put – put, let – let – let.",
        "Группа A–B–B: buy – bought – bought, make – made – made, find – found – found.",
        "Группа A–B–C: speak – spoke – spoken, write – wrote – written, take – took – taken.",
        "Группа A–B–A: come – came – come, become – became – become, run – ran – run.",
        "В отрицании и вопросе Past Simple после did — V1: Did you see? I didn't go.",
      ],
      kk: [
        "V2 Past Simple-де қолданылады: She wrote a letter.",
        "V3 Perfect шақтарында және ырықсыз етісте қолданылады: She has written. It was written.",
        "A–A–A тобы (үш формасы бірдей): cut – cut – cut, put – put – put, let – let – let.",
        "A–B–B тобы: buy – bought – bought, make – made – made, find – found – found.",
        "A–B–C тобы: speak – spoke – spoken, write – wrote – written, take – took – taken.",
        "A–B–A тобы: come – came – come, become – became – become, run – ran – run.",
        "Past Simple-дің болымсыз және сұраулы түрінде did-тен кейін V1: Did you see? I didn't go.",
      ],
    },
    examples: [
      { en: "I went to the cinema yesterday.", ru: "Вчера я ходила в кино.", kk: "Кеше кинотеатрға бардым." },
      { en: "She has written three articles.", ru: "Она написала три статьи.", kk: "Ол үш мақала жазды." },
      { en: "We bought a present for Mom.", ru: "Мы купили подарок маме.", kk: "Біз анамызға сыйлық сатып алдық." },
      { en: "Have you ever eaten horse meat?", ru: "Ты когда-нибудь ела конину?", kk: "Сен жылқы етін жеп көрдің бе?" },
      { en: "The book was translated into Kazakh.", ru: "Книгу перевели на казахский.", kk: "Кітап қазақ тіліне аударылды." },
      { en: "He forgot my birthday.", ru: "Он забыл про мой день рождения.", kk: "Ол менің туған күнімді ұмытып кетті." },
      { en: "I have never seen snow in May.", ru: "Я никогда не видела снег в мае.", kk: "Мен мамыр айында қар көрген емеспін." },
    ],
    exceptions: {
      ru: ["read – read – read: пишется одинаково, но V2 и V3 читаются [red].", "be – was/were – been — единственный глагол с двумя формами V2.", "Некоторые глаголы имеют два варианта: learn – learnt/learned, dream – dreamt/dreamed."],
      kk: ["read – read – read: жазылуы бірдей, бірақ V2 мен V3 [red] деп оқылады.", "be – was/were – been — екі V2 формасы бар жалғыз етістік.", "Кейбір етістіктердің екі нұсқасы бар: learn – learnt/learned, dream – dreamt/dreamed."],
    },
    mistakes: [
      { wrong: "I buyed a dress.", right: "I bought a dress.", ru: "buy – bought – bought.", kk: "buy – bought – bought." },
      { wrong: "She has went home.", right: "She has gone home.", ru: "В Perfect — V3: gone.", kk: "Perfect-те V3: gone." },
      { wrong: "Did you saw it?", right: "Did you see it?", ru: "После did — V1.", kk: "Did-тен кейін V1." },
      { wrong: "I have spoke with her.", right: "I have spoken with her.", ru: "speak – spoke – spoken.", kk: "speak – spoke – spoken." },
    ],
    tasks: [
      n("fi", "go – went – ___", "gone", "go – went – gone.", "go – went – gone."),
      n("fi", "write – ___ – written", "wrote", "write – wrote – written.", "write – wrote – written."),
      c("ch", "Yesterday I ___ a great film.", ["see", "saw", "seen", "seed"], "saw", "Past Simple — V2.", "Past Simple — V2."),
      c("ch", "She has ___ her phone.", ["lose", "losed", "lost", "losing"], "lost", "lose – lost – lost.", "lose – lost – lost."),
      c("er", "We have took a lot of photos.", ["We", "have took", "a lot of", "photos"], "have took", "take – took – taken: have taken.", "take – took – taken: have taken."),
      n("co", "He teached me to swim.", "He taught me to swim.", "teach – taught – taught.", "teach – taught – taught."),
    ],
    test: [
      n("fi", "buy – ___ – bought", "bought", "buy – bought – bought.", "buy – bought – bought."),
      n("fi", "speak – spoke – ___", "spoken", "speak – spoke – spoken.", "speak – spoke – spoken."),
      c("ch", "I ___ my keys at home this morning.", ["leave", "left", "leaved", "leaving"], "left", "leave – left – left.", "leave – left – left."),
      c("ch", "Have you ever ___ to Turkey?", ["go", "went", "been", "be"], "been", "Опыт — have been.", "Тәжірибе — have been."),
      c("ch", "The window was ___ by the wind.", ["broke", "broken", "break", "breaked"], "broken", "Пассив — V3.", "Ырықсыз етіс — V3."),
      c("er", "She drived to work yesterday.", ["She", "drived", "to work", "yesterday"], "drived", "drive – drove – driven.", "drive – drove – driven."),
      n("co", "I have forgot his name.", "I have forgotten his name.", "forget – forgot – forgotten.", "forget – forgot – forgotten."),
      c("ch", "Which verb has the same three forms?", ["go", "cut", "sing", "take"], "cut", "cut – cut – cut.", "cut – cut – cut."),
      c("ch", "We ___ a lot of new words last week.", ["learn", "learnt", "learning", "learns"], "learnt", "learn – learnt/learned.", "learn – learnt/learned."),
    ],
  });

  /* ---------- PHRASAL VERBS ---------- */
  G.push({
    id: "phrasal-verbs", level: "B1", group: "verbs",
    title: { ru: "Фразовые глаголы", kk: "Фразалық етістіктер", en: "Phrasal verbs" },
    simple: {
      ru: "Фразовый глагол — это глагол + частица (up, off, out, on…), который часто имеет совсем новое значение: give up — бросить, сдаться; look after — заботиться. Их очень много в живой речи, поэтому учите их в примерах.",
      kk: "Фразалық етістік — етістік пен шылаудың (up, off, out, on…) тіркесі, ол көбіне мүлде жаңа мағына береді: give up — тастау, берілу; look after — қамқорлық жасау. Олар ауызекі сөйлеуде өте көп кездеседі, сондықтан оларды мысалдармен жаттаңыз.",
    },
    formula: ["verb + particle: get up, give up", "separable: turn the TV off / turn it off", "inseparable: look after her (не look her after)"],
    rules: {
      ru: [
        "Значение часто нельзя угадать по частям: look up (найти в словаре), put off (отложить).",
        "Разделяемые: дополнение-существительное может стоять до или после частицы: turn off the light / turn the light off.",
        "Если дополнение — местоимение, оно всегда в середине: turn it off (не turn off it).",
        "Неразделяемые: look after, look for, get on with, run out of — дополнение только после: I'm looking for my keys.",
        "Частые частицы: up (полностью, вверх), down (вниз, уменьшение), out (наружу, до конца), off (прочь, выключить), on (продолжение, включить).",
        "Фразовые глаголы спрягаются как обычные: She gave up. He has grown up.",
      ],
      kk: [
        "Мағынасын бөліктері бойынша жиі болжау мүмкін емес: look up (сөздіктен іздеу), put off (кейінге қалдыру).",
        "Ажыратылатындар: зат есім толықтауыш шылаудың алдында да, артында да тұра алады: turn off the light / turn the light off.",
        "Толықтауыш есімдік болса, ол әрқашан ортада тұрады: turn it off (turn off it емес).",
        "Ажыратылмайтындар: look after, look for, get on with, run out of — толықтауыш тек соңында: I'm looking for my keys.",
        "Жиі шылаулар: up (толық, жоғары), down (төмен, азаю), out (сыртқа, соңына дейін), off (кету, сөндіру), on (жалғастыру, қосу).",
        "Фразалық етістіктер әдеттегі етістіктер сияқты түрленеді: She gave up. He has grown up.",
      ],
    },
    examples: [
      { en: "I get up at seven every day.", ru: "Я встаю в семь каждый день.", kk: "Мен күн сайын сағат жетіде тұрамын." },
      { en: "Don't give up — you can do it!", ru: "Не сдавайся — у тебя получится!", kk: "Берілме — сенің қолыңнан келеді!" },
      { en: "Can you look after my cat this weekend?", ru: "Ты можешь присмотреть за моей кошкой в выходные?", kk: "Осы демалыста мысығыма қарап тұра аласың ба?" },
      { en: "We ran out of milk.", ru: "У нас закончилось молоко.", kk: "Сүтіміз таусылып қалды." },
      { en: "Please turn off your phones.", ru: "Пожалуйста, выключите телефоны.", kk: "Телефондарыңызды өшіріңіздер." },
      { en: "They put off the meeting until Friday.", ru: "Они перенесли встречу на пятницу.", kk: "Олар жиналысты жұмаға қалдырды." },
      { en: "I get on well with my roommate.", ru: "Я хорошо лажу с соседкой по комнате.", kk: "Бөлмелес құрбыммен тату тұрамын." },
    ],
    exceptions: {
      ru: ["У одного глагола может быть несколько значений: take off — снять (одежду) / взлететь (самолёт).", "В формальной речи часто используют однословные синонимы: put off → postpone, find out → discover."],
      kk: ["Бір етістіктің бірнеше мағынасы болуы мүмкін: take off — шешу (киімді) / ұшып көтерілу (ұшақ).", "Ресми сөйлеуде жиі бір сөзді синонимдер қолданылады: put off → postpone, find out → discover."],
    },
    mistakes: [
      { wrong: "Turn off it, please.", right: "Turn it off, please.", ru: "Местоимение — между глаголом и частицей.", kk: "Есімдік етістік пен шылаудың арасында тұрады." },
      { wrong: "I'm looking my keys for.", right: "I'm looking for my keys.", ru: "look for — неразделяемый.", kk: "Look for — ажыратылмайды." },
      { wrong: "She gave up to smoke.", right: "She gave up smoking.", ru: "После give up — V-ing.", kk: "Give up-тан кейін V-ing." },
    ],
    tasks: [
      c("ch", "I'm looking ___ my glasses. Have you seen them?", ["at", "for", "after", "up"], "for", "look for — искать.", "Look for — іздеу."),
      c("ch", "If you don't know a word, look it ___ in the dictionary.", ["up", "for", "after", "out"], "up", "look up — найти в словаре.", "Look up — сөздіктен іздеу."),
      c("ch", "The plane took ___ at 6 am.", ["up", "off", "on", "out"], "off", "take off — взлететь.", "Take off — ұшып көтерілу."),
      c("er", "Can you turn down it? It's too loud.", ["Can you", "turn down it", "It's", "too loud"], "turn down it", "Местоимение в середине: turn it down.", "Есімдік ортада: turn it down."),
      n("co", "She looks her little brother after.", "She looks after her little brother.", "look after — неразделяемый.", "Look after — ажыратылмайды."),
      o({ ru: "Не сдавайся.", kk: "Берілме." }, "Don't give up.", "give up — сдаваться.", "Give up — берілу."),
    ],
    test: [
      c("ch", "We've run ___ of sugar.", ["out", "off", "up", "away"], "out", "run out of — закончиться.", "Run out of — таусылу."),
      c("ch", "Please ___ your coat. It's warm here.", ["take off", "put on", "take up", "get off"], "take off", "take off — снять одежду.", "Take off — киімді шешу."),
      c("ch", "I need to find ___ what time the train leaves.", ["up", "out", "off", "on"], "out", "find out — узнать.", "Find out — білу, анықтау."),
      c("ch", "Do you get ___ with your parents?", ["on", "off", "up", "in"], "on", "get on with — ладить.", "Get on with — тіл табысу."),
      c("ch", "Let's put ___ the party until next week.", ["on", "off", "up", "out"], "off", "put off — отложить.", "Put off — кейінге қалдыру."),
      c("er", "She grew in Taraz up.", ["She", "grew", "in Taraz", "up"], "up", "grow up — частица сразу после глагола: She grew up in Taraz.", "Grow up — шылау етістіктен кейін бірден тұрады: She grew up in Taraz."),
      n("co", "Turn on it, please.", ["Turn it on, please.", "Turn it on please."], "Местоимение между глаголом и частицей.", "Есімдік етістік пен шылау арасында."),
      o({ ru: "Я встаю в шесть.", kk: "Мен сағат алтыда тұрамын." }, "I get up at six.", "get up — вставать.", "Get up — ұйқыдан тұру."),
    ],
  });

  /* ---------- COMPLEX SENTENCES ---------- */
  G.push({
    id: "complex-sentences", level: "B2", group: "syntax",
    title: { ru: "Сложные предложения и союзы", kk: "Құрмалас сөйлемдер және жалғаулықтар", en: "Complex sentences" },
    simple: {
      ru: "Сложное предложение соединяет две или более части с помощью союзов: and, but, because, although, which, who, when. Сочинительные союзы соединяют равные части, подчинительные — главную и зависимую. Хорошие союзы делают речь и тексты взрослее.",
      kk: "Құрмалас сөйлем екі немесе одан көп бөлікті жалғаулықтар арқылы байланыстырады: and, but, because, although, which, who, when. Салаластырушы жалғаулықтар тең бөліктерді, сабақтастырушылар басыңқы мен бағыныңқыны байланыстырады. Жақсы жалғаулықтар сөйлеу мен жазуды жетілдіреді.",
    },
    formula: ["Clause + and/but/or/so + Clause", "Clause + because/although/when/if + Clause", "Noun + who/which/that + Clause"],
    rules: {
      ru: [
        "Сочинительные (FANBOYS): for, and, nor, but, or, yet, so — перед ними обычно запятая в длинных предложениях.",
        "Причина: because, since, as; результат: so, therefore.",
        "Уступка: although/even though + предложение, despite/in spite of + существительное или V-ing.",
        "Относительные: who — о людях, which — о предметах, that — и о тех, и о других, whose — чей, where — где.",
        "Определяющее придаточное — без запятых: The girl who lives next door is a singer. Неопределяющее — с запятыми и без that: Almaty, which is my hometown, is beautiful.",
        "Время: when, while, before, after, as soon as, until — после них будущее выражается Present Simple.",
      ],
      kk: [
        "Салаластырушы жалғаулықтар (FANBOYS): for, and, nor, but, or, yet, so — ұзын сөйлемдерде олардың алдына әдетте үтір қойылады.",
        "Себеп: because, since, as; салдар: so, therefore.",
        "Қарсылықты: although/even though + сөйлем, despite/in spite of + зат есім немесе V-ing.",
        "Қатыстық сөздер: who — адамдар туралы, which — заттар туралы, that — екеуіне де, whose — кімнің, where — қай жерде.",
        "Анықтауыш бағыныңқы үтірсіз жазылады: The girl who lives next door is a singer. Анықтамайтын бағыныңқы үтірмен және that-сыз: Almaty, which is my hometown, is beautiful.",
        "Уақыт: when, while, before, after, as soon as, until — олардан кейін болашақ Present Simple арқылы беріледі.",
      ],
    },
    examples: [
      { en: "I wanted to go out, but it was raining.", ru: "Я хотела выйти, но шёл дождь.", kk: "Мен далаға шыққым келді, бірақ жаңбыр жауып тұрды." },
      { en: "She stayed home because she was ill.", ru: "Она осталась дома, потому что заболела.", kk: "Ол ауырып қалғандықтан үйде қалды." },
      { en: "Although it was late, we kept working.", ru: "Хотя было поздно, мы продолжали работать.", kk: "Кеш болса да, біз жұмысты жалғастырдық." },
      { en: "The woman who teaches us is from London.", ru: "Женщина, которая нас учит, из Лондона.", kk: "Бізге сабақ беретін әйел Лондоннан." },
      { en: "This is the café where we first met.", ru: "Это кафе, где мы впервые встретились.", kk: "Бұл — біз алғаш кездескен кафе." },
      { en: "Despite the rain, the concert was a success.", ru: "Несмотря на дождь, концерт прошёл успешно.", kk: "Жаңбырға қарамастан, концерт сәтті өтті." },
      { en: "I'll text you as soon as I arrive.", ru: "Я напишу тебе, как только приеду.", kk: "Жеткен бойда саған хабарлама жазамын." },
    ],
    exceptions: {
      ru: ["Не используйте because и so в одном предложении: Because I was tired, I slept (без so).", "Although и but не ставятся вместе: Although it was cold, we went out (без but).", "В неопределяющих придаточных нельзя использовать that."],
      kk: ["Because пен so бір сөйлемде қолданылмайды: Because I was tired, I slept (so-сыз).", "Although мен but бірге қойылмайды: Although it was cold, we went out (but-сыз).", "Анықтамайтын бағыныңқыда that қолданылмайды."],
    },
    mistakes: [
      { wrong: "Although she was tired, but she worked.", right: "Although she was tired, she worked.", ru: "Although и but вместе не используются.", kk: "Although мен but бірге қолданылмайды." },
      { wrong: "The man which called you is my uncle.", right: "The man who called you is my uncle.", ru: "О людях — who.", kk: "Адамдар туралы — who." },
      { wrong: "Despite it was cold, we swam.", right: "Despite the cold, we swam.", ru: "После despite — существительное, не предложение.", kk: "Despite-тан кейін сөйлем емес, зат есім." },
      { wrong: "Astana, that is the capital, is modern.", right: "Astana, which is the capital, is modern.", ru: "С запятыми — which, не that.", kk: "Үтірмен — that емес, which." },
    ],
    tasks: [
      c("ch", "I like coffee, ___ my sister prefers tea.", ["because", "but", "so", "although"], "but", "Противопоставление — but.", "Қарама-қарсы қою — but."),
      c("ch", "She didn't come ___ she was ill.", ["because", "so", "but", "although"], "because", "Причина — because.", "Себеп — because."),
      c("ch", "The book ___ you gave me is great.", ["who", "which", "where", "whose"], "which", "О предмете — which (или that).", "Зат туралы — which (немесе that)."),
      c("er", "Although he studied hard, but he failed.", ["Although", "he studied hard", "but", "he failed"], "but", "Уберите but.", "But-ты алып тастаңыз."),
      n("co", "The girl which sings is my friend.", ["The girl who sings is my friend.", "The girl that sings is my friend."], "О людях — who/that.", "Адамдар туралы — who/that."),
      o({ ru: "Я устала, поэтому легла спать.", kk: "Мен шаршадым, сондықтан ұйықтауға жаттым." }, "I was tired so I went to bed.", "Результат — so.", "Салдар — so."),
    ],
    test: [
      c("ch", "___ it was raining, we went for a walk.", ["Because", "Although", "Despite", "So"], "Although", "Уступка + предложение — although.", "Қарсылықты + сөйлем — although."),
      c("ch", "___ the traffic, we arrived on time.", ["Although", "Despite", "Because", "Even though"], "Despite", "despite + существительное.", "despite + зат есім."),
      c("ch", "That's the man ___ car was stolen.", ["who", "whose", "which", "where"], "whose", "Чей — whose.", "Кімнің — whose."),
      c("ch", "This is the city ___ I was born.", ["which", "where", "who", "when"], "where", "Место — where.", "Мекен — where."),
      c("ch", "I'll call you when I ___ home.", ["will get", "get", "got", "would get"], "get", "После when — Present Simple.", "When-нен кейін Present Simple."),
      c("er", "Almaty, that is my hometown, is very green.", ["Almaty", "that", "is my hometown", "is very green"], "that", "Неопределяющее придаточное — which.", "Анықтамайтын бағыныңқы — which."),
      n("co", "Despite it was late, she called me.", ["Although it was late, she called me.", "Even though it was late, she called me.", "Despite the late hour, she called me."], "С предложением — although.", "Сөйлеммен — although."),
      o({ ru: "Девушка, которая живёт рядом, — певица.", kk: "Көршіде тұратын қыз — әнші." }, "The girl who lives next door is a singer.", "who — о людях, без запятых.", "Who — адамдар туралы, үтірсіз."),
    ],
  });

  PK.grammar = G;

  /* ---------- 12 TENSES TABLE ---------- */
  PK.tenses = [
    { id: "present-simple", name: "Present Simple", aspect: "simple", time: "present", formula: "S + V(s/es)",
      use: { ru: "Привычки, факты, расписания", kk: "Әдеттер, фактілер, кестелер" },
      markers: "always, usually, often, sometimes, never, every day",
      ex: { en: "She drinks coffee every morning.", ru: "Она пьёт кофе каждое утро.", kk: "Ол күнде таңертең кофе ішеді." }, grammar: "present-simple" },
    { id: "present-continuous", name: "Present Continuous", aspect: "continuous", time: "present", formula: "S + am/is/are + V-ing",
      use: { ru: "Действие прямо сейчас, временная ситуация, планы", kk: "Дәл қазіргі іс-әрекет, уақытша жағдай, жоспарлар" },
      markers: "now, right now, at the moment, today, Look!, Listen!",
      ex: { en: "She is reading a book now.", ru: "Она сейчас читает книгу.", kk: "Ол қазір кітап оқып отыр." }, grammar: "present-continuous" },
    { id: "present-perfect", name: "Present Perfect", aspect: "perfect", time: "present", formula: "S + have/has + V3",
      use: { ru: "Результат к настоящему, жизненный опыт", kk: "Қазіргі нәтиже, өмірлік тәжірибе" },
      markers: "already, just, yet, ever, never, recently, so far, since, for",
      ex: { en: "I have already finished my essay.", ru: "Я уже закончила эссе.", kk: "Мен эссемді әлдеқашан аяқтадым." }, grammar: "present-perfect" },
    { id: "present-perfect-continuous", name: "Present Perfect Continuous", aspect: "perfectContinuous", time: "present", formula: "S + have/has been + V-ing",
      use: { ru: "Процесс, который длится до сих пор", kk: "Қазірге дейін созылып келе жатқан процесс" },
      markers: "for, since, how long, all day, lately",
      ex: { en: "I have been learning English for two years.", ru: "Я учу английский уже два года.", kk: "Мен ағылшын тілін екі жылдан бері оқып келемін." }, grammar: "present-perfect-continuous" },
    { id: "past-simple", name: "Past Simple", aspect: "simple", time: "past", formula: "S + V-ed / V2",
      use: { ru: "Завершённое действие в прошлом", kk: "Өткенде аяқталған іс-әрекет" },
      markers: "yesterday, last week, ago, in 2020, when I was a child",
      ex: { en: "We visited Turkestan last summer.", ru: "Прошлым летом мы посетили Туркестан.", kk: "Өткен жазда біз Түркістанға бардық." }, grammar: "past-simple" },
    { id: "past-continuous", name: "Past Continuous", aspect: "continuous", time: "past", formula: "S + was/were + V-ing",
      use: { ru: "Процесс в момент прошлого", kk: "Өткендегі белгілі бір сәттегі процесс" },
      markers: "at 5 pm yesterday, while, when, all evening",
      ex: { en: "I was sleeping when you called.", ru: "Я спала, когда ты позвонил.", kk: "Сен қоңырау шалғанда мен ұйықтап жатыр едім." }, grammar: "past-continuous" },
    { id: "past-perfect", name: "Past Perfect", aspect: "perfect", time: "past", formula: "S + had + V3",
      use: { ru: "Действие раньше другого действия в прошлом", kk: "Өткендегі басқа іс-әрекеттен бұрын болған іс-әрекет" },
      markers: "before, after, already, by the time, by + время",
      ex: { en: "The train had left when we arrived.", ru: "Когда мы приехали, поезд уже ушёл.", kk: "Біз жеткенде пойыз кетіп қалған еді." }, grammar: "past-perfect" },
    { id: "past-perfect-continuous", name: "Past Perfect Continuous", aspect: "perfectContinuous", time: "past", formula: "S + had been + V-ing",
      use: { ru: "Процесс, длившийся до момента в прошлом", kk: "Өткендегі сәтке дейін созылған процесс" },
      markers: "for, since, how long, before, when",
      ex: { en: "She had been waiting for an hour when he came.", ru: "Она ждала уже час, когда он пришёл.", kk: "Ол келгенде қыз бір сағат күтіп тұрған еді." }, grammar: "past-perfect-continuous" },
    { id: "future-simple", name: "Future Simple", aspect: "simple", time: "future", formula: "S + will + V",
      use: { ru: "Решения, обещания, предсказания", kk: "Шешімдер, уәделер, болжамдар" },
      markers: "tomorrow, next week, soon, in 2030, I think, probably",
      ex: { en: "I will call you tomorrow.", ru: "Я позвоню тебе завтра.", kk: "Мен саған ертең қоңырау шаламын." }, grammar: "future-simple" },
    { id: "future-continuous", name: "Future Continuous", aspect: "continuous", time: "future", formula: "S + will be + V-ing",
      use: { ru: "Процесс в момент будущего", kk: "Болашақтағы белгілі бір сәттегі процесс" },
      markers: "this time tomorrow, at 5 pm tomorrow, all day tomorrow",
      ex: { en: "This time tomorrow I will be flying to Dubai.", ru: "Завтра в это время я буду лететь в Дубай.", kk: "Ертең дәл осы уақытта Дубайға ұшып бара жатамын." }, grammar: "future-continuous" },
    { id: "future-perfect", name: "Future Perfect", aspect: "perfect", time: "future", formula: "S + will have + V3",
      use: { ru: "Действие, завершённое к моменту в будущем", kk: "Болашақтағы сәтке дейін аяқталатын іс-әрекет" },
      markers: "by + время, by the time, before",
      ex: { en: "By June I will have graduated.", ru: "К июню я окончу университет.", kk: "Маусымға қарай мен оқуымды бітіремін." }, grammar: "future-perfect" },
    { id: "future-perfect-continuous", name: "Future Perfect Continuous", aspect: "perfectContinuous", time: "future", formula: "S + will have been + V-ing",
      use: { ru: "Длительность процесса к моменту в будущем", kk: "Болашақтағы сәтке дейінгі процестің ұзақтығы" },
      markers: "by + время, for + период, by the time",
      ex: { en: "By May I will have been working here for a year.", ru: "К маю будет год, как я здесь работаю.", kk: "Мамырға қарай мұнда жұмыс істегеніме бір жыл болады." }, grammar: "future-perfect-continuous" },
  ];
})();
