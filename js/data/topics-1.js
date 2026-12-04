/* Pinklish — lesson topics A0–A2 (theory, words, practice, reading/listening, speaking). */
(function () {
  "use strict";
  const rk = (ru, kk) => ({ ru, kk });
  const ex = (en, ru, kk) => ({ en, ru, kk });
  const v = (en, ipa, ru, kk) => ({ en, ru, kk, ipa });
  const d = (s, en, ru, kk) => ({ s, en, ru, kk });
  const ch = (kind, q, options, answer, explain, example) => ({ type: "choice", kind, q, options, answer, explain, example });
  const inp = (kind, q, answer, explain, example) => ({ type: "input", kind, q, answer, explain, example });
  const ord = (kind, q, answer, explain) => ({ type: "order", kind, q, answer, explain });
  const mt = (kind, q, pairs, explain) => ({ type: "match", kind, q, pairs, explain });

  const K = {
    choose: rk("Выбери перевод", "Аудармасын таңда"),
    write: rk("Напиши перевод", "Аудармасын жаз"),
    build: rk("Составь предложение", "Сөйлем құра"),
    gap: rk("Заполни пропуск", "Бос орынды толтыр"),
    error: rk("Найди ошибку", "Қатені тап"),
    tense: rk("Выбери время", "Шақты таңда"),
    match: rk("Соедини пары", "Жұптарды сәйкестендір"),
    dialog: rk("Закончи диалог", "Диалогты аяқта"),
    syn: rk("Синоним", "Синоним"),
    ant: rk("Антоним", "Антоним"),
    right: rk("Выбери правильный вариант", "Дұрыс нұсқаны таңда"),
    letters: rk("Буквы и написание", "Әріптер және жазылу"),
    sounds: rk("Звуки и чтение", "Дыбыстар және оқу"),
  };
  const MQ = rk("Соедини английские слова с переводом", "Ағылшын сөздерін аудармасымен сәйкестендір");

  const list = [
    /* ============================ A0 ============================ */
    {
      id: "A0-alphabet", level: "A0", n: 1, cat: null, grammar: null,
      title: { ru: "Алфавит", kk: "Әліпби", en: "The alphabet" },
      theory: {
        ru: `<p>В английском алфавите <b>26 букв</b>. Из них 6 гласных букв: <b>A, E, I, O, U</b> и иногда <b>Y</b>. Остальные буквы — согласные. Каждая буква имеет <b>название</b> (как мы произносим её, когда диктуем по буквам) и <b>звук</b> (как она читается в словах). Например, буква C называется «си», но в слове <b>cat</b> читается как [к].</p>
<table><tr><th>Буква</th><th>Название</th><th>Примерно</th><th>Буква</th><th>Название</th><th>Примерно</th></tr>
<tr><td>Aa</td><td>/eɪ/</td><td>эй</td><td>Nn</td><td>/en/</td><td>эн</td></tr>
<tr><td>Bb</td><td>/biː/</td><td>би</td><td>Oo</td><td>/əʊ/</td><td>оу</td></tr>
<tr><td>Cc</td><td>/siː/</td><td>си</td><td>Pp</td><td>/piː/</td><td>пи</td></tr>
<tr><td>Dd</td><td>/diː/</td><td>ди</td><td>Qq</td><td>/kjuː/</td><td>кью</td></tr>
<tr><td>Ee</td><td>/iː/</td><td>и</td><td>Rr</td><td>/ɑː/</td><td>а (амер. ар)</td></tr>
<tr><td>Ff</td><td>/ef/</td><td>эф</td><td>Ss</td><td>/es/</td><td>эс</td></tr>
<tr><td>Gg</td><td>/dʒiː/</td><td>джи</td><td>Tt</td><td>/tiː/</td><td>ти</td></tr>
<tr><td>Hh</td><td>/eɪtʃ/</td><td>эйч</td><td>Uu</td><td>/juː/</td><td>ю</td></tr>
<tr><td>Ii</td><td>/aɪ/</td><td>ай</td><td>Vv</td><td>/viː/</td><td>ви</td></tr>
<tr><td>Jj</td><td>/dʒeɪ/</td><td>джей</td><td>Ww</td><td>/ˈdʌbəljuː/</td><td>дабл-ю</td></tr>
<tr><td>Kk</td><td>/keɪ/</td><td>кей</td><td>Xx</td><td>/eks/</td><td>экс</td></tr>
<tr><td>Ll</td><td>/el/</td><td>эл</td><td>Yy</td><td>/waɪ/</td><td>уай</td></tr>
<tr><td>Mm</td><td>/em/</td><td>эм</td><td>Zz</td><td>/zed/</td><td>зед (амер. зи)</td></tr></table>
<p>Важные моменты:</p>
<ul><li>Не путай <b>E</b> /iː/ и <b>I</b> /aɪ/, <b>G</b> /dʒiː/ и <b>J</b> /dʒeɪ/, <b>A</b> /eɪ/ и <b>R</b> /ɑː/.</li>
<li>У каждой буквы есть <b>заглавная</b> (capital) и <b>строчная</b> (small) форма: A — a.</li>
<li>С заглавной буквы пишутся имена, города, страны, дни недели и местоимение <b>I</b> (я).</li>
<li>Фраза <b>How do you spell it?</b> — «Как это пишется?». Ответ — название букв по очереди: <b>A-N-N-A</b>.</li></ul>
<p>Совет: спой «ABC song» несколько раз — так алфавит запоминается быстрее всего.</p>`,
        kk: `<p>Ағылшын әліпбиінде <b>26 әріп</b> бар. Олардың 6-уы дауысты әріптер: <b>A, E, I, O, U</b> және кейде <b>Y</b>. Қалғандары — дауыссыз әріптер. Әр әріптің <b>атауы</b> (әріптеп айтқанда қалай айтылады) және <b>дыбысы</b> (сөз ішінде қалай оқылады) бар. Мысалы, C әрпі «си» деп аталады, бірақ <b>cat</b> сөзінде [к] болып оқылады.</p>
<table><tr><th>Әріп</th><th>Атауы</th><th>Шамамен</th><th>Әріп</th><th>Атауы</th><th>Шамамен</th></tr>
<tr><td>Aa</td><td>/eɪ/</td><td>эй</td><td>Nn</td><td>/en/</td><td>эн</td></tr>
<tr><td>Bb</td><td>/biː/</td><td>би</td><td>Oo</td><td>/əʊ/</td><td>оу</td></tr>
<tr><td>Cc</td><td>/siː/</td><td>си</td><td>Pp</td><td>/piː/</td><td>пи</td></tr>
<tr><td>Dd</td><td>/diː/</td><td>ди</td><td>Qq</td><td>/kjuː/</td><td>кью</td></tr>
<tr><td>Ee</td><td>/iː/</td><td>и</td><td>Rr</td><td>/ɑː/</td><td>а (амер. ар)</td></tr>
<tr><td>Ff</td><td>/ef/</td><td>эф</td><td>Ss</td><td>/es/</td><td>эс</td></tr>
<tr><td>Gg</td><td>/dʒiː/</td><td>джи</td><td>Tt</td><td>/tiː/</td><td>ти</td></tr>
<tr><td>Hh</td><td>/eɪtʃ/</td><td>эйч</td><td>Uu</td><td>/juː/</td><td>ю</td></tr>
<tr><td>Ii</td><td>/aɪ/</td><td>ай</td><td>Vv</td><td>/viː/</td><td>ви</td></tr>
<tr><td>Jj</td><td>/dʒeɪ/</td><td>джей</td><td>Ww</td><td>/ˈdʌbəljuː/</td><td>дабл-ю</td></tr>
<tr><td>Kk</td><td>/keɪ/</td><td>кей</td><td>Xx</td><td>/eks/</td><td>экс</td></tr>
<tr><td>Ll</td><td>/el/</td><td>эл</td><td>Yy</td><td>/waɪ/</td><td>уай</td></tr>
<tr><td>Mm</td><td>/em/</td><td>эм</td><td>Zz</td><td>/zed/</td><td>зед (амер. зи)</td></tr></table>
<p>Маңызды сәттер:</p>
<ul><li><b>E</b> /iː/ мен <b>I</b> /aɪ/, <b>G</b> /dʒiː/ мен <b>J</b> /dʒeɪ/, <b>A</b> /eɪ/ мен <b>R</b> /ɑː/ әріптерін шатастырма.</li>
<li>Әр әріптің <b>бас әріп</b> (capital) және <b>кіші әріп</b> (small) түрі бар: A — a.</li>
<li>Есімдер, қалалар, елдер, апта күндері және <b>I</b> (мен) есімдігі бас әріппен жазылады.</li>
<li><b>How do you spell it?</b> — «Бұл қалай жазылады?». Жауап — әріптердің атауын ретімен айту: <b>A-N-N-A</b>.</li></ul>
<p>Кеңес: «ABC song» әнін бірнеше рет айтып көр — әліпби осылай тез жатталады.</p>`,
      },
      examples: [
        ex("How do you spell your name?", "Как пишется твоё имя?", "Атың қалай жазылады?"),
        ex("My name is Dana. D-A-N-A.", "Меня зовут Дана. Д-А-Н-А.", "Менің атым Дана. D-A-N-A."),
        ex("There are 26 letters in the English alphabet.", "В английском алфавите 26 букв.", "Ағылшын әліпбиінде 26 әріп бар."),
        ex("A, E, I, O and U are vowels.", "A, E, I, O и U — гласные.", "A, E, I, O және U — дауысты әріптер."),
        ex("Write your name in capital letters, please.", "Напиши своё имя заглавными буквами, пожалуйста.", "Атыңды бас әріптермен жаз, өтінемін."),
        ex("Can you spell it, please?", "Можешь сказать по буквам, пожалуйста?", "Әріптеп айтып бере аласың ба?"),
        ex("The word «book» has four letters.", "В слове «book» четыре буквы.", "«Book» сөзінде төрт әріп бар."),
      ],
      vocab: [
        v("alphabet", "/ˈælfəbet/", "алфавит", "әліпби"),
        v("letter", "/ˈletə/", "буква; письмо", "әріп; хат"),
        v("vowel", "/ˈvaʊəl/", "гласная", "дауысты дыбыс (әріп)"),
        v("consonant", "/ˈkɒnsənənt/", "согласная", "дауыссыз дыбыс (әріп)"),
        v("capital", "/ˈkæpɪtl/", "заглавная (буква); столица", "бас (әріп); астана"),
        v("small", "/smɔːl/", "маленький; строчный", "кішкентай; кіші"),
        v("spell", "/spel/", "произносить или писать по буквам", "әріптеп айту, әріптеп жазу"),
        v("name", "/neɪm/", "имя", "есім, ат"),
        v("word", "/wɜːd/", "слово", "сөз"),
        v("sound", "/saʊnd/", "звук", "дыбыс"),
        v("write", "/raɪt/", "писать", "жазу"),
        v("read", "/riːd/", "читать", "оқу"),
      ],
      tasks: [
        ch(K.letters, rk("Какая буква называется /dʒeɪ/ (джей)?", "Қай әріп /dʒeɪ/ (джей) деп аталады?"), ["G", "J", "Y", "H"], "J",
          rk("J называется /dʒeɪ/, а G — /dʒiː/. Эти буквы часто путают.", "J әрпі /dʒeɪ/, ал G әрпі /dʒiː/ деп аталады. Бұл әріптерді жиі шатастырады."), "J is for juice."),
        ch(K.letters, rk("Какая буква идёт после M?", "M әрпінен кейін қай әріп келеді?"), ["L", "N", "O", "P"], "N",
          rk("Порядок: K, L, M, N, O, P.", "Реті: K, L, M, N, O, P.")),
        inp(K.letters, rk("Напиши пропущенную букву: A B C _ E", "Түсіп қалған әріпті жаз: A B C _ E"), "d",
          rk("Алфавит начинается так: A, B, C, D, E.", "Әліпби былай басталады: A, B, C, D, E.")),
        ch(K.right, rk("Сколько букв в английском алфавите?", "Ағылшын әліпбиінде неше әріп бар?"), ["24", "26", "33", "42"], "26",
          rk("В английском алфавите 26 букв (в русском — 33, в казахском — 42).", "Ағылшын әліпбиінде 26 әріп (орыс тілінде — 33, қазақ тілінде — 42).")),
        mt(K.match, rk("Соедини букву с её названием", "Әріпті оның атауымен сәйкестендір"), [["G", "джи /dʒiː/"], ["H", "эйч /eɪtʃ/"], ["Y", "уай /waɪ/"], ["R", "а /ɑː/"], ["E", "и /iː/"], ["I", "ай /aɪ/"]],
          rk("Самые коварные названия: E — «и», I — «ай», R — «а», Y — «уай».", "Ең күрделі атаулар: E — «и», I — «ай», R — «а», Y — «уай».")),
        inp(K.letters, rk("Собери слово по буквам: /siː/ – /eɪ/ – /tiː/", "Әріптерден сөз құра: /siː/ – /eɪ/ – /tiː/"), "cat",
          rk("C-A-T = cat (кошка). Название буквы и её звук в слове отличаются.", "C-A-T = cat (мысық). Әріптің атауы мен сөздегі дыбысы әртүрлі."), "I have a cat."),
        ch(K.right, rk("Где только гласные буквы?", "Қай жерде тек дауысты әріптер?"), ["A, E, I, O, U", "B, C, D, F, G", "A, B, E, K, O", "M, N, L, R, S"], "A, E, I, O, U",
          rk("Гласные буквы: A, E, I, O, U (иногда Y).", "Дауысты әріптер: A, E, I, O, U (кейде Y).")),
        ch(K.choose, rk("Как пишется слово «книга»?", "«Кітап» сөзі қалай жазылады?"), ["buk", "book", "boock", "bok"], "book",
          rk("B-O-O-K. Две буквы O вместе здесь читаются как /ʊ/.", "B-O-O-K. Мұнда қатар тұрған екі O әрпі /ʊ/ болып оқылады."), "This is my book."),
        ord(K.build, rk("Составь: «Как пишется твоё имя?»", "Құра: «Сенің атың қалай жазылады?»"), "How do you spell your name?",
          rk("Вопрос начинается с How do you spell…? — «Как пишется…?»", "Сұрақ How do you spell…? деп басталады — «…қалай жазылады?»")),
        ch(K.dialog, "— How do you spell your name? — …", ["A-L-I-N-A.", "I'm fine, thanks.", "Yes, I do.", "Nice to meet you."], "A-L-I-N-A.",
          rk("На вопрос «Как пишется?» отвечают, называя буквы по очереди.", "«Қалай жазылады?» деген сұраққа әріптерді ретімен атап жауап береді.")),
      ],
      text: {
        en: "Hi! My name is Aruzhan. I am a student. I am learning the English alphabet. It has 26 letters. Five letters are vowels: A, E, I, O and U. The other letters are consonants. Some letters are difficult for me. E and I are different: E is /iː/ and I is /aɪ/. Every day I sing the ABC song. Now I can spell my name: A-R-U-Z-H-A-N. I can also spell the names of my friends.",
        ru: "Привет! Меня зовут Аружан. Я студентка. Я учу английский алфавит. В нём 26 букв. Пять букв — гласные: A, E, I, O и U. Остальные буквы — согласные. Некоторые буквы для меня трудные. E и I разные: E — это /iː/, а I — /aɪ/. Каждый день я пою песню ABC. Теперь я могу назвать по буквам своё имя: A-R-U-Z-H-A-N. Я также могу продиктовать по буквам имена своих подруг.",
        kk: "Сәлем! Менің атым Аружан. Мен студентпін. Мен ағылшын әліпбиін үйреніп жүрмін. Онда 26 әріп бар. Бес әріп — дауысты: A, E, I, O және U. Қалған әріптер — дауыссыз. Кейбір әріптер маған қиын. E мен I әртүрлі: E — /iː/, ал I — /aɪ/. Мен күн сайын ABC әнін айтамын. Енді мен өз атымды әріптеп айта аламын: A-R-U-Z-H-A-N. Мен достарымның аттарын да әріптеп айта аламын.",
        questions: [
          ch(K.right, "How many letters are in the English alphabet?", ["24", "26", "33", "5"], "26"),
          ch(K.right, "How many vowel letters does Aruzhan name?", ["Three", "Five", "Seven", "Ten"], "Five"),
          ch(K.right, "What does Aruzhan sing every day?", ["The ABC song", "A pop song", "A Kazakh song", "Nothing"], "The ABC song"),
          ch(K.right, "Who is Aruzhan?", ["A teacher", "A student", "A doctor", "A singer"], "A student"),
        ],
      },
      dialog: [
        d("A", "Hello! What's your name?", "Привет! Как тебя зовут?", "Сәлем! Атың кім?"),
        d("B", "Hi! My name is Madina.", "Привет! Меня зовут Мадина.", "Сәлем! Менің атым Мадина."),
        d("A", "How do you spell it?", "Как это пишется?", "Ол қалай жазылады?"),
        d("B", "M-A-D-I-N-A.", "М-А-Д-И-Н-А.", "M-A-D-I-N-A."),
        d("A", "Is it D or T?", "Это D или T?", "Бұл D ме, әлде T ме?"),
        d("B", "D, like «dog».", "D, как в слове «dog».", "D, «dog» сөзіндегідей."),
        d("A", "Thank you, Madina.", "Спасибо, Мадина.", "Рахмет, Мадина."),
        d("B", "You're welcome.", "Пожалуйста.", "Оқасы жоқ."),
      ],
      speaking: {
        ru: "Назови вслух весь алфавит от A до Z. Потом продиктуй по буквам своё имя, фамилию и название своего города.",
        kk: "Әліпбиді A-дан Z-ке дейін дауыстап айт. Содан кейін атыңды, тегіңді және қалаңның атауын әріптеп айт.",
        phrases: ["My name is …", "How do you spell it?", "Can you spell it, please?", "Is it B or P?", "Capital letter, please.", "Thank you."],
      },
      writing: {
        ru: "Напиши своё имя, фамилию, город и имена трёх подруг латинскими буквами. Затем напиши 3 английских слова, которые ты уже знаешь, и посчитай в них буквы.",
        kk: "Атыңды, тегіңді, қалаңды және үш құрбыңның атын латын әріптерімен жаз. Содан кейін өзің білетін 3 ағылшын сөзін жазып, әріптерін сана.",
        minWords: 15,
      },
    },
    {
      id: "A0-sounds", level: "A0", n: 2, cat: null, grammar: null,
      title: { ru: "Буквы и звуки", kk: "Әріптер мен дыбыстар", en: "Letters and sounds" },
      theory: {
        ru: `<p>В английском языке букв 26, а звуков около <b>44</b>. Поэтому одна буква может читаться по-разному, а две буквы вместе часто дают <b>один новый звук</b>.</p>
<p><b>Гласные звуки</b> бывают краткими и долгими. Долгота меняет смысл слова:</p>
<ul><li><b>ship</b> /ʃɪp/ (корабль) — <b>sheep</b> /ʃiːp/ (овца)</li>
<li><b>full</b> /fʊl/ (полный) — <b>fool</b> /fuːl/ (глупец)</li>
<li><b>cat</b> /kæt/ — звук /æ/, что-то среднее между «а» и «э».</li></ul>
<p><b>Сочетания согласных</b> (их нужно запомнить):</p>
<table><tr><th>Буквы</th><th>Звук</th><th>Пример</th></tr>
<tr><td>sh</td><td>/ʃ/ мягкое «ш»</td><td>she, shop, fish</td></tr>
<tr><td>ch, tch</td><td>/tʃ/ «ч»</td><td>chair, lunch, watch</td></tr>
<tr><td>th</td><td>/θ/ глухой, /ð/ звонкий</td><td>think, three / this, mother</td></tr>
<tr><td>ph</td><td>/f/</td><td>phone, photo</td></tr>
<tr><td>wh</td><td>/w/</td><td>what, white</td></tr>
<tr><td>ck</td><td>/k/</td><td>black, duck</td></tr>
<tr><td>ng</td><td>/ŋ/ носовое «н»</td><td>sing, morning</td></tr></table>
<p><b>Звук th</b> — самый непривычный. Положи кончик языка между зубами и подуй: получится /θ/ (think). Если добавить голос — /ð/ (this). Не заменяй его на «с», «з», «т» или «ф»: <b>think</b> — не «синк».</p>
<p><b>Звук /w/</b> — губы вытягиваются трубочкой, как при «у», и сразу раскрываются: <b>water, we</b>. Это не русское «в».</p>
<p><b>Звук /h/</b> — лёгкий выдох, как будто ты дышишь на стекло: <b>hello, house</b>. Он тише, чем русское «х».</p>
<p>Также помни: некоторые буквы не читаются — <b>k</b> в know, <b>w</b> в write, <b>gh</b> в night.</p>`,
        kk: `<p>Ағылшын тілінде 26 әріп, ал дыбыс шамамен <b>44</b>. Сондықтан бір әріп әртүрлі оқылуы мүмкін, ал қатар тұрған екі әріп жиі <b>бір жаңа дыбыс</b> береді.</p>
<p><b>Дауысты дыбыстар</b> қысқа және созылыңқы болады. Созылыңқылық сөздің мағынасын өзгертеді:</p>
<ul><li><b>ship</b> /ʃɪp/ (кеме) — <b>sheep</b> /ʃiːp/ (қой)</li>
<li><b>full</b> /fʊl/ (толы) — <b>fool</b> /fuːl/ (ақымақ)</li>
<li><b>cat</b> /kæt/ — /æ/ дыбысы, қазақтың «ә» дыбысына ұқсас.</li></ul>
<p><b>Дауыссыз әріп тіркестері</b> (оларды жаттап алу керек):</p>
<table><tr><th>Әріптер</th><th>Дыбыс</th><th>Мысал</th></tr>
<tr><td>sh</td><td>/ʃ/ жұмсақ «ш»</td><td>she, shop, fish</td></tr>
<tr><td>ch, tch</td><td>/tʃ/ «ч»</td><td>chair, lunch, watch</td></tr>
<tr><td>th</td><td>/θ/ қатаң, /ð/ ұяң</td><td>think, three / this, mother</td></tr>
<tr><td>ph</td><td>/f/</td><td>phone, photo</td></tr>
<tr><td>wh</td><td>/w/</td><td>what, white</td></tr>
<tr><td>ck</td><td>/k/</td><td>black, duck</td></tr>
<tr><td>ng</td><td>/ŋ/ «ң»</td><td>sing, morning</td></tr></table>
<p><b>th дыбысы</b> — ең үйреншіксіз дыбыс. Тілдің ұшын тістердің арасына қойып, үрле: /θ/ шығады (think). Дауыс қоссаң — /ð/ (this). Оны «с», «з», «т» немесе «ф» дыбысымен алмастырма: <b>think</b> — «синк» емес.</p>
<p><b>/w/ дыбысы</b> — ерінді «у» айтқандай дөңгелентіп, бірден ашасың: <b>water, we</b>. Бұл орыстың «в» дыбысы емес.</p>
<p><b>/h/ дыбысы</b> — әйнекке демін салғандай жеңіл дем шығару: <b>hello, house</b>. Ол қазақтың «х» дыбысынан әлдеқайда жұмсақ.</p>
<p>Сондай-ақ кейбір әріптер оқылмайтынын есте сақта: know сөзіндегі <b>k</b>, write сөзіндегі <b>w</b>, night сөзіндегі <b>gh</b>.</p>`,
      },
      examples: [
        ex("She sells fish in the shop.", "Она продаёт рыбу в магазине.", "Ол дүкенде балық сатады."),
        ex("I think this is my phone.", "Я думаю, это мой телефон.", "Менің ойымша, бұл менің телефоным."),
        ex("Three white sheep.", "Три белые овцы.", "Үш ақ қой."),
        ex("What is that? — It's a chair.", "Что это? — Это стул.", "Ол не? — Бұл орындық."),
        ex("My mother likes black tea.", "Моя мама любит чёрный чай.", "Менің анам қара шайды жақсы көреді."),
        ex("I sing every morning.", "Я пою каждое утро.", "Мен күнде таңертең ән айтамын."),
        ex("I know how to write this word.", "Я знаю, как писать это слово.", "Мен бұл сөзді қалай жазуды білемін."),
      ],
      vocab: [
        v("ship", "/ʃɪp/", "корабль", "кеме"),
        v("sheep", "/ʃiːp/", "овца", "қой"),
        v("fish", "/fɪʃ/", "рыба", "балық"),
        v("chair", "/tʃeə/", "стул", "орындық"),
        v("think", "/θɪŋk/", "думать", "ойлау"),
        v("three", "/θriː/", "три", "үш"),
        v("this", "/ðɪs/", "этот, это", "бұл"),
        v("mother", "/ˈmʌðə/", "мать", "ана"),
        v("phone", "/fəʊn/", "телефон", "телефон"),
        v("white", "/waɪt/", "белый", "ақ"),
        v("black", "/blæk/", "чёрный", "қара"),
        v("sing", "/sɪŋ/", "петь", "ән айту"),
        v("know", "/nəʊ/", "знать", "білу"),
        v("water", "/ˈwɔːtə/", "вода", "су"),
      ],
      tasks: [
        ch(K.sounds, rk("Какой звук дают буквы sh в слове «shop»?", "«Shop» сөзіндегі sh әріптері қандай дыбыс береді?"), ["/s/", "/ʃ/", "/tʃ/", "/h/"], "/ʃ/",
          rk("sh = /ʃ/, мягкое «ш»: she, shop, fish.", "sh = /ʃ/, жұмсақ «ш»: she, shop, fish."), "She has a shop."),
        ch(K.sounds, rk("В каком слове th звонкий /ð/?", "Қай сөзде th ұяң /ð/ болып оқылады?"), ["think", "three", "mother", "thank"], "mother",
          rk("Звонкий /ð/: this, that, mother, father. Глухой /θ/: think, three, thank.", "Ұяң /ð/: this, that, mother, father. Қатаң /θ/: think, three, thank.")),
        ch(K.choose, rk("Что значит «sheep» /ʃiːp/?", "«Sheep» /ʃiːp/ нені білдіреді?"), ["корабль", "овца", "рыба", "магазин"], "овца",
          rk("Долгий /iː/ — sheep (овца), краткий /ɪ/ — ship (корабль).", "Созылыңқы /iː/ — sheep (қой), қысқа /ɪ/ — ship (кеме).")),
        mt(K.match, rk("Соедини буквосочетание со звуком", "Әріп тіркесін дыбыспен сәйкестендір"), [["ph", "/f/"], ["ch", "/tʃ/"], ["ng", "/ŋ/"], ["ck", "/k/"], ["wh", "/w/"]],
          rk("ph = /f/ (phone), ch = /tʃ/ (chair), ng = /ŋ/ (sing), ck = /k/ (black), wh = /w/ (white).", "ph = /f/ (phone), ch = /tʃ/ (chair), ng = /ŋ/ (sing), ck = /k/ (black), wh = /w/ (white).")),
        ch(K.sounds, rk("Какая буква НЕ читается в слове «know»?", "«Know» сөзінде қай әріп оқылмайды?"), ["k", "n", "o", "w"], "k",
          rk("В начале слова перед n буква k не читается: know, knife, knee.", "Сөз басында n алдында k оқылмайды: know, knife, knee.")),
        inp(K.write, rk("Напиши по-английски: «три»", "Ағылшынша жаз: «үш»"), "three",
          rk("Three /θriː/ — язык между зубами, затем долгий /iː/.", "Three /θriː/ — тіл тістердің арасында, содан кейін созылыңқы /iː/."), "I have three sisters."),
        inp(K.write, rk("Напиши по-английски: «телефон» (подсказка: начинается с ph)", "Ағылшынша жаз: «телефон» (кеңес: ph әріптерінен басталады)"), "phone",
          rk("ph читается как /f/: phone, photo.", "ph /f/ болып оқылады: phone, photo.")),
        ch(K.error, rk("Где правильно передано произношение слова «think»?", "«Think» сөзінің айтылуы қай жерде дұрыс берілген?"), ["/sɪŋk/", "/θɪŋk/", "/tɪŋk/", "/fɪŋk/"], "/θɪŋk/",
          rk("th нельзя заменять на s, t или f: sink — раковина, think — думать.", "th-ны s, t немесе f дыбысымен алмастыруға болмайды: sink — қол жуғыш, think — ойлау.")),
        ord(K.build, rk("Составь: «Она продаёт рыбу.»", "Құра: «Ол балық сатады.»"), "She sells fish.",
          rk("Порядок: кто (she) + что делает (sells) + что (fish).", "Реті: кім (she) + не істейді (sells) + нені (fish).")),
        ch(K.sounds, rk("В каком слове есть звук /tʃ/?", "Қай сөзде /tʃ/ дыбысы бар?"), ["shop", "watch", "think", "phone"], "watch",
          rk("tch и ch дают /tʃ/: watch, chair, lunch.", "tch және ch /tʃ/ береді: watch, chair, lunch.")),
      ],
      text: {
        en: "This is Shara. She has a small shop. In the shop she sells fish and chips. Her mother helps her every morning. They drink black tea with milk. Shara has three cats: one is white and two are black. On the wall there is a photo of a big ship. Shara thinks the ship is beautiful. In the evening she sings songs and goes home.",
        ru: "Это Шара. У неё есть маленький магазин. В магазине она продаёт рыбу с картошкой фри. Её мама помогает ей каждое утро. Они пьют чёрный чай с молоком. У Шары три кошки: одна белая, а две чёрные. На стене висит фотография большого корабля. Шара думает, что корабль красивый. Вечером она поёт песни и идёт домой.",
        kk: "Бұл — Шара. Оның кішкентай дүкені бар. Дүкенде ол балық пен фри картобын сатады. Анасы оған күнде таңертең көмектеседі. Олар сүт қосылған қара шай ішеді. Шараның үш мысығы бар: біреуі ақ, екеуі қара. Қабырғада үлкен кеменің суреті ілулі тұр. Шара кемені әдемі деп ойлайды. Кешке ол ән айтып, үйіне қайтады.",
        questions: [
          ch(K.right, "What does Shara sell?", ["Fish and chips", "Phones", "Chairs", "Tea"], "Fish and chips"),
          ch(K.right, "Who helps Shara every morning?", ["Her father", "Her mother", "Her sister", "Her friend"], "Her mother"),
          ch(K.right, "How many black cats does she have?", ["One", "Two", "Three", "Four"], "Two"),
          ch(K.right, "What is in the photo?", ["A sheep", "A shop", "A ship", "A fish"], "A ship"),
        ],
      },
      dialog: [
        d("A", "What's this word?", "Что это за слово?", "Бұл қандай сөз?"),
        d("B", "It's «three». Put your tongue between your teeth.", "Это «three». Положи язык между зубами.", "Бұл «three». Тіліңді тістеріңнің арасына қой."),
        d("A", "Three. Is that right?", "Three. Так правильно?", "Three. Дұрыс па?"),
        d("B", "Yes, very good. And this word?", "Да, очень хорошо. А это слово?", "Иә, өте жақсы. Ал мына сөз ше?"),
        d("A", "Ship or sheep?", "Ship или sheep?", "Ship пе, әлде sheep пе?"),
        d("B", "Sheep. The sound is long: /iː/.", "Sheep. Звук долгий: /iː/.", "Sheep. Дыбыс созылыңқы: /iː/."),
        d("A", "Sheep. Thank you!", "Sheep. Спасибо!", "Sheep. Рахмет!"),
        d("B", "You're welcome.", "Пожалуйста.", "Оқасы жоқ."),
      ],
      speaking: {
        ru: "Прочитай вслух пары слов и следи за разницей: ship — sheep, full — fool, sink — think, wine — white. Затем медленно, а потом быстро скажи: «Three white sheep think».",
        kk: "Сөз жұптарын дауыстап оқы да, айырмашылыққа назар аудар: ship — sheep, full — fool, sink — think, wine — white. Содан кейін алдымен баяу, кейін тез айт: «Three white sheep think».",
        phrases: ["How do you say this word?", "Is it long or short?", "Can you repeat, please?", "I think so.", "Thank you very much.", "This is a ship."],
      },
      writing: {
        ru: "Выпиши по 2 слова на каждое сочетание: sh, ch, th, ph, wh, ng. Затем составь 2 коротких предложения с этими словами.",
        kk: "Әр тіркеске 2 сөзден жаз: sh, ch, th, ph, wh, ng. Содан кейін осы сөздермен 2 қысқа сөйлем құра.",
        minWords: 15,
      },
    },
    {
      id: "A0-reading", level: "A0", n: 3, cat: null, grammar: null,
      title: { ru: "Правила чтения", kk: "Оқу ережелері", en: "Reading rules" },
      theory: {
        ru: `<p>Главное правило английского чтения — <b>тип слога</b>. От него зависит, как читается гласная.</p>
<ul><li><b>Открытый слог</b> — гласная стоит в конце слога или после неё есть «немая» <b>e</b> на конце слова. Гласная читается <b>как в алфавите</b>: name /neɪm/, Pete /piːt/, bike /baɪk/, home /həʊm/, cute /kjuːt/.</li>
<li><b>Закрытый слог</b> — после гласной стоит согласная, и слог заканчивается на неё. Гласная читается <b>кратко</b>: cat /kæt/, pen /pen/, sit /sɪt/, hot /hɒt/, bus /bʌs/.</li></ul>
<p>Сравни: <b>hat</b> — <b>hate</b>, <b>kit</b> — <b>kite</b>, <b>not</b> — <b>note</b>, <b>cut</b> — <b>cute</b>. Конечная <b>e</b> не читается, но «открывает» слог — её называют «волшебная e».</p>
<p><b>Сочетания гласных</b>:</p>
<table><tr><th>Буквы</th><th>Звук</th><th>Примеры</th></tr>
<tr><td>ee, ea</td><td>/iː/</td><td>see, tea, meet</td></tr>
<tr><td>oo</td><td>/uː/ или /ʊ/</td><td>moon, school / book, good</td></tr>
<tr><td>ai, ay</td><td>/eɪ/</td><td>rain, day</td></tr>
<tr><td>oa</td><td>/əʊ/</td><td>boat, coat</td></tr>
<tr><td>ou, ow</td><td>/aʊ/</td><td>house, now</td></tr>
<tr><td>ar / or</td><td>/ɑː/ / /ɔː/</td><td>car, park / fork, sport</td></tr>
<tr><td>er, ir, ur</td><td>/ɜː/</td><td>her, girl, nurse</td></tr></table>
<p><b>Согласные</b>: буква <b>c</b> перед e, i, y читается /s/ (city, face), в остальных случаях /k/ (cat, cup). Буква <b>g</b> перед e, i, y часто читается /dʒ/ (age, gym), иначе /g/ (go, big). Буква <b>y</b> в начале слова — /j/ (yes), в конце коротких слов — /aɪ/ (my), в длинных — /i/ (happy).</p>
<p>Правила помогают в большинстве слов, но исключения есть (have, love, come). Их запоминай вместе с произношением.</p>`,
        kk: `<p>Ағылшынша оқудың басты ережесі — <b>буын түрі</b>. Дауысты әріптің қалай оқылатыны соған байланысты.</p>
<ul><li><b>Ашық буын</b> — дауысты әріп буынның соңында тұрады немесе сөз соңында «үнсіз» <b>e</b> бар. Дауысты әріп <b>әліпбидегідей</b> оқылады: name /neɪm/, Pete /piːt/, bike /baɪk/, home /həʊm/, cute /kjuːt/.</li>
<li><b>Тұйық буын</b> — дауыстыдан кейін дауыссыз әріп келіп, буын соған аяқталады. Дауысты <b>қысқа</b> оқылады: cat /kæt/, pen /pen/, sit /sɪt/, hot /hɒt/, bus /bʌs/.</li></ul>
<p>Салыстыр: <b>hat</b> — <b>hate</b>, <b>kit</b> — <b>kite</b>, <b>not</b> — <b>note</b>, <b>cut</b> — <b>cute</b>. Соңғы <b>e</b> оқылмайды, бірақ буынды «ашады» — оны «сиқырлы e» деп атайды.</p>
<p><b>Дауысты әріп тіркестері</b>:</p>
<table><tr><th>Әріптер</th><th>Дыбыс</th><th>Мысалдар</th></tr>
<tr><td>ee, ea</td><td>/iː/</td><td>see, tea, meet</td></tr>
<tr><td>oo</td><td>/uː/ немесе /ʊ/</td><td>moon, school / book, good</td></tr>
<tr><td>ai, ay</td><td>/eɪ/</td><td>rain, day</td></tr>
<tr><td>oa</td><td>/əʊ/</td><td>boat, coat</td></tr>
<tr><td>ou, ow</td><td>/aʊ/</td><td>house, now</td></tr>
<tr><td>ar / or</td><td>/ɑː/ / /ɔː/</td><td>car, park / fork, sport</td></tr>
<tr><td>er, ir, ur</td><td>/ɜː/</td><td>her, girl, nurse</td></tr></table>
<p><b>Дауыссыздар</b>: <b>c</b> әрпі e, i, y алдында /s/ болып оқылады (city, face), басқа жағдайда /k/ (cat, cup). <b>g</b> әрпі e, i, y алдында жиі /dʒ/ болып оқылады (age, gym), әйтпесе /g/ (go, big). <b>y</b> әрпі сөз басында — /j/ (yes), қысқа сөздердің соңында — /aɪ/ (my), ұзын сөздерде — /i/ (happy).</p>
<p>Ережелер сөздердің көпшілігінде көмектеседі, бірақ ерекшеліктер де бар (have, love, come). Оларды айтылуымен бірге жатта.</p>`,
      },
      examples: [
        ex("I see the moon.", "Я вижу луну.", "Мен айды көріп тұрмын."),
        ex("My name is Kate.", "Меня зовут Кейт.", "Менің атым Кейт."),
        ex("The cat is on the bus.", "Кошка в автобусе.", "Мысық автобуста."),
        ex("I ride my bike to the park.", "Я езжу на велосипеде в парк.", "Мен паркке велосипедпен барамын."),
        ex("It is a rainy day.", "Сегодня дождливый день.", "Бүгін жаңбырлы күн."),
        ex("The girl has a red coat.", "У девушки красное пальто.", "Қыздың қызыл пальтосы бар."),
        ex("This is a good book.", "Это хорошая книга.", "Бұл жақсы кітап."),
        ex("We live in a big city.", "Мы живём в большом городе.", "Біз үлкен қалада тұрамыз."),
      ],
      vocab: [
        v("name", "/neɪm/", "имя", "есім, ат"),
        v("bike", "/baɪk/", "велосипед", "велосипед"),
        v("home", "/həʊm/", "дом (родной), домой", "үй, үйге"),
        v("cat", "/kæt/", "кошка", "мысық"),
        v("pen", "/pen/", "ручка", "қалам"),
        v("bus", "/bʌs/", "автобус", "автобус"),
        v("see", "/siː/", "видеть", "көру"),
        v("moon", "/muːn/", "луна", "ай"),
        v("book", "/bʊk/", "книга", "кітап"),
        v("rain", "/reɪn/", "дождь", "жаңбыр"),
        v("coat", "/kəʊt/", "пальто", "пальто"),
        v("house", "/haʊs/", "дом (здание)", "үй (ғимарат)"),
        v("car", "/kɑː/", "машина", "көлік"),
        v("girl", "/ɡɜːl/", "девочка, девушка", "қыз"),
        v("city", "/ˈsɪti/", "город", "қала"),
      ],
      tasks: [
        ch(K.sounds, rk("Как читается буква a в слове «name»?", "«Name» сөзінде a әрпі қалай оқылады?"), ["/æ/", "/eɪ/", "/ɑː/", "/ʌ/"], "/eɪ/",
          rk("На конце «немая» e — слог открытый, a читается как в алфавите: /eɪ/.", "Соңында «үнсіз» e бар — буын ашық, a әліпбидегідей оқылады: /eɪ/.")),
        ch(K.sounds, rk("В каком слове слог закрытый (краткая гласная)?", "Қай сөзде буын тұйық (қысқа дауысты)?"), ["kite", "note", "hot", "cute"], "hot",
          rk("hot заканчивается на согласную, e нет — гласная краткая /ɒ/.", "hot дауыссызға аяқталады, e жоқ — дауысты қысқа /ɒ/.")),
        mt(K.match, rk("Соедини буквосочетание со звуком", "Әріп тіркесін дыбыспен сәйкестендір"), [["ee", "/iː/ (see)"], ["ai", "/eɪ/ (rain)"], ["oa", "/əʊ/ (boat)"], ["ou", "/aʊ/ (house)"], ["ir", "/ɜː/ (girl)"]],
          rk("Эти сочетания читаются почти всегда одинаково — их стоит выучить.", "Бұл тіркестер әрдайым дерлік бірдей оқылады — оларды жаттап алған жөн.")),
        ch(K.sounds, rk("Как читается c в слове «city»?", "«City» сөзінде c қалай оқылады?"), ["/k/", "/s/", "/tʃ/", "/ʃ/"], "/s/",
          rk("Перед e, i, y буква c читается /s/: city, face, cycle.", "e, i, y алдында c әрпі /s/ болып оқылады: city, face, cycle.")),
        ch(K.right, rk("Какое слово читается с долгим /uː/?", "Қай сөз созылыңқы /uː/ дыбысымен оқылады?"), ["book", "good", "moon", "look"], "moon",
          rk("oo обычно /uː/ (moon, school), но перед k и в good — краткий /ʊ/.", "oo әдетте /uː/ (moon, school), бірақ k алдында және good сөзінде — қысқа /ʊ/.")),
        inp(K.write, rk("Напиши по-английски: «велосипед» (4 буквы)", "Ағылшынша жаз: «велосипед» (4 әріп)"), "bike",
          rk("bike /baɪk/: немая e делает i долгим — /aɪ/.", "bike /baɪk/: үнсіз e i әрпін /aɪ/ етіп оқытады.")),
        inp(K.write, rk("Добавь одну букву, чтобы «hat» стало «ненавидеть»", "«Hat» сөзі «жек көру» болуы үшін бір әріп қос"), "hate",
          rk("hat /hæt/ + e = hate /heɪt/.", "hat /hæt/ + e = hate /heɪt/.")),
        ch(K.sounds, rk("Как читается y в слове «my»?", "«My» сөзінде y қалай оқылады?"), ["/j/", "/i/", "/aɪ/", "/eɪ/"], "/aɪ/",
          rk("В конце коротких слов y читается /aɪ/: my, by, fly.", "Қысқа сөздердің соңында y /aɪ/ болып оқылады: my, by, fly.")),
        ord(K.build, rk("Составь: «Я вижу большой дом.»", "Құра: «Мен үлкен үйді көріп тұрмын.»"), "I see a big house.",
          rk("Прилагательное (big) стоит перед существительным (house).", "Сын есім (big) зат есімнің (house) алдында тұрады.")),
        ch(K.error, rk("Какое слово НЕ подчиняется правилу открытого слога?", "Қай сөз ашық буын ережесіне бағынбайды?"), ["make", "home", "have", "like"], "have",
          rk("have /hæv/ — исключение: читается кратко, несмотря на e.", "have /hæv/ — ерекшелік: e болса да, қысқа оқылады.")),
      ],
      text: {
        en: "Kate is a girl from a big city. She has a cat and a red bike. Every day she rides her bike to the park. Today it is a rainy day, so Kate takes the bus. She puts on her coat and reads a good book on the bus. In the evening she comes home. She sees the moon from her window. Kate likes her home and her quiet life.",
        ru: "Кейт — девушка из большого города. У неё есть кошка и красный велосипед. Каждый день она едет на велосипеде в парк. Сегодня дождливый день, поэтому Кейт едет на автобусе. Она надевает пальто и читает в автобусе хорошую книгу. Вечером она приходит домой. Из окна она видит луну. Кейт любит свой дом и свою спокойную жизнь.",
        kk: "Кейт — үлкен қаладан шыққан қыз. Оның мысығы мен қызыл велосипеді бар. Ол күн сайын паркке велосипедпен барады. Бүгін жаңбырлы күн, сондықтан Кейт автобуспен барады. Ол пальтосын киіп, автобуста жақсы кітап оқиды. Кешке ол үйге келеді. Терезесінен айды көреді. Кейт өз үйін және тыныш өмірін жақсы көреді.",
        questions: [
          ch(K.right, "What colour is Kate's bike?", ["Black", "Red", "White", "Blue"], "Red"),
          ch(K.right, "Why does Kate take the bus today?", ["It is a rainy day", "Her bike is broken", "She is late", "It is cold"], "It is a rainy day"),
          ch(K.right, "What does Kate do on the bus?", ["She sleeps", "She reads a book", "She sings", "She phones her mother"], "She reads a book"),
          ch(K.right, "What does she see from her window?", ["The sun", "The moon", "A car", "A cat"], "The moon"),
        ],
      },
      dialog: [
        d("A", "Can you read this word?", "Ты можешь прочитать это слово?", "Мына сөзді оқи аласың ба?"),
        d("B", "Yes. «Cake».", "Да. «Cake».", "Иә. «Cake»."),
        d("A", "Good. Why is the «a» long?", "Хорошо. Почему «a» долгая?", "Жақсы. «a» неге созылыңқы?"),
        d("B", "Because there is an «e» at the end.", "Потому что на конце есть «e».", "Өйткені соңында «e» бар."),
        d("A", "Right. And this one?", "Верно. А это?", "Дұрыс. Ал мынау ше?"),
        d("B", "«Cat». The «a» is short.", "«Cat». «a» краткая.", "«Cat». «a» қысқа."),
        d("A", "Excellent! You read very well.", "Отлично! Ты очень хорошо читаешь.", "Тамаша! Сен өте жақсы оқисың."),
        d("B", "Thanks! The rules really help.", "Спасибо! Правила правда помогают.", "Рахмет! Ережелер шынымен көмектеседі."),
      ],
      speaking: {
        ru: "Прочитай вслух пары слов: hat — hate, kit — kite, not — note, cut — cute. Затем прочитай: see, tea, rain, day, boat, house, car, girl. Запиши себя на телефон и послушай.",
        kk: "Сөз жұптарын дауыстап оқы: hat — hate, kit — kite, not — note, cut — cute. Содан кейін оқы: see, tea, rain, day, boat, house, car, girl. Өзіңді телефонға жазып алып, тыңдап көр.",
        phrases: ["How do you read this?", "Is the vowel long or short?", "The «e» is silent.", "Can you say it again?", "I read it correctly.", "Let me try."],
      },
      writing: {
        ru: "Выпиши 5 слов с открытым слогом и 5 слов с закрытым слогом. Потом составь из них 3 предложения, например: «Kate has a red bike.»",
        kk: "Ашық буынды 5 сөз және тұйық буынды 5 сөз жаз. Содан кейін солардан 3 сөйлем құра, мысалы: «Kate has a red bike.»",
        minWords: 20,
      },
    },
    {
      id: "A0-numbers", level: "A0", n: 4, cat: "numbers", grammar: null,
      title: { ru: "Числа", kk: "Сандар", en: "Numbers" },
      theory: {
        ru: `<p>Числа нужны каждый день: возраст, телефон, цены, время, номер аудитории.</p>
<p><b>0–12</b> нужно просто выучить: zero, one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve.</p>
<p><b>13–19</b> заканчиваются на <b>-teen</b> (ударение на конце): thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen. Обрати внимание на написание: <b>thir</b>teen, <b>fif</b>teen, eigh<b>teen</b> (одна t).</p>
<p><b>Десятки</b> заканчиваются на <b>-ty</b> (ударение в начале): twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety. Внимание: <b>forty</b> — без u, хотя four с u.</p>
<table><tr><th>-teen</th><th>-ty</th></tr>
<tr><td>thir<b>TEEN</b> (13)</td><td><b>THIR</b>ty (30)</td></tr>
<tr><td>fif<b>TEEN</b> (15)</td><td><b>FIF</b>ty (50)</td></tr>
<tr><td>eigh<b>TEEN</b> (18)</td><td><b>EIGH</b>ty (80)</td></tr></table>
<p><b>Составные числа</b> пишутся через дефис: 21 — twenty-one, 45 — forty-five, 99 — ninety-nine.</p>
<p><b>Сотни и тысячи</b>: 100 — one hundred, 250 — two hundred and fifty, 1 000 — one thousand. Слова hundred и thousand <b>не получают -s</b> после числа: five hundred (не «five hundreds»).</p>
<p><b>Телефон</b> называют по одной цифре: 8 701 — eight seven oh one. Ноль в номерах часто звучит как <b>oh</b>.</p>
<p><b>Возраст</b>: I am eighteen (years old). Не говори «I have 18 years» — это ошибка.</p>`,
        kk: `<p>Сандар күнде керек: жас, телефон, баға, уақыт, аудитория нөмірі.</p>
<p><b>0–12</b> сандарын жай жаттап алу керек: zero, one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve.</p>
<p><b>13–19</b> сандары <b>-teen</b> жұрнағымен аяқталады (екпін соңында): thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen. Жазылуына назар аудар: <b>thir</b>teen, <b>fif</b>teen, eigh<b>teen</b> (бір t).</p>
<p><b>Ондықтар</b> <b>-ty</b> жұрнағымен аяқталады (екпін басында): twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety. Назар аудар: four сөзінде u бар, бірақ <b>forty</b> — u-сыз.</p>
<table><tr><th>-teen</th><th>-ty</th></tr>
<tr><td>thir<b>TEEN</b> (13)</td><td><b>THIR</b>ty (30)</td></tr>
<tr><td>fif<b>TEEN</b> (15)</td><td><b>FIF</b>ty (50)</td></tr>
<tr><td>eigh<b>TEEN</b> (18)</td><td><b>EIGH</b>ty (80)</td></tr></table>
<p><b>Құрама сандар</b> сызықша арқылы жазылады: 21 — twenty-one, 45 — forty-five, 99 — ninety-nine.</p>
<p><b>Жүздіктер мен мыңдықтар</b>: 100 — one hundred, 250 — two hundred and fifty, 1 000 — one thousand. Саннан кейін hundred және thousand сөздеріне <b>-s жалғанбайды</b>: five hundred («five hundreds» емес).</p>
<p><b>Телефон нөмірі</b> цифрлап айтылады: 8 701 — eight seven oh one. Нөмірлердегі нөл көбіне <b>oh</b> деп айтылады.</p>
<p><b>Жас</b>: I am eighteen (years old). «I have 18 years» деу — қате.</p>`,
      },
      examples: [
        ex("I am eighteen years old.", "Мне восемнадцать лет.", "Менің жасым он сегізде."),
        ex("My phone number is eight seven oh one, five five two.", "Мой номер телефона: восемь семь ноль один, пять пять два.", "Менің телефон нөмірім: сегіз жеті нөл бір, бес бес екі."),
        ex("There are twenty students in our group.", "В нашей группе двадцать студентов.", "Біздің топта жиырма студент бар."),
        ex("The coffee is nine hundred tenge.", "Кофе стоит девятьсот тенге.", "Кофе тоғыз жүз теңге тұрады."),
        ex("Our classroom is number forty-five.", "Наша аудитория — номер сорок пять.", "Біздің аудитория — қырық бесінші нөмір."),
        ex("How old are you? — I'm nineteen.", "Сколько тебе лет? — Мне девятнадцать.", "Жасың нешеде? — Он тоғызда."),
        ex("I have two sisters and one brother.", "У меня две сестры и один брат.", "Менің екі әпкем (сіңлім) және бір ағам (інім) бар."),
      ],
      vocab: [
        v("zero", "/ˈzɪərəʊ/", "ноль", "нөл"),
        v("one", "/wʌn/", "один", "бір"),
        v("two", "/tuː/", "два", "екі"),
        v("three", "/θriː/", "три", "үш"),
        v("eight", "/eɪt/", "восемь", "сегіз"),
        v("eleven", "/ɪˈlevn/", "одиннадцать", "он бір"),
        v("twelve", "/twelv/", "двенадцать", "он екі"),
        v("thirteen", "/ˌθɜːˈtiːn/", "тринадцать", "он үш"),
        v("fifteen", "/ˌfɪfˈtiːn/", "пятнадцать", "он бес"),
        v("twenty", "/ˈtwenti/", "двадцать", "жиырма"),
        v("thirty", "/ˈθɜːti/", "тридцать", "отыз"),
        v("forty", "/ˈfɔːti/", "сорок", "қырық"),
        v("fifty", "/ˈfɪfti/", "пятьдесят", "елу"),
        v("hundred", "/ˈhʌndrəd/", "сто", "жүз"),
        v("thousand", "/ˈθaʊznd/", "тысяча", "мың"),
        v("number", "/ˈnʌmbə/", "число, номер", "сан, нөмір"),
      ],
      tasks: [
        ch(K.choose, rk("Выбери: 15", "Таңда: 15"), ["fifty", "fifteen", "five", "fiveteen"], "fifteen",
          rk("15 — fifteen (не fiveteen). 50 — fifty.", "15 — fifteen (fiveteen емес). 50 — fifty.")),
        inp(K.write, rk("Напиши словами: 40", "Сөзбен жаз: 40"), ["forty"],
          rk("Сорок пишется forty — без буквы u, хотя four с u.", "Қырық — forty, u әрпінсіз жазылады, ал four сөзінде u бар.")),
        mt(K.match, MQ, [["twelve", "двенадцать"], ["twenty", "двадцать"], ["thirteen", "тринадцать"], ["thirty", "тридцать"], ["eighty", "восемьдесят"]],
          rk("-teen = 13–19, -ty = десятки.", "-teen = 13–19, -ty = ондықтар.")),
        inp(K.write, rk("Напиши словами: 21", "Сөзбен жаз: 21"), ["twenty-one", "twenty one"],
          rk("Составные числа пишутся через дефис: twenty-one.", "Құрама сандар сызықшамен жазылады: twenty-one.")),
        ch(K.error, rk("Найди правильное предложение", "Дұрыс сөйлемді тап"), ["I have eighteen years.", "I am eighteen years old.", "I am eighteen years.", "My years are eighteen."], "I am eighteen years old.",
          rk("Возраст передаётся через to be: I am 18 / I am 18 years old.", "Жас to be арқылы беріледі: I am 18 / I am 18 years old.")),
        ch(K.right, "300 = ?", ["three hundreds", "three hundred", "thirty hundred", "three thousand"], "three hundred",
          rk("После числа hundred не получает -s: three hundred.", "Саннан кейін hundred сөзіне -s жалғанбайды: three hundred.")),
        ch(K.right, "seven + five = ?", ["eleven", "twelve", "thirteen", "fifteen"], "twelve",
          rk("7 + 5 = 12, twelve.", "7 + 5 = 12, twelve.")),
        ord(K.build, rk("Составь: «Мне девятнадцать лет.»", "Құра: «Менің жасым он тоғызда.»"), "I am nineteen years old.",
          rk("Схема: I am + число + years old.", "Үлгі: I am + сан + years old.")),
        ch(K.dialog, "— How old are you? — …", ["I'm fine.", "I'm twenty.", "I have twenty.", "It's twenty o'clock."], "I'm twenty.",
          rk("How old…? — вопрос о возрасте. Ответ: I'm + число.", "How old…? — жас туралы сұрақ. Жауап: I'm + сан.")),
        inp(K.gap, "There are ___ days in a week. (7)", ["seven"],
          rk("В неделе семь дней — seven.", "Аптада жеті күн бар — seven.")),
      ],
      text: {
        en: "My name is Aigerim. I am nineteen years old. I live in Almaty and study at university. There are twenty-two students in my group: eighteen girls and four boys. Our classroom is number one hundred and five. I have two brothers. One is twelve and the other is fifteen. My phone number is eight seven oh seven, three four one, two nine nine. Coffee at our university costs six hundred tenge.",
        ru: "Меня зовут Айгерим. Мне девятнадцать лет. Я живу в Алматы и учусь в университете. В моей группе двадцать два студента: восемнадцать девушек и четыре парня. Наша аудитория — номер сто пять. У меня два брата. Одному двенадцать, а другому пятнадцать. Мой номер телефона: восемь семь ноль семь, три четыре один, два девять девять. Кофе в нашем университете стоит шестьсот тенге.",
        kk: "Менің атым Әйгерім. Жасым он тоғызда. Мен Алматыда тұрамын және университетте оқимын. Менің тобымда жиырма екі студент бар: он сегіз қыз және төрт ұл. Біздің аудиторияның нөмірі — жүз бес. Менің екі інім бар. Біреуі он екіде, екіншісі он бесте. Менің телефон нөмірім: сегіз жеті нөл жеті, үш төрт бір, екі тоғыз тоғыз. Біздің университетте кофе алты жүз теңге тұрады.",
        questions: [
          ch(K.right, "How old is Aigerim?", ["Nine", "Nineteen", "Ninety", "Twelve"], "Nineteen"),
          ch(K.right, "How many girls are in her group?", ["Four", "Eighteen", "Twenty-two", "Twelve"], "Eighteen"),
          ch(K.right, "What is the classroom number?", ["105", "150", "115", "15"], "105"),
          ch(K.right, "How much is coffee at the university?", ["600 tenge", "160 tenge", "6000 tenge", "60 tenge"], "600 tenge"),
        ],
      },
      dialog: [
        d("A", "Hi! How old are you?", "Привет! Сколько тебе лет?", "Сәлем! Жасың нешеде?"),
        d("B", "I'm eighteen. And you?", "Мне восемнадцать. А тебе?", "Он сегізде. Ал сен ше?"),
        d("A", "I'm nineteen. What's your phone number?", "Мне девятнадцать. Какой у тебя номер телефона?", "Он тоғызда. Телефон нөмірің қандай?"),
        d("B", "It's eight seven seven five, two oh one, four four six.", "Восемь семь семь пять, два ноль один, четыре четыре шесть.", "Сегіз жеті жеті бес, екі нөл бір, төрт төрт алты."),
        d("A", "Sorry, two oh one or two one oh?", "Извини, два ноль один или два один ноль?", "Кешір, екі нөл бір ме, әлде екі бір нөл ме?"),
        d("B", "Two oh one.", "Два ноль один.", "Екі нөл бір."),
        d("A", "Thanks! See you in room forty-three.", "Спасибо! Увидимся в аудитории сорок три.", "Рахмет! Қырық үшінші аудиторияда көрісеміз."),
        d("B", "See you!", "Увидимся!", "Көріскенше!"),
      ],
      speaking: {
        ru: "Посчитай вслух от 1 до 20, затем десятками до 100. Назови свой возраст, номер телефона, номер дома и сколько человек в твоей семье.",
        kk: "1-ден 20-ға дейін, содан кейін ондықпен 100-ге дейін дауыстап сана. Жасыңды, телефон нөміріңді, үй нөміріңді және отбасыңда неше адам бар екенін айт.",
        phrases: ["I am … years old.", "My phone number is …", "How much is it?", "It's … tenge.", "There are … people in my family.", "Can you repeat the number, please?"],
      },
      writing: {
        ru: "Напиши о себе с числами: возраст, сколько человек в семье, номер группы или аудитории, сколько стоят твои любимые вещи (кофе, телефон). Числа пиши словами.",
        kk: "Өзің туралы сандармен жаз: жасың, отбасыңда неше адам бар, тобыңның немесе аудиторияның нөмірі, сүйікті заттарыңның бағасы (кофе, телефон). Сандарды сөзбен жаз.",
        minWords: 25,
      },
    },
    {
      id: "A0-colors", level: "A0", n: 5, cat: "colors", grammar: null,
      title: { ru: "Цвета", kk: "Түстер", en: "Colours" },
      theory: {
        ru: `<p>Цвета в английском — это прилагательные. Главное правило: <b>прилагательное стоит перед существительным</b> и <b>не меняется</b> по роду и числу.</p>
<ul><li>a <b>red</b> dress — красное платье</li>
<li>a <b>red</b> bag — красная сумка</li>
<li><b>red</b> shoes — красные туфли</li></ul>
<p>В русском языке «красный, красная, красное, красные», а в английском всегда одно слово — <b>red</b>.</p>
<p><b>Основные цвета</b>: red (красный), orange (оранжевый), yellow (жёлтый), green (зелёный), blue (синий, голубой), purple (фиолетовый), pink (розовый), brown (коричневый), black (чёрный), white (белый), grey (серый). В американском варианте — <b>gray</b>.</p>
<p><b>Оттенки</b>: <b>light</b> — светлый, <b>dark</b> — тёмный: light blue (голубой), dark green (тёмно-зелёный). Также полезны: beige (бежевый), gold (золотой), silver (серебряный).</p>
<p><b>Как спросить о цвете</b>:</p>
<ul><li><b>What colour is your bag?</b> — Какого цвета твоя сумка? — <b>It's pink.</b></li>
<li><b>What colour are your eyes?</b> — Какого цвета у тебя глаза? — <b>They're brown.</b></li>
<li><b>What's your favourite colour?</b> — Какой твой любимый цвет?</li></ul>
<p>После глагола to be цвет стоит сам по себе: <b>The sky is blue.</b> (Небо голубое.)</p>
<p>Написание: британское <b>colour</b>, американское <b>color</b> — оба варианта правильные.</p>`,
        kk: `<p>Ағылшын тілінде түстер — сын есімдер. Басты ереже: <b>сын есім зат есімнің алдында тұрады</b> және <b>өзгермейді</b>.</p>
<ul><li>a <b>red</b> dress — қызыл көйлек</li>
<li>a <b>red</b> bag — қызыл сөмке</li>
<li><b>red</b> shoes — қызыл туфлилер</li></ul>
<p>Қазақ тіліндегідей, ағылшын тілінде де сын есім көптік жалғау алмайды: red shoes («reds shoes» емес).</p>
<p><b>Негізгі түстер</b>: red (қызыл), orange (қызғылт сары), yellow (сары), green (жасыл), blue (көк), purple (күлгін), pink (қызғылт), brown (қоңыр), black (қара), white (ақ), grey (сұр). Американ нұсқасында — <b>gray</b>.</p>
<p><b>Реңктер</b>: <b>light</b> — ашық, <b>dark</b> — қою: light blue (ашық көк), dark green (қою жасыл). Сондай-ақ пайдалы: beige (беж), gold (алтын түсті), silver (күміс түсті).</p>
<p><b>Түс туралы қалай сұрауға болады</b>:</p>
<ul><li><b>What colour is your bag?</b> — Сөмкең қандай түсті? — <b>It's pink.</b></li>
<li><b>What colour are your eyes?</b> — Көздерің қандай түсті? — <b>They're brown.</b></li>
<li><b>What's your favourite colour?</b> — Сүйікті түсің қандай?</li></ul>
<p>to be етістігінен кейін түс жеке тұрады: <b>The sky is blue.</b> (Аспан көк.)</p>
<p>Жазылуы: британдық <b>colour</b>, американдық <b>color</b> — екеуі де дұрыс.</p>`,
      },
      examples: [
        ex("My favourite colour is pink.", "Мой любимый цвет — розовый.", "Менің сүйікті түсім — қызғылт."),
        ex("She has a black bag and white shoes.", "У неё чёрная сумка и белые туфли.", "Оның қара сөмкесі және ақ туфлиі бар."),
        ex("What colour is your dress? — It's light blue.", "Какого цвета твоё платье? — Голубое.", "Көйлегің қандай түсті? — Ашық көк."),
        ex("The sky is blue and the grass is green.", "Небо голубое, а трава зелёная.", "Аспан көк, ал шөп жасыл."),
        ex("My eyes are brown.", "У меня карие глаза.", "Менің көзім қоңыр."),
        ex("I like dark red lipstick.", "Мне нравится тёмно-красная помада.", "Маған қою қызыл ерін далабы ұнайды."),
        ex("Bananas are yellow.", "Бананы жёлтые.", "Банандар сары болады."),
      ],
      vocab: [
        v("red", "/red/", "красный", "қызыл"),
        v("orange", "/ˈɒrɪndʒ/", "оранжевый; апельсин", "қызғылт сары; апельсин"),
        v("yellow", "/ˈjeləʊ/", "жёлтый", "сары"),
        v("green", "/ɡriːn/", "зелёный", "жасыл"),
        v("blue", "/bluː/", "синий, голубой", "көк"),
        v("purple", "/ˈpɜːpl/", "фиолетовый", "күлгін"),
        v("pink", "/pɪŋk/", "розовый", "қызғылт"),
        v("brown", "/braʊn/", "коричневый; карий", "қоңыр"),
        v("black", "/blæk/", "чёрный", "қара"),
        v("white", "/waɪt/", "белый", "ақ"),
        v("grey", "/ɡreɪ/", "серый", "сұр"),
        v("beige", "/beɪʒ/", "бежевый", "беж түсті"),
        v("light", "/laɪt/", "светлый", "ашық (түс)"),
        v("dark", "/dɑːk/", "тёмный", "қою, қараңғы"),
        v("colour", "/ˈkʌlə/", "цвет", "түс"),
      ],
      tasks: [
        ch(K.choose, rk("Выбери перевод: «розовый»", "Аудармасын таңда: «қызғылт»"), ["purple", "pink", "red", "orange"], "pink",
          rk("pink — розовый, purple — фиолетовый.", "pink — қызғылт, purple — күлгін.")),
        mt(K.match, MQ, [["yellow", "жёлтый"], ["green", "зелёный"], ["brown", "коричневый"], ["grey", "серый"], ["white", "белый"]],
          rk("Основные цвета стоит знать наизусть.", "Негізгі түстерді жатқа білген жөн.")),
        inp(K.write, rk("Напиши по-английски: «чёрный»", "Ағылшынша жаз: «қара»"), "black",
          rk("black /blæk/ — чёрный. ck читается как /k/.", "black /blæk/ — қара. ck /k/ болып оқылады.")),
        ch(K.error, rk("Найди правильный вариант", "Дұрыс нұсқаны тап"), ["a dress red", "a red dress", "a reds dress", "red a dress"], "a red dress",
          rk("Прилагательное стоит перед существительным: a red dress.", "Сын есім зат есімнің алдында тұрады: a red dress.")),
        ch(K.error, rk("Найди правильный вариант", "Дұрыс нұсқаны тап"), ["blues shoes", "shoes blue", "blue shoes", "blue shoe's"], "blue shoes",
          rk("Прилагательное не получает -s во множественном числе: blue shoes.", "Сын есім көпше түрде -s алмайды: blue shoes.")),
        ord(K.build, rk("Составь: «Какого цвета твоя сумка?»", "Құра: «Сөмкең қандай түсті?»"), "What colour is your bag?",
          rk("What colour is…? — Какого цвета…?", "What colour is…? — …қандай түсті?")),
        ch(K.ant, rk("Выбери противоположность: «light» (светлый)", "Қарама-қарсы мағынасын таңда: «light» (ашық)"), ["dark", "white", "pink", "bright"], "dark",
          rk("light blue — голубой, dark blue — тёмно-синий.", "light blue — ашық көк, dark blue — қою көк.")),
        ch(K.gap, "Snow is ___ .", ["black", "white", "green", "purple"], "white",
          rk("Снег белый — white.", "Қар ақ болады — white."), "Snow is white."),
        inp(K.write, rk("Переведи: «зелёная трава»", "Аудар: «жасыл шөп»"), ["green grass", "the green grass"],
          rk("Сначала цвет, потом предмет: green grass.", "Алдымен түс, содан кейін зат: green grass.")),
        ch(K.dialog, "— What's your favourite colour? — …", ["It's purple.", "It's Monday.", "I'm twenty.", "Yes, it is."], "It's purple.",
          rk("Ответ о цвете: It's + цвет.", "Түс туралы жауап: It's + түс.")),
      ],
      text: {
        en: "Dana loves colours. Her favourite colour is pink. She has a pink phone, a pink bag and pink earrings. Her room is white and light grey, with a big green plant near the window. Today Dana is wearing a beige coat, a black dress and white trainers. Her best friend Saule likes dark colours: black, dark blue and purple. They are different, but they are good friends.",
        ru: "Дана любит цвета. Её любимый цвет — розовый. У неё розовый телефон, розовая сумка и розовые серёжки. Её комната белая и светло-серая, у окна стоит большое зелёное растение. Сегодня на Дане бежевое пальто, чёрное платье и белые кроссовки. Её лучшая подруга Сауле любит тёмные цвета: чёрный, тёмно-синий и фиолетовый. Они разные, но они хорошие подруги.",
        kk: "Дана түстерді жақсы көреді. Оның сүйікті түсі — қызғылт. Оның қызғылт телефоны, қызғылт сөмкесі және қызғылт сырғалары бар. Оның бөлмесі ақ және ашық сұр түсті, терезенің жанында үлкен жасыл гүл тұр. Бүгін Дана беж пальто, қара көйлек және ақ кроссовка киген. Оның ең жақын құрбысы Сәуле қою түстерді ұнатады: қара, қою көк және күлгін. Олар әртүрлі, бірақ жақсы құрбылар.",
        questions: [
          ch(K.right, "What is Dana's favourite colour?", ["Purple", "Pink", "Black", "Green"], "Pink"),
          ch(K.right, "What colour is the plant?", ["Green", "Grey", "White", "Pink"], "Green"),
          ch(K.right, "What colour is Dana's coat today?", ["Black", "Beige", "White", "Blue"], "Beige"),
          ch(K.right, "What colours does Saule like?", ["Light colours", "Dark colours", "Only pink", "Yellow and orange"], "Dark colours"),
        ],
      },
      dialog: [
        d("A", "I love your bag! What colour is it?", "Мне очень нравится твоя сумка! Какого она цвета?", "Сөмкең керемет екен! Ол қандай түсті?"),
        d("B", "Thanks! It's dark green.", "Спасибо! Тёмно-зелёная.", "Рахмет! Қою жасыл."),
        d("A", "Is green your favourite colour?", "Зелёный — твой любимый цвет?", "Жасыл — сенің сүйікті түсің бе?"),
        d("B", "No, my favourite colour is blue. And yours?", "Нет, мой любимый цвет — синий. А твой?", "Жоқ, менің сүйікті түсім — көк. Ал сенікі ше?"),
        d("A", "Pink, of course!", "Розовый, конечно!", "Қызғылт, әрине!"),
        d("B", "Your shoes are pink too.", "Твои туфли тоже розовые.", "Туфлиің де қызғылт екен."),
        d("A", "Yes, and my phone is light pink.", "Да, а мой телефон светло-розовый.", "Иә, ал телефоным ашық қызғылт."),
        d("B", "You really love pink!", "Ты правда обожаешь розовый!", "Сен қызғылтты шынымен жақсы көреді екенсің!"),
      ],
      speaking: {
        ru: "Опиши вслух, во что ты сегодня одета и какого цвета твои вещи: сумка, телефон, обувь. Назови свой любимый цвет и объясни, почему он тебе нравится.",
        kk: "Бүгін не киіп жүргеніңді және заттарыңның түсін дауыстап сипатта: сөмке, телефон, аяқ киім. Сүйікті түсіңді атап, оның саған неге ұнайтынын айт.",
        phrases: ["My favourite colour is …", "What colour is it?", "It's light blue.", "I'm wearing a black dress.", "I like dark colours.", "My eyes are brown."],
      },
      writing: {
        ru: "Опиши свою комнату или свой любимый образ (одежду): какие предметы и какого они цвета. Используй light и dark.",
        kk: "Бөлмеңді немесе сүйікті киім үлгіңді сипатта: қандай заттар бар және олар қандай түсті. light және dark сөздерін қолдан.",
        minWords: 25,
      },
    },
    {
      id: "A0-pronouns", level: "A0", n: 6, cat: "pronouns", grammar: "pronouns",
      title: { ru: "Местоимения", kk: "Есімдіктер", en: "Pronouns" },
      theory: {
        ru: `<p><b>Личные местоимения</b> заменяют имя человека или предмета. В английском у них две основные формы: <b>подлежащее</b> (кто делает действие) и <b>объект</b> (кого, кому). Ещё есть <b>притяжательные</b> слова (чей).</p>
<table><tr><th>Кто?</th><th>Кого? Кому?</th><th>Чей?</th></tr>
<tr><td>I — я</td><td>me — меня, мне</td><td>my — мой</td></tr>
<tr><td>you — ты, вы</td><td>you — тебя, вас</td><td>your — твой, ваш</td></tr>
<tr><td>he — он</td><td>him — его, ему</td><td>his — его</td></tr>
<tr><td>she — она</td><td>her — её, ей</td><td>her — её</td></tr>
<tr><td>it — он, она, оно (предмет, животное)</td><td>it</td><td>its — его, её</td></tr>
<tr><td>we — мы</td><td>us — нас, нам</td><td>our — наш</td></tr>
<tr><td>they — они</td><td>them — их, им</td><td>their — их</td></tr></table>
<p>Важно запомнить:</p>
<ul><li><b>I</b> всегда пишется с заглавной буквы, даже в середине предложения.</li>
<li><b>You</b> — и «ты», и «вы». Отдельной вежливой формы нет.</li>
<li><b>He / she</b> — только о людях. О предметах и животных говорят <b>it</b>: The book is new. <b>It</b> is interesting.</li>
<li>После глагола и предлога ставится форма объекта: Help <b>me</b>. I love <b>them</b>. This is for <b>her</b>.</li>
<li><b>Its</b> (чей) и <b>it's</b> (= it is) — разные слова.</li></ul>
<p>В казахском языке «он» и «она» — одно слово «ол». В английском нужно выбирать: <b>he</b> — мужчина, <b>she</b> — женщина. Это частая ошибка.</p>`,
        kk: `<p><b>Жіктеу есімдіктері</b> адамның немесе заттың атын алмастырады. Ағылшын тілінде олардың екі негізгі түрі бар: <b>бастауыш</b> (кім істейді) және <b>толықтауыш</b> (кімді, кімге). Сондай-ақ <b>тәуелдік</b> сөздер (кімнің) бар.</p>
<table><tr><th>Кім?</th><th>Кімді? Кімге?</th><th>Кімнің?</th></tr>
<tr><td>I — мен</td><td>me — мені, маған</td><td>my — менің</td></tr>
<tr><td>you — сен, сіз, сендер</td><td>you — сені, сізді</td><td>your — сенің, сіздің</td></tr>
<tr><td>he — ол (ер адам)</td><td>him — оны, оған</td><td>his — оның</td></tr>
<tr><td>she — ол (әйел адам)</td><td>her — оны, оған</td><td>her — оның</td></tr>
<tr><td>it — ол (зат, жануар)</td><td>it</td><td>its — оның</td></tr>
<tr><td>we — біз</td><td>us — бізді, бізге</td><td>our — біздің</td></tr>
<tr><td>they — олар</td><td>them — оларды, оларға</td><td>their — олардың</td></tr></table>
<p>Есте сақта:</p>
<ul><li><b>I</b> сөйлемнің ортасында да әрдайым бас әріппен жазылады.</li>
<li><b>You</b> — «сен» де, «сіз» де, «сендер» де. Жеке сыпайы түрі жоқ.</li>
<li><b>He / she</b> — тек адамдар туралы. Заттар мен жануарлар туралы <b>it</b> қолданылады: The book is new. <b>It</b> is interesting.</li>
<li>Етістік пен предлогтан кейін толықтауыш түрі қойылады: Help <b>me</b>. I love <b>them</b>. This is for <b>her</b>.</li>
<li><b>Its</b> (оның) және <b>it's</b> (= it is) — әртүрлі сөздер.</li></ul>
<p>Қазақ тілінде «ол» бір ғана сөз. Ағылшын тілінде таңдау керек: <b>he</b> — ер адам, <b>she</b> — әйел адам. Бұл — жиі кездесетін қате.</p>`,
      },
      examples: [
        ex("I am a student. My name is Zhanna.", "Я студентка. Меня зовут Жанна.", "Мен студентпін. Менің атым Жанна."),
        ex("He is my brother. His name is Arman.", "Он мой брат. Его зовут Арман.", "Ол — менің ағам. Оның аты — Арман."),
        ex("She is my friend. I like her very much.", "Она моя подруга. Она мне очень нравится.", "Ол — менің құрбым. Ол маған қатты ұнайды."),
        ex("We are from Kazakhstan. Our city is Astana.", "Мы из Казахстана. Наш город — Астана.", "Біз Қазақстаннанбыз. Біздің қаламыз — Астана."),
        ex("They are my parents. I love them.", "Это мои родители. Я их люблю.", "Олар — менің ата-анам. Мен оларды жақсы көремін."),
        ex("This is my cat. Its name is Bars.", "Это моя кошка. Её зовут Барс.", "Бұл — менің мысығым. Оның аты — Барс."),
        ex("Can you help me, please?", "Ты можешь мне помочь, пожалуйста?", "Маған көмектесе аласың ба?"),
      ],
      vocab: [
        v("I", "/aɪ/", "я", "мен"),
        v("you", "/juː/", "ты, вы", "сен, сіз, сендер"),
        v("he", "/hiː/", "он", "ол (ер адам)"),
        v("she", "/ʃiː/", "она", "ол (әйел адам)"),
        v("it", "/ɪt/", "он, она, оно (о предмете)", "ол (зат, жануар)"),
        v("we", "/wiː/", "мы", "біз"),
        v("they", "/ðeɪ/", "они", "олар"),
        v("me", "/miː/", "меня, мне", "мені, маған"),
        v("him", "/hɪm/", "его, ему", "оны, оған (ер адам)"),
        v("her", "/hɜː/", "её, ей; её (чей)", "оны, оған; оның (әйел адам)"),
        v("us", "/ʌs/", "нас, нам", "бізді, бізге"),
        v("them", "/ðem/", "их, им", "оларды, оларға"),
        v("my", "/maɪ/", "мой", "менің"),
        v("your", "/jɔː/", "твой, ваш", "сенің, сіздің"),
        v("our", "/ˈaʊə/", "наш", "біздің"),
        v("their", "/ðeə/", "их", "олардың"),
      ],
      tasks: [
        ch(K.gap, "Aliya is my friend. ___ is a student.", ["He", "She", "It", "They"], "She",
          rk("Алия — девушка, поэтому she.", "Әлия — қыз, сондықтан she."), "She is a student."),
        ch(K.gap, "This is my phone. ___ is new.", ["He", "She", "It", "We"], "It",
          rk("О предметах говорят it.", "Заттар туралы it қолданылады.")),
        ch(K.gap, "Arman and I are friends. ___ study together.", ["They", "We", "You", "He"], "We",
          rk("«Арман и я» = мы — we.", "«Арман және мен» = біз — we.")),
        ch(K.gap, "I love my parents. I call ___ every day.", ["they", "their", "them", "us"], "them",
          rk("После глагола нужна форма объекта: them (им).", "Етістіктен кейін толықтауыш түрі керек: them (оларға).")),
        mt(K.match, MQ, [["he", "он"], ["she", "она"], ["we", "мы"], ["they", "они"], ["us", "нас, нам"], ["their", "их (чей)"]],
          rk("Различай «кто» (they) и «чей» (their).", "«Кім» (they) мен «кімнің» (their) сөздерін ажырат.")),
        ch(K.error, rk("Найди правильное предложение", "Дұрыс сөйлемді тап"), ["Me am a student.", "I is a student.", "I am a student.", "My am a student."], "I am a student.",
          rk("Подлежащее — I (не me, my), а с I используется am.", "Бастауыш — I (me, my емес), ал I-мен am қолданылады.")),
        inp(K.write, rk("Переведи: «Помоги мне.»", "Аудар: «Маған көмектес.»"), ["Help me", "Help me please", "Please help me"],
          rk("После глагола help — me (не I).", "help етістігінен кейін — me (I емес).")),
        ch(K.gap, "This is Daniyar. ___ sister is a doctor.", ["He", "Him", "His", "Her"], "His",
          rk("Чья сестра? Данияра — his (его).", "Кімнің әпкесі? Даниярдың — his (оның).")),
        ord(K.build, rk("Составь: «Наш учитель очень добрый.»", "Құра: «Біздің мұғаліміміз өте мейірімді.»"), "Our teacher is very kind.",
          rk("Our (наш) стоит перед существительным.", "Our (біздің) зат есімнің алдында тұрады.")),
        ch(K.error, rk("Где ошибка?", "Қате қайда?"), ["My brother is tall. She is a student.", "My sister is tall. She is a student.", "My brother is tall. He is a student.", "My friends are tall. They are students."], "My brother is tall. She is a student.",
          rk("Брат — мужчина, значит he, а не she. Это типичная ошибка, ведь в казахском и он, и она — «ол».", "Аға — ер адам, сондықтан she емес, he. Бұл жиі кездесетін қате, өйткені қазақ тілінде екеуі де — «ол».")),
      ],
      text: {
        en: "Hello! I am Zhanna. I am eighteen and I live in Shymkent with my family. My father is a driver. He is very funny. My mother is a nurse. She works at a hospital. I have a little brother. His name is Alikhan. We have a cat too. Its name is Mysyq. My best friends are Asel and Togzhan. They study with me. I love them very much.",
        ru: "Привет! Я Жанна. Мне восемнадцать, и я живу в Шымкенте со своей семьёй. Мой папа — водитель. Он очень весёлый. Моя мама — медсестра. Она работает в больнице. У меня есть младший брат. Его зовут Алихан. У нас есть ещё кошка. Её зовут Мысык. Мои лучшие подруги — Асель и Тогжан. Они учатся со мной. Я их очень люблю.",
        kk: "Сәлем! Мен — Жанна. Он сегіз жастамын және Шымкентте отбасыммен бірге тұрамын. Әкем — жүргізуші. Ол өте көңілді. Анам — мейірбике. Ол ауруханада жұмыс істейді. Менің інім бар. Оның аты — Әлихан. Бізде мысық та бар. Оның аты — Мысық. Менің ең жақын құрбыларым — Әсел мен Тоғжан. Олар менімен бірге оқиды. Мен оларды қатты жақсы көремін.",
        questions: [
          ch(K.right, "Where does Zhanna live?", ["In Almaty", "In Shymkent", "In Astana", "In London"], "In Shymkent"),
          ch(K.right, "What does her mother do?", ["She is a driver", "She is a nurse", "She is a teacher", "She is a student"], "She is a nurse"),
          ch(K.right, "Who is Alikhan?", ["Her father", "Her brother", "Her cat", "Her friend"], "Her brother"),
          ch(K.right, "Who studies with Zhanna?", ["Her mother", "Asel and Togzhan", "Alikhan", "Her father"], "Asel and Togzhan"),
        ],
      },
      dialog: [
        d("A", "Who is that girl?", "Кто та девушка?", "Анау қыз кім?"),
        d("B", "She is my classmate. Her name is Kamila.", "Она моя одногруппница. Её зовут Камила.", "Ол — менің курстасым. Оның аты — Камила."),
        d("A", "And who is the boy next to her?", "А кто парень рядом с ней?", "Ал оның қасындағы жігіт кім?"),
        d("B", "He is her brother, Timur.", "Это её брат, Тимур.", "Ол — оның ағасы, Тимур."),
        d("A", "Are they from Almaty?", "Они из Алматы?", "Олар Алматыдан ба?"),
        d("B", "No, they are from Karaganda.", "Нет, они из Караганды.", "Жоқ, олар Қарағандыдан."),
        d("A", "Let's say hello to them.", "Давай поздороваемся с ними.", "Олармен амандасайық."),
        d("B", "Good idea!", "Хорошая идея!", "Жақсы ой!"),
      ],
      speaking: {
        ru: "Покажи фото семьи или друзей (или представь его) и расскажи о каждом человеке, используя he, she, they и his, her, their.",
        kk: "Отбасыңның немесе достарыңның суретін көрсетіп (немесе елестетіп), әр адам туралы he, she, they және his, her, their сөздерін қолданып айтып бер.",
        phrases: ["This is my friend.", "She is a student.", "He is my brother.", "Their names are …", "I love them.", "We are from Kazakhstan."],
      },
      writing: {
        ru: "Напиши 6–8 предложений о своей семье или подругах. В каждом предложении используй хотя бы одно местоимение (he, she, they, his, her, their, we, our).",
        kk: "Отбасың немесе құрбыларың туралы 6–8 сөйлем жаз. Әр сөйлемде кемінде бір есімдік қолдан (he, she, they, his, her, their, we, our).",
        minWords: 30,
      },
    },
    {
      id: "A0-greetings", level: "A0", n: 7, cat: "greetings", grammar: null,
      title: { ru: "Приветствия", kk: "Амандасу", en: "Greetings" },
      theory: {
        ru: `<p>Приветствия бывают <b>нейтральными</b>, <b>дружескими</b> и <b>официальными</b>. Выбор зависит от того, с кем ты говоришь.</p>
<table><tr><th>Ситуация</th><th>Поздороваться</th><th>Попрощаться</th></tr>
<tr><td>С друзьями</td><td>Hi! Hey! Hiya!</td><td>Bye! See you! See you later!</td></tr>
<tr><td>Нейтрально</td><td>Hello!</td><td>Goodbye! Have a nice day!</td></tr>
<tr><td>Официально</td><td>Good morning / afternoon / evening.</td><td>Goodbye. Have a good evening.</td></tr></table>
<p><b>Время суток</b>: Good morning — до 12:00, Good afternoon — с 12:00 до 17–18:00, Good evening — вечером. <b>Good night</b> — это не приветствие, а пожелание «спокойной ночи» перед сном или при прощании поздно вечером.</p>
<p><b>Как дела?</b></p>
<ul><li><b>How are you?</b> — I'm fine, thanks. And you? / I'm good. / Not bad.</li>
<li>Неформально: <b>How's it going?</b> / <b>What's up?</b> — Not much. / All good.</li></ul>
<p>Вопрос How are you? — часто просто форма вежливости. Не нужно рассказывать все проблемы, достаточно короткого ответа.</p>
<p><b>Вежливые слова</b>: please (пожалуйста, при просьбе), thank you / thanks (спасибо), you're welcome (пожалуйста, в ответ на спасибо), sorry (извини), excuse me (простите, чтобы привлечь внимание).</p>
<p><b>Первая встреча</b>: Nice to meet you. — Nice to meet you too.</p>
<p>Обращение к преподавателю: <b>Mr</b> (мужчине), <b>Ms</b> (женщине) + фамилия: Good morning, Ms Brown.</p>`,
        kk: `<p>Амандасу <b>бейтарап</b>, <b>достық</b> және <b>ресми</b> болады. Таңдау кіммен сөйлесіп тұрғаныңа байланысты.</p>
<table><tr><th>Жағдай</th><th>Амандасу</th><th>Қоштасу</th></tr>
<tr><td>Достармен</td><td>Hi! Hey! Hiya!</td><td>Bye! See you! See you later!</td></tr>
<tr><td>Бейтарап</td><td>Hello!</td><td>Goodbye! Have a nice day!</td></tr>
<tr><td>Ресми</td><td>Good morning / afternoon / evening.</td><td>Goodbye. Have a good evening.</td></tr></table>
<p><b>Тәулік уақыты</b>: Good morning — сағат 12:00-ге дейін, Good afternoon — 12:00-ден 17–18:00-ге дейін, Good evening — кешке. <b>Good night</b> — амандасу емес, ұйықтар алдында немесе кеш қоштасқанда айтылатын «қайырлы түн» тілегі.</p>
<p><b>Қалың қалай?</b></p>
<ul><li><b>How are you?</b> — I'm fine, thanks. And you? / I'm good. / Not bad.</li>
<li>Бейресми: <b>How's it going?</b> / <b>What's up?</b> — Not much. / All good.</li></ul>
<p>How are you? сұрағы көбіне жай сыпайылық. Барлық мәселеңді айтудың қажеті жоқ, қысқа жауап жеткілікті.</p>
<p><b>Сыпайы сөздер</b>: please (өтінемін), thank you / thanks (рахмет), you're welcome (оқасы жоқ, рахметке жауап), sorry (кешір), excuse me (кешіріңіз, назар аудару үшін).</p>
<p><b>Алғаш танысқанда</b>: Nice to meet you. — Nice to meet you too.</p>
<p>Оқытушыға қаратпа: <b>Mr</b> (ер адамға), <b>Ms</b> (әйел адамға) + тегі: Good morning, Ms Brown.</p>`,
      },
      examples: [
        ex("Good morning, Ms Smith!", "Доброе утро, мисс Смит!", "Қайырлы таң, Смит ханым!"),
        ex("Hi, Aidana! How are you?", "Привет, Айдана! Как дела?", "Сәлем, Айдана! Қалың қалай?"),
        ex("I'm fine, thanks. And you?", "Хорошо, спасибо. А ты?", "Жақсы, рахмет. Өзің ше?"),
        ex("Nice to meet you.", "Приятно познакомиться.", "Танысқаныма қуаныштымын."),
        ex("Thank you! — You're welcome.", "Спасибо! — Пожалуйста.", "Рахмет! — Оқасы жоқ."),
        ex("Excuse me, where is room ten?", "Простите, где аудитория десять?", "Кешіріңіз, оныншы аудитория қайда?"),
        ex("Bye! See you tomorrow!", "Пока! Увидимся завтра!", "Сау бол! Ертең көріскенше!"),
        ex("Good night, Mum!", "Спокойной ночи, мама!", "Қайырлы түн, апа!"),
      ],
      vocab: [
        v("hello", "/həˈləʊ/", "здравствуй, привет", "сәлем, сәлеметсіз бе"),
        v("hi", "/haɪ/", "привет", "сәлем"),
        v("goodbye", "/ˌɡʊdˈbaɪ/", "до свидания", "сау бол, сау болыңыз"),
        v("bye", "/baɪ/", "пока", "сау бол"),
        v("morning", "/ˈmɔːnɪŋ/", "утро", "таң"),
        v("afternoon", "/ˌɑːftəˈnuːn/", "день (после полудня)", "түстен кейінгі уақыт"),
        v("evening", "/ˈiːvnɪŋ/", "вечер", "кеш"),
        v("night", "/naɪt/", "ночь", "түн"),
        v("please", "/pliːz/", "пожалуйста (просьба)", "өтінемін"),
        v("thanks", "/θæŋks/", "спасибо", "рахмет"),
        v("welcome", "/ˈwelkəm/", "добро пожаловать; пожалуйста (в ответ)", "қош келдіңіз; оқасы жоқ"),
        v("sorry", "/ˈsɒri/", "извини, простите", "кешір, кешіріңіз"),
        v("fine", "/faɪn/", "хорошо, в порядке", "жақсы, тәуір"),
        v("meet", "/miːt/", "встречать, знакомиться", "кездесу, танысу"),
      ],
      tasks: [
        ch(K.right, rk("10:00 утра. Ты входишь в аудиторию. Что сказать преподавателю?", "Таңғы 10:00. Аудиторияға кірдің. Оқытушыға не дейсің?"), ["Good night!", "Good morning!", "Good evening!", "Bye!"], "Good morning!",
          rk("До полудня — Good morning. Good night говорят перед сном.", "Түске дейін — Good morning. Good night ұйықтар алдында айтылады.")),
        ch(K.dialog, "— How are you? — …", ["I'm fine, thanks.", "I'm Aliya.", "I'm eighteen.", "Nice to meet you."], "I'm fine, thanks.",
          rk("How are you? — вопрос о самочувствии. Ответ: I'm fine / good.", "How are you? — хал-жағдай туралы сұрақ. Жауап: I'm fine / good.")),
        ch(K.dialog, "— Thank you! — …", ["Sorry.", "You're welcome.", "Please.", "Hello."], "You're welcome.",
          rk("В ответ на thank you говорят You're welcome (пожалуйста).", "Thank you деген сөзге You're welcome (оқасы жоқ) деп жауап береді.")),
        mt(K.match, MQ, [["Good evening", "Добрый вечер"], ["See you later", "Увидимся позже"], ["Nice to meet you", "Приятно познакомиться"], ["Excuse me", "Простите (привлечь внимание)"], ["Good night", "Спокойной ночи"]],
          rk("Эти фразы — основа любого разговора.", "Бұл тіркестер — кез келген әңгіменің негізі.")),
        inp(K.write, rk("Переведи: «Спасибо»", "Аудар: «Рахмет»"), ["thank you", "thanks", "thank you very much", "thanks a lot"],
          rk("Thank you — нейтрально, thanks — разговорно.", "Thank you — бейтарап, thanks — ауызекі."), "Thank you for your help."),
        ch(K.error, rk("Что НЕ является приветствием?", "Қайсысы амандасу емес?"), ["Hello!", "Good afternoon!", "Good night!", "Hi!"], "Good night!",
          rk("Good night — пожелание спокойной ночи при прощании.", "Good night — қоштасқанда айтылатын «қайырлы түн» тілегі.")),
        ord(K.build, rk("Составь: «Приятно познакомиться.»", "Құра: «Танысқаныма қуаныштымын.»"), "Nice to meet you.",
          rk("Устойчивая фраза при знакомстве.", "Танысқанда айтылатын тұрақты тіркес.")),
        ch(K.syn, rk("Выбери синоним «Goodbye»", "«Goodbye» сөзінің синонимін таңда"), ["Hello", "Bye", "Please", "Thanks"], "Bye",
          rk("Bye — короткая разговорная форма Goodbye.", "Bye — Goodbye сөзінің қысқа ауызекі түрі.")),
        inp(K.gap, "— Nice to meet you. — Nice to meet you ___ .", ["too"],
          rk("Ответ: Nice to meet you too (мне тоже).", "Жауап: Nice to meet you too (маған да)."), "Nice to meet you too."),
        ch(K.right, rk("Ты хочешь спросить дорогу у незнакомца. Как начать?", "Бейтаныс адамнан жол сұрағың келеді. Қалай бастайсың?"), ["Excuse me, …", "Sorry, bye.", "You're welcome, …", "What's up, …"], "Excuse me, …",
          rk("Excuse me — вежливо привлечь внимание незнакомого человека.", "Excuse me — бейтаныс адамның назарын сыпайы аудару тәсілі.")),
      ],
      text: {
        en: "It is Monday morning. Madina comes to university. She sees her teacher and says, «Good morning, Mr Johnson!» He smiles and answers, «Good morning, Madina! How are you?» «I'm fine, thank you,» she says. Then she sees a new girl. «Hi! I'm Madina. What's your name?» «Hello! My name is Lina.» «Nice to meet you, Lina!» After classes Madina says, «Bye! See you tomorrow!»",
        ru: "Утро понедельника. Мадина приходит в университет. Она видит своего преподавателя и говорит: «Доброе утро, мистер Джонсон!» Он улыбается и отвечает: «Доброе утро, Мадина! Как дела?» «Хорошо, спасибо», — говорит она. Потом она видит новую девушку. «Привет! Я Мадина. Как тебя зовут?» «Здравствуй! Меня зовут Лина». «Приятно познакомиться, Лина!» После занятий Мадина говорит: «Пока! Увидимся завтра!»",
        kk: "Дүйсенбі күнгі таң. Мадина университетке келеді. Ол оқытушысын көріп: «Қайырлы таң, Джонсон мырза!» — дейді. Ол күліп: «Қайырлы таң, Мадина! Қалың қалай?» — деп жауап береді. «Жақсы, рахмет», — дейді Мадина. Содан кейін ол жаңа қызды көреді. «Сәлем! Мен Мадинамын. Сенің атың кім?» «Сәлем! Менің атым Лина». «Танысқаныма қуаныштымын, Лина!» Сабақтан кейін Мадина: «Сау бол! Ертең көріскенше!» — дейді.",
        questions: [
          ch(K.right, "What day is it?", ["Sunday", "Monday", "Friday", "Tuesday"], "Monday"),
          ch(K.right, "What does Madina say to her teacher?", ["Good night!", "Good morning!", "What's up?", "Bye!"], "Good morning!"),
          ch(K.right, "What is the new girl's name?", ["Madina", "Lina", "Dana", "Aliya"], "Lina"),
          ch(K.right, "What does Madina say after classes?", ["Hello!", "Nice to meet you!", "See you tomorrow!", "Good morning!"], "See you tomorrow!"),
        ],
      },
      dialog: [
        d("A", "Hi! I'm Aliya.", "Привет! Я Алия.", "Сәлем! Мен Әлиямын."),
        d("B", "Hello, Aliya! I'm Kate. Nice to meet you.", "Привет, Алия! Я Кейт. Приятно познакомиться.", "Сәлем, Әлия! Мен Кейтпін. Танысқаныма қуаныштымын."),
        d("A", "Nice to meet you too. How are you?", "Мне тоже приятно. Как дела?", "Мен де қуаныштымын. Қалың қалай?"),
        d("B", "I'm good, thanks. And you?", "Хорошо, спасибо. А у тебя?", "Жақсы, рахмет. Өзің ше?"),
        d("A", "Not bad. Is this your first day here?", "Неплохо. Это твой первый день здесь?", "Жаман емес. Бұл сенің мұндағы алғашқы күнің бе?"),
        d("B", "Yes, it is. Excuse me, where is the library?", "Да. Извини, где библиотека?", "Иә. Кешір, кітапхана қайда?"),
        d("A", "It's on the second floor.", "Она на втором этаже.", "Ол екінші қабатта."),
        d("B", "Thank you! See you later.", "Спасибо! Увидимся позже.", "Рахмет! Кейін көріскенше."),
        d("A", "You're welcome. Bye!", "Пожалуйста. Пока!", "Оқасы жоқ. Сау бол!"),
      ],
      speaking: {
        ru: "Разыграй три мини-сцены вслух: поздоровайся с преподавателем утром, познакомься с новой одногруппницей, попрощайся с подругой вечером.",
        kk: "Үш шағын көріністі дауыстап ойна: таңертең оқытушымен аманда, жаңа курстасыңмен таныс, кешке құрбыңмен қоштас.",
        phrases: ["Good morning!", "How are you?", "I'm fine, thanks. And you?", "Nice to meet you.", "See you tomorrow!", "Have a nice day!"],
      },
      writing: {
        ru: "Напиши короткий диалог (6–8 реплик) знакомства двух студенток в первый день учёбы. Используй приветствие, вопрос о делах и прощание.",
        kk: "Оқудың бірінші күні екі студент қыздың танысуы туралы қысқа диалог (6–8 реплика) жаз. Амандасу, хал сұрау және қоштасу сөздерін қолдан.",
        minWords: 30,
      },
    },
    {
      id: "A0-basic-words", level: "A0", n: 8, cat: "nouns", grammar: null,
      title: { ru: "Базовые слова", kk: "Негізгі сөздер", en: "Basic words" },
      theory: {
        ru: `<p>Чтобы начать говорить, нужны самые частые <b>существительные</b>: люди, вещи, места. С ними связаны три простых правила.</p>
<p><b>1. Артикли a / an.</b> Перед одним предметом, о котором говорим впервые, ставится артикль:</p>
<ul><li><b>a</b> — перед согласным звуком: a book, a phone, a university (/juː/ — согласный звук).</li>
<li><b>an</b> — перед гласным звуком: an apple, an egg, an hour (h не читается).</li></ul>
<p><b>The</b> — когда понятно, о каком предмете речь: I have a cat. <b>The</b> cat is black.</p>
<p><b>2. Множественное число</b> обычно образуется с помощью <b>-s</b>: book — books, girl — girls. После s, sh, ch, x добавляется <b>-es</b>: bus — buses, watch — watches. Согласная + y → <b>-ies</b>: city — cities. Есть исключения: man — <b>men</b>, woman — <b>women</b>, child — <b>children</b>, person — <b>people</b>.</p>
<p><b>3. This / that.</b></p>
<table><tr><th></th><th>Рядом</th><th>Далеко</th></tr>
<tr><td>Один</td><td>this — этот</td><td>that — тот</td></tr>
<tr><td>Много</td><td>these — эти</td><td>those — те</td></tr></table>
<p>Самые нужные слова: man, woman, girl, boy, friend, house, room, table, book, phone, bag, water, food, day, time. Учи их вместе с артиклем: <b>a</b> bag, <b>an</b> apple — так легче не ошибаться.</p>
<p>Совет: подпиши стикерами предметы у себя дома — table, door, window, bed. Слова будут постоянно перед глазами.</p>`,
        kk: `<p>Сөйлей бастау үшін ең жиі қолданылатын <b>зат есімдер</b> керек: адамдар, заттар, орындар. Олармен байланысты үш қарапайым ереже бар.</p>
<p><b>1. a / an артикльдері.</b> Алғаш рет айтылып тұрған жалғыз заттың алдына артикль қойылады:</p>
<ul><li><b>a</b> — дауыссыз дыбыстың алдында: a book, a phone, a university (/juː/ — дауыссыз дыбыс).</li>
<li><b>an</b> — дауысты дыбыстың алдында: an apple, an egg, an hour (h оқылмайды).</li></ul>
<p><b>The</b> — қай зат туралы айтылып тұрғаны түсінікті болғанда: I have a cat. <b>The</b> cat is black.</p>
<p><b>2. Көпше түр</b> әдетте <b>-s</b> арқылы жасалады: book — books, girl — girls. s, sh, ch, x әріптерінен кейін <b>-es</b> жалғанады: bus — buses, watch — watches. Дауыссыз + y → <b>-ies</b>: city — cities. Ерекшеліктер бар: man — <b>men</b>, woman — <b>women</b>, child — <b>children</b>, person — <b>people</b>.</p>
<p><b>3. This / that.</b></p>
<table><tr><th></th><th>Жақын</th><th>Алыс</th></tr>
<tr><td>Біреу</td><td>this — мынау</td><td>that — анау</td></tr>
<tr><td>Көп</td><td>these — мыналар</td><td>those — аналар</td></tr></table>
<p>Ең қажетті сөздер: man, woman, girl, boy, friend, house, room, table, book, phone, bag, water, food, day, time. Оларды артиклімен бірге жатта: <b>a</b> bag, <b>an</b> apple — сонда қателеспейсің.</p>
<p>Кеңес: үйдегі заттарға стикер жапсыр — table, door, window, bed. Сөздер үнемі көз алдыңда болады.</p>`,
      },
      examples: [
        ex("This is a bag. That is an umbrella.", "Это сумка. То — зонт.", "Мынау — сөмке. Анау — қолшатыр."),
        ex("I have a phone. The phone is new.", "У меня есть телефон. Телефон новый.", "Менің телефоным бар. Телефон жаңа."),
        ex("These books are interesting.", "Эти книги интересные.", "Мына кітаптар қызықты."),
        ex("There are three women and two men in the room.", "В комнате три женщины и двое мужчин.", "Бөлмеде үш әйел және екі ер адам бар."),
        ex("I eat an apple every day.", "Я каждый день ем яблоко.", "Мен күн сайын бір алма жеймін."),
        ex("My friend lives in a big house.", "Моя подруга живёт в большом доме.", "Менің құрбым үлкен үйде тұрады."),
        ex("Can I have some water, please?", "Можно мне воды, пожалуйста?", "Маған су берсеңіз?"),
      ],
      vocab: [
        v("man", "/mæn/", "мужчина", "ер адам"),
        v("woman", "/ˈwʊmən/", "женщина", "әйел"),
        v("child", "/tʃaɪld/", "ребёнок", "бала"),
        v("friend", "/frend/", "друг, подруга", "дос, құрбы"),
        v("house", "/haʊs/", "дом", "үй"),
        v("room", "/ruːm/", "комната", "бөлме"),
        v("table", "/ˈteɪbl/", "стол", "үстел"),
        v("door", "/dɔː/", "дверь", "есік"),
        v("window", "/ˈwɪndəʊ/", "окно", "терезе"),
        v("bag", "/bæɡ/", "сумка", "сөмке"),
        v("apple", "/ˈæpl/", "яблоко", "алма"),
        v("water", "/ˈwɔːtə/", "вода", "су"),
        v("food", "/fuːd/", "еда", "тамақ"),
        v("day", "/deɪ/", "день", "күн"),
        v("time", "/taɪm/", "время", "уақыт"),
        v("people", "/ˈpiːpl/", "люди", "адамдар"),
      ],
      tasks: [
        ch(K.gap, "I have ___ apple.", ["a", "an", "the", "—"], "an",
          rk("apple начинается с гласного звука — an apple.", "apple дауысты дыбыстан басталады — an apple."), "I have an apple."),
        ch(K.gap, "She has ___ new phone.", ["a", "an", "—", "these"], "a",
          rk("new начинается с согласного звука — a new phone.", "new дауыссыз дыбыстан басталады — a new phone.")),
        ch(K.right, rk("Множественное число от «woman»", "«Woman» сөзінің көпше түрі"), ["womans", "womens", "women", "woman"], "women",
          rk("woman — women: исключение, как man — men.", "woman — women: man — men сияқты ерекшелік.")),
        inp(K.write, rk("Напиши множественное число: child", "Көпше түрін жаз: child"), "children",
          rk("child — children (исключение).", "child — children (ерекшелік).")),
        mt(K.match, MQ, [["door", "дверь"], ["window", "окно"], ["table", "стол"], ["room", "комната"], ["food", "еда"]],
          rk("Предметы вокруг нас — первые слова, которые стоит выучить.", "Айналамыздағы заттар — алдымен үйренетін сөздер.")),
        ch(K.gap, "___ books on my table are new.", ["This", "These", "That", "A"], "These",
          rk("books — много, и они рядом: these.", "books — көпше, жақын тұр: these.")),
        ch(K.error, rk("Найди правильный вариант", "Дұрыс нұсқаны тап"), ["two bus", "two buss", "two buses", "two busies"], "two buses",
          rk("После s добавляем -es: buses.", "s әрпінен кейін -es жалғанады: buses.")),
        inp(K.write, rk("Переведи: «моя подруга»", "Аудар: «менің құрбым»"), ["my friend", "my girlfriend", "my best friend"],
          rk("friend — и друг, и подруга. Girlfriend чаще значит «девушка (в паре)».", "friend — дос та, құрбы да. Girlfriend көбіне «сүйген қыз» дегенді білдіреді.")),
        ord(K.build, rk("Составь: «Это большая комната.»", "Құра: «Бұл — үлкен бөлме.»"), "This is a big room.",
          rk("This is + a + прилагательное + существительное.", "This is + a + сын есім + зат есім.")),
        ch(K.choose, rk("Что значит «people»?", "«People» нені білдіреді?"), ["человек", "люди", "народ, страна", "семья"], "люди",
          rk("person — человек, people — люди.", "person — адам, people — адамдар.")),
      ],
      text: {
        en: "This is my room. It is not big, but it is nice. There is a bed, a table and a chair. On the table there are three books, a phone and an apple. The window is big, and I can see a park and many people. My friend Ainur often comes to my house. We drink tea and talk for a long time. I love my room and my day here.",
        ru: "Это моя комната. Она небольшая, но уютная. В ней есть кровать, стол и стул. На столе лежат три книги, телефон и яблоко. Окно большое, и я вижу парк и много людей. Моя подруга Айнур часто приходит ко мне домой. Мы пьём чай и долго разговариваем. Я люблю свою комнату и свои дни здесь.",
        kk: "Бұл — менің бөлмем. Ол үлкен емес, бірақ жайлы. Онда төсек, үстел және орындық бар. Үстелдің үстінде үш кітап, телефон және алма жатыр. Терезе үлкен, одан саябақ пен көп адамды көремін. Құрбым Айнұр үйіме жиі келеді. Біз шай ішіп, ұзақ әңгімелесеміз. Мен өз бөлмемді және мұндағы күндерімді жақсы көремін.",
        questions: [
          ch(K.right, "Is the room big?", ["Yes, it is very big.", "No, it isn't big.", "It is a house.", "There is no room."], "No, it isn't big."),
          ch(K.right, "How many books are on the table?", ["One", "Two", "Three", "Four"], "Three"),
          ch(K.right, "What can she see from the window?", ["A park and many people", "A river", "A shop", "Her university"], "A park and many people"),
          ch(K.right, "What do the friends do together?", ["They watch TV", "They drink tea and talk", "They study maths", "They cook"], "They drink tea and talk"),
        ],
      },
      dialog: [
        d("A", "What's this?", "Что это?", "Бұл не?"),
        d("B", "It's an umbrella.", "Это зонт.", "Бұл — қолшатыр."),
        d("A", "And what are those?", "А что это там?", "Ал аналар не?"),
        d("B", "Those are my books.", "Это мои книги.", "Аналар — менің кітаптарым."),
        d("A", "Is this your bag?", "Это твоя сумка?", "Мына сөмке сенікі ме?"),
        d("B", "No, it isn't. My bag is black.", "Нет. Моя сумка чёрная.", "Жоқ. Менің сөмкем қара."),
        d("A", "Oh, sorry. Here is your bag.", "Ой, извини. Вот твоя сумка.", "О, кешір. Міне, сенің сөмкең."),
        d("B", "Thanks!", "Спасибо!", "Рахмет!"),
      ],
      speaking: {
        ru: "Пройдись по комнате и назови вслух 10 предметов с артиклем: «This is a table. That is a window.» Затем назови несколько предметов во множественном числе.",
        kk: "Бөлмені аралап, 10 затты артиклімен дауыстап ата: «This is a table. That is a window.» Содан кейін бірнеше затты көпше түрде ата.",
        phrases: ["What's this?", "This is a …", "That is an …", "These are my …", "Is this your bag?", "Here you are."],
      },
      writing: {
        ru: "Опиши свою комнату: какие предметы в ней есть, сколько их и где они. Используй a/an, множественное число и this/these.",
        kk: "Бөлмеңді сипатта: онда қандай заттар бар, қаншасы бар және қайда тұр. a/an, көпше түр және this/these сөздерін қолдан.",
        minWords: 30,
      },
    },
    /* ============================ A1 ============================ */
    {
      id: "A1-introductions", level: "A1", n: 1, cat: "greetings", grammar: null,
      title: { ru: "Знакомство", kk: "Танысу", en: "Introducing yourself" },
      theory: {
        ru: `<p>Рассказать о себе — первый настоящий разговор на английском. Для этого нужны несколько устойчивых конструкций.</p>
<table><tr><th>Что сказать</th><th>Как сказать</th></tr>
<tr><td>Имя</td><td>My name is Aruzhan. / I'm Aruzhan.</td></tr>
<tr><td>Откуда ты</td><td>I'm from Kazakhstan. I'm from Taraz.</td></tr>
<tr><td>Где живёшь</td><td>I live in Almaty.</td></tr>
<tr><td>Возраст</td><td>I'm nineteen (years old).</td></tr>
<tr><td>Занятие</td><td>I'm a student. I study economics at KazNU.</td></tr>
<tr><td>Языки</td><td>I speak Kazakh, Russian and a little English.</td></tr>
<tr><td>Интересы</td><td>I like music and travelling. I love dancing.</td></tr></table>
<p><b>Вопросы для знакомства</b>:</p>
<ul><li>What's your name? — Как тебя зовут?</li>
<li>Where are you from? — Откуда ты?</li>
<li>Where do you live? — Где ты живёшь?</li>
<li>What do you do? — Чем ты занимаешься? (работа или учёба)</li>
<li>What do you study? — Что ты изучаешь?</li>
<li>What do you like doing? — Что ты любишь делать?</li></ul>
<p><b>Обрати внимание</b>:</p>
<ul><li>Профессия и статус — с артиклем: I'm <b>a</b> student, she's <b>an</b> engineer.</li>
<li>После like / love часто идёт глагол с <b>-ing</b>: I like read<b>ing</b>.</li>
<li>Национальности и языки — с заглавной буквы: Kazakh, Russian, English.</li>
<li>Чтобы поддержать разговор, верни вопрос: <b>And you?</b> / <b>What about you?</b></li></ul>
<p>Заканчивают знакомство фразой: <b>Nice to meet you!</b> или <b>It was nice talking to you.</b></p>`,
        kk: `<p>Өзің туралы айту — ағылшын тіліндегі алғашқы шынайы әңгіме. Ол үшін бірнеше тұрақты құрылым керек.</p>
<table><tr><th>Не айту керек</th><th>Қалай айтылады</th></tr>
<tr><td>Есім</td><td>My name is Aruzhan. / I'm Aruzhan.</td></tr>
<tr><td>Қайдансың</td><td>I'm from Kazakhstan. I'm from Taraz.</td></tr>
<tr><td>Қайда тұрасың</td><td>I live in Almaty.</td></tr>
<tr><td>Жас</td><td>I'm nineteen (years old).</td></tr>
<tr><td>Кәсіп</td><td>I'm a student. I study economics at KazNU.</td></tr>
<tr><td>Тілдер</td><td>I speak Kazakh, Russian and a little English.</td></tr>
<tr><td>Қызығушылық</td><td>I like music and travelling. I love dancing.</td></tr></table>
<p><b>Танысуға арналған сұрақтар</b>:</p>
<ul><li>What's your name? — Атың кім?</li>
<li>Where are you from? — Қайдансың?</li>
<li>Where do you live? — Қайда тұрасың?</li>
<li>What do you do? — Немен айналысасың? (жұмыс не оқу)</li>
<li>What do you study? — Нені оқисың?</li>
<li>What do you like doing? — Не істегенді ұнатасың?</li></ul>
<p><b>Назар аудар</b>:</p>
<ul><li>Мамандық пен мәртебе артикльмен айтылады: I'm <b>a</b> student, she's <b>an</b> engineer.</li>
<li>like / love сөздерінен кейін көбіне <b>-ing</b> жалғанған етістік келеді: I like read<b>ing</b>.</li>
<li>Ұлттар мен тілдер бас әріппен жазылады: Kazakh, Russian, English.</li>
<li>Әңгімені жалғастыру үшін сұрақты қайтар: <b>And you?</b> / <b>What about you?</b></li></ul>
<p>Танысуды мына сөзбен аяқтайды: <b>Nice to meet you!</b> немесе <b>It was nice talking to you.</b></p>`,
      },
      examples: [
        ex("Hi, I'm Togzhan. I'm from Pavlodar.", "Привет, я Тогжан. Я из Павлодара.", "Сәлем, мен Тоғжанмын. Мен Павлодарданмын."),
        ex("I'm a first-year student.", "Я студентка первого курса.", "Мен бірінші курс студентімін."),
        ex("I study international relations.", "Я изучаю международные отношения.", "Мен халықаралық қатынастар мамандығында оқимын."),
        ex("I speak Kazakh, Russian and a little English.", "Я говорю по-казахски, по-русски и немного по-английски.", "Мен қазақша, орысша және аздап ағылшынша сөйлеймін."),
        ex("I like reading and watching films.", "Я люблю читать и смотреть фильмы.", "Мен кітап оқығанды және фильм көргенді ұнатамын."),
        ex("Where are you from? — I'm from Astana.", "Откуда ты? — Я из Астаны.", "Қайдансың? — Мен Астанаданмын."),
        ex("What do you do? — I'm a student.", "Чем ты занимаешься? — Я студентка.", "Немен айналысасың? — Мен студентпін."),
      ],
      vocab: [
        v("introduce", "/ˌɪntrəˈdjuːs/", "представлять, знакомить", "таныстыру"),
        v("country", "/ˈkʌntri/", "страна", "ел"),
        v("city", "/ˈsɪti/", "город", "қала"),
        v("live", "/lɪv/", "жить", "тұру, өмір сүру"),
        v("student", "/ˈstjuːdnt/", "студент, студентка", "студент"),
        v("study", "/ˈstʌdi/", "учиться, изучать", "оқу, зерттеу"),
        v("speak", "/spiːk/", "говорить (на языке)", "сөйлеу"),
        v("language", "/ˈlæŋɡwɪdʒ/", "язык", "тіл"),
        v("hobby", "/ˈhɒbi/", "хобби, увлечение", "хобби, әуестік"),
        v("age", "/eɪdʒ/", "возраст", "жас"),
        v("job", "/dʒɒb/", "работа", "жұмыс"),
        v("from", "/frɒm/", "из, от", "-дан, -нан (шығу тегі)"),
        v("like", "/laɪk/", "нравиться, любить", "ұнату"),
        v("favourite", "/ˈfeɪvərɪt/", "любимый", "сүйікті"),
      ],
      tasks: [
        ch(K.dialog, "— Where are you from? — …", ["I'm from Kazakhstan.", "I'm a student.", "I'm fine.", "I'm nineteen."], "I'm from Kazakhstan.",
          rk("Where are you from? — вопрос о стране или городе: I'm from…", "Where are you from? — ел немесе қала туралы сұрақ: I'm from…")),
        ch(K.gap, "I'm ___ student.", ["a", "an", "the", "—"], "a",
          rk("Перед профессией или статусом нужен артикль: a student.", "Мамандық не мәртебе алдында артикль керек: a student.")),
        ch(K.gap, "I like ___ .", ["dance", "dancing", "to dancing", "danced"], "dancing",
          rk("После like часто используется -ing: I like dancing.", "like сөзінен кейін көбіне -ing қолданылады: I like dancing.")),
        inp(K.write, rk("Переведи: «Я живу в Алматы.»", "Аудар: «Мен Алматыда тұрамын.»"), ["I live in Almaty"],
          rk("live in + город: I live in Almaty.", "live in + қала: I live in Almaty.")),
        ord(K.build, rk("Составь: «Я говорю по-казахски и по-русски.»", "Құра: «Мен қазақша және орысша сөйлеймін.»"), "I speak Kazakh and Russian.",
          rk("Языки пишутся с заглавной буквы: Kazakh, Russian.", "Тілдердің атауы бас әріппен жазылады: Kazakh, Russian.")),
        ch(K.error, rk("Найди ошибку", "Қатені тап"), ["I am from Almaty.", "I am student.", "I live in Astana.", "I speak English."], "I am student.",
          rk("Нужен артикль: I am a student.", "Артикль керек: I am a student.")),
        mt(K.match, rk("Соедини вопрос и ответ", "Сұрақ пен жауапты сәйкестендір"), [["What's your name?", "My name is Dana."], ["How old are you?", "I'm twenty."], ["What do you study?", "I study law."], ["Where do you live?", "I live in Taraz."]],
          rk("Каждый вопрос требует своего ответа.", "Әр сұрақтың өз жауабы бар.")),
        inp(K.gap, "— Nice to meet you. I'm Aisha. — Hi, Aisha! ___ name is Lina.", ["My"],
          rk("My name is… — Меня зовут…", "My name is… — Менің атым…")),
        ch(K.choose, rk("Что значит «What do you do?»", "«What do you do?» нені білдіреді?"), ["Что ты делаешь сейчас?", "Чем ты занимаешься (работа, учёба)?", "Как дела?", "Что ты любишь?"], "Чем ты занимаешься (работа, учёба)?",
          rk("What do you do? — вопрос о профессии или учёбе.", "What do you do? — кәсібің немесе оқуың туралы сұрақ.")),
        ch(K.syn, rk("Синоним «My name is Ana»", "«My name is Ana» тіркесінің синонимі"), ["I'm Ana.", "I have Ana.", "Me Ana.", "It's my Ana."], "I'm Ana.",
          rk("I'm Ana = My name is Ana.", "I'm Ana = My name is Ana.")),
      ],
      text: {
        en: "Hello! My name is Aruzhan Bekova. I'm nineteen years old and I'm from Taraz, a city in the south of Kazakhstan. Now I live in Almaty with my cousin. I'm a second-year student at university. I study tourism because I want to travel and work with people. I speak Kazakh, Russian and English. In my free time I like dancing, cooking and watching Korean dramas. My favourite food is manti. Nice to meet you!",
        ru: "Привет! Меня зовут Аружан Бекова. Мне девятнадцать лет, я из Тараза — города на юге Казахстана. Сейчас я живу в Алматы со своей двоюродной сестрой. Я студентка второго курса университета. Я изучаю туризм, потому что хочу путешествовать и работать с людьми. Я говорю по-казахски, по-русски и по-английски. В свободное время я люблю танцевать, готовить и смотреть корейские дорамы. Моя любимая еда — манты. Приятно познакомиться!",
        kk: "Сәлем! Менің атым Аружан Бекова. Мен он тоғыз жастамын, Қазақстанның оңтүстігіндегі Тараз қаласынанмын. Қазір Алматыда немере апаммен бірге тұрамын. Мен университеттің екінші курс студентімін. Мен туризм мамандығында оқимын, өйткені саяхаттап, адамдармен жұмыс істегім келеді. Қазақша, орысша және ағылшынша сөйлеймін. Бос уақытымда би билегенді, тамақ пісіргенді және корей телехикаяларын көргенді ұнатамын. Сүйікті тағамым — манты. Танысқаныма қуаныштымын!",
        questions: [
          ch(K.right, "Where is Aruzhan from?", ["Almaty", "Taraz", "Astana", "Seoul"], "Taraz"),
          ch(K.right, "Who does she live with?", ["Her parents", "Her cousin", "Her friend", "Alone"], "Her cousin"),
          ch(K.right, "What does she study?", ["Law", "Tourism", "Medicine", "English"], "Tourism"),
          ch(K.right, "What is her favourite food?", ["Plov", "Manti", "Pizza", "Beshbarmak"], "Manti"),
        ],
      },
      dialog: [
        d("A", "Hi! Are you new here?", "Привет! Ты здесь новенькая?", "Сәлем! Сен мұнда жаңасың ба?"),
        d("B", "Yes, I am. I'm Dilnaz.", "Да. Я Дильназ.", "Иә. Мен Ділназбын."),
        d("A", "Nice to meet you, Dilnaz. I'm Kamila. Where are you from?", "Приятно познакомиться, Дильназ. Я Камила. Откуда ты?", "Танысқаныма қуаныштымын, Ділназ. Мен Камиламын. Қайдансың?"),
        d("B", "I'm from Aktobe. And you?", "Я из Актобе. А ты?", "Мен Ақтөбеденмін. Ал сен ше?"),
        d("A", "I'm from here, from Almaty. What do you study?", "Я местная, из Алматы. Что ты изучаешь?", "Мен осы жерденмін, Алматыданмын. Нені оқисың?"),
        d("B", "I study journalism. What about you?", "Я изучаю журналистику. А ты?", "Мен журналистика мамандығында оқимын. Ал сен ше?"),
        d("A", "Me too! We're in the same group.", "Я тоже! Мы в одной группе.", "Мен де! Біз бір топтамыз."),
        d("B", "Great! Do you like it here?", "Здорово! Тебе здесь нравится?", "Керемет! Саған мұнда ұнай ма?"),
        d("A", "Yes, the teachers are very nice.", "Да, преподаватели очень хорошие.", "Иә, оқытушылар өте жақсы."),
      ],
      speaking: {
        ru: "Расскажи о себе за одну минуту: имя, возраст, откуда ты, где живёшь, что изучаешь, какие языки знаешь и что любишь делать.",
        kk: "Бір минут ішінде өзің туралы айтып бер: атың, жасың, қайдансың, қайда тұрасың, нені оқисың, қандай тілдерді білесің және не істегенді ұнатасың.",
        phrases: ["My name is …", "I'm from …", "I live in …", "I study … at …", "In my free time I like …", "Nice to meet you!"],
      },
      writing: {
        ru: "Напиши письмо-знакомство новой подруге по переписке из Великобритании: расскажи о себе, своём городе, учёбе и увлечениях. Задай ей 2 вопроса.",
        kk: "Ұлыбританиядағы жаңа хат жазысатын құрбыңа танысу хатын жаз: өзің, қалаң, оқуың және әуестіктерің туралы айт. Оған 2 сұрақ қой.",
        minWords: 50,
      },
    },
    {
      id: "A1-family", level: "A1", n: 2, cat: "family", grammar: null,
      title: { ru: "Семья", kk: "Отбасы", en: "Family" },
      theory: {
        ru: `<p>Чтобы рассказать о семье, нужны слова родства и две конструкции: <b>have got / have</b> и <b>притяжательный падеж ('s)</b>.</p>
<table><tr><th>Женщины</th><th>Мужчины</th><th>Вместе</th></tr>
<tr><td>mother (mum) — мама</td><td>father (dad) — папа</td><td>parents — родители</td></tr>
<tr><td>sister — сестра</td><td>brother — брат</td><td>siblings — братья и сёстры</td></tr>
<tr><td>daughter — дочь</td><td>son — сын</td><td>children — дети</td></tr>
<tr><td>grandmother — бабушка</td><td>grandfather — дедушка</td><td>grandparents — бабушка и дедушка</td></tr>
<tr><td>aunt — тётя</td><td>uncle — дядя</td><td>cousin — двоюродный брат / сестра</td></tr>
<tr><td>wife — жена</td><td>husband — муж</td><td>relatives — родственники</td></tr></table>
<p><b>Старший и младший</b>: в английском нет отдельных слов, как в казахском (аға, іні, әпке, сіңлі). Говорят <b>older brother</b> (старший брат, аға), <b>younger sister</b> (младшая сестра, сіңлі), а в британском варианте также <b>elder</b>.</p>
<p><b>У меня есть</b>: I <b>have</b> two sisters. She <b>has</b> a brother. (he / she / it → has). Вопрос: <b>Do</b> you have any brothers? <b>Does</b> she have a sister?</p>
<p><b>Притяжательный 's</b> показывает, кому что принадлежит: my mother<b>'s</b> name (имя моей мамы), Aliya<b>'s</b> brother (брат Алии). Для множественного числа на -s ставится только апостроф: my parents<b>'</b> house.</p>
<p><b>Сколько человек</b>: There are five people in my family. — В моей семье пять человек.</p>
<p>Полезно: <b>only child</b> — единственный ребёнок, <b>twins</b> — близнецы, <b>get married</b> — пожениться.</p>`,
        kk: `<p>Отбасың туралы айту үшін туыстық атаулар және екі құрылым керек: <b>have got / have</b> және <b>тәуелдік септік ('s)</b>.</p>
<table><tr><th>Әйелдер</th><th>Ерлер</th><th>Бірге</th></tr>
<tr><td>mother (mum) — ана</td><td>father (dad) — әке</td><td>parents — ата-ана</td></tr>
<tr><td>sister — апа, сіңлі</td><td>brother — аға, іні</td><td>siblings — бауырлар</td></tr>
<tr><td>daughter — қыз (перзент)</td><td>son — ұл</td><td>children — балалар</td></tr>
<tr><td>grandmother — әже</td><td>grandfather — ата</td><td>grandparents — ата мен әже</td></tr>
<tr><td>aunt — апай, тәте</td><td>uncle — аға, нағашы аға</td><td>cousin — немере бауыр</td></tr>
<tr><td>wife — әйелі</td><td>husband — күйеуі</td><td>relatives — туыстар</td></tr></table>
<p><b>Үлкен және кіші</b>: ағылшын тілінде қазақ тіліндегідей бөлек сөздер (аға, іні, әпке, сіңлі) жоқ. <b>Older brother</b> (аға), <b>younger sister</b> (сіңлі) деп айтылады, британ нұсқасында <b>elder</b> сөзі де қолданылады.</p>
<p><b>Менің … бар</b>: I <b>have</b> two sisters. She <b>has</b> a brother. (he / she / it → has). Сұрақ: <b>Do</b> you have any brothers? <b>Does</b> she have a sister?</p>
<p><b>Тәуелдік 's</b> бір нәрсенің кімге тиесілі екенін көрсетеді: my mother<b>'s</b> name (анамның аты), Aliya<b>'s</b> brother (Әлияның ағасы). -s-ке аяқталған көпше түрге тек апостроф қойылады: my parents<b>'</b> house.</p>
<p><b>Неше адам</b>: There are five people in my family. — Біздің отбасымызда бес адам бар.</p>
<p>Пайдалы сөздер: <b>only child</b> — жалғыз бала, <b>twins</b> — егіздер, <b>get married</b> — үйлену, тұрмысқа шығу.</p>`,
      },
      examples: [
        ex("There are five people in my family.", "В моей семье пять человек.", "Біздің отбасымызда бес адам бар."),
        ex("I have an older brother and a younger sister.", "У меня есть старший брат и младшая сестра.", "Менің ағам және сіңлім бар."),
        ex("My mother's name is Gulnara.", "Мою маму зовут Гульнара.", "Анамның аты — Гүлнара."),
        ex("My grandparents live in a village.", "Мои бабушка и дедушка живут в ауле.", "Атам мен әжем ауылда тұрады."),
        ex("Does your sister have children?", "У твоей сестры есть дети?", "Әпкеңнің балалары бар ма?"),
        ex("I'm an only child.", "Я единственный ребёнок в семье.", "Мен отбасындағы жалғыз баламын."),
        ex("My cousin is getting married in June.", "Мой двоюродный брат женится в июне.", "Немере ағам маусымда үйленеді."),
      ],
      vocab: [
        v("family", "/ˈfæməli/", "семья", "отбасы"),
        v("parents", "/ˈpeərənts/", "родители", "ата-ана"),
        v("mother", "/ˈmʌðə/", "мать", "ана"),
        v("father", "/ˈfɑːðə/", "отец", "әке"),
        v("sister", "/ˈsɪstə/", "сестра", "апа, әпке, сіңлі"),
        v("brother", "/ˈbrʌðə/", "брат", "аға, іні"),
        v("daughter", "/ˈdɔːtə/", "дочь", "қыз (перзент)"),
        v("son", "/sʌn/", "сын", "ұл"),
        v("grandmother", "/ˈɡrænmʌðə/", "бабушка", "әже"),
        v("grandfather", "/ˈɡrænfɑːðə/", "дедушка", "ата"),
        v("aunt", "/ɑːnt/", "тётя", "апай, тәте"),
        v("uncle", "/ˈʌŋkl/", "дядя", "аға (туыс), нағашы"),
        v("cousin", "/ˈkʌzn/", "двоюродный брат, двоюродная сестра", "немере бауыр"),
        v("husband", "/ˈhʌzbənd/", "муж", "күйеу, жұбай"),
        v("wife", "/waɪf/", "жена", "әйел, жұбай"),
        v("relative", "/ˈrelətɪv/", "родственник", "туыс"),
      ],
      tasks: [
        mt(K.match, MQ, [["aunt", "тётя"], ["uncle", "дядя"], ["daughter", "дочь"], ["cousin", "двоюродная сестра"], ["grandparents", "бабушка и дедушка"]],
          rk("Слова родства — основа темы «Семья».", "Туыстық атаулар — «Отбасы» тақырыбының негізі.")),
        ch(K.gap, "My sister ___ two children.", ["have", "has", "is", "are"], "has",
          rk("he / she / it → has: My sister has…", "he / she / it → has: My sister has…"), "My sister has two children."),
        ch(K.gap, "___ you have any brothers?", ["Are", "Does", "Do", "Have"], "Do",
          rk("Вопрос с have: Do you have…? (I, you, we, they)", "have етістігімен сұрақ: Do you have…? (I, you, we, they)")),
        ch(K.right, rk("Как сказать «имя моего отца»?", "«Әкемнің аты» қалай айтылады?"), ["my father name", "my father's name", "my fathers name", "name my father"], "my father's name",
          rk("Притяжательный падеж: father + 's + name.", "Тәуелдік септік: father + 's + name.")),
        inp(K.write, rk("Переведи: «старший брат»", "Аудар: «аға» (үлкен бауыр)"), ["older brother", "elder brother", "big brother"],
          rk("Старший — older (или elder, big): older brother.", "Үлкен — older (немесе elder, big): older brother.")),
        ch(K.ant, rk("Антоним: «husband»", "Антонимі: «husband»"), ["wife", "son", "uncle", "father"], "wife",
          rk("husband — муж, wife — жена.", "husband — күйеу, wife — әйелі.")),
        ch(K.choose, rk("Мама моей мамы — это моя…", "Анамның анасы — менің…"), ["aunt", "grandmother", "cousin", "sister"], "grandmother",
          rk("Мама мамы — grandmother (бабушка).", "Ананың анасы — grandmother (әже).")),
        ord(K.build, rk("Составь: «В моей семье четыре человека.»", "Құра: «Біздің отбасымызда төрт адам бар.»"), "There are four people in my family.",
          rk("There are + число + people in my family.", "There are + сан + people in my family.")),
        ch(K.error, rk("Найди правильное предложение", "Дұрыс сөйлемді тап"), ["She have a brother.", "She has a brother.", "She is have a brother.", "She haves a brother."], "She has a brother.",
          rk("С she используется has.", "she есімдігімен has қолданылады.")),
        inp(K.gap, "My parents ___ (live) in Shymkent.", ["live"],
          rk("parents = they → live без -s.", "parents = they → live, -s жалғанбайды.")),
      ],
      text: {
        en: "My name is Saltanat and I come from a big family. There are seven people in my family: my parents, my grandmother, my two brothers, my younger sister and me. My father is an engineer and my mother is a teacher. My older brother Yerlan is married. His wife's name is Asem, and they have a little son. My grandmother lives with us. She cooks the best baursaks in the world! On Sundays all our relatives come to our house for dinner.",
        ru: "Меня зовут Салтанат, и я из большой семьи. В моей семье семь человек: мои родители, бабушка, два брата, младшая сестра и я. Мой папа — инженер, а мама — учитель. Мой старший брат Ерлан женат. Его жену зовут Асем, и у них есть маленький сын. Бабушка живёт с нами. Она готовит самые лучшие баурсаки в мире! По воскресеньям все наши родственники приходят к нам на ужин.",
        kk: "Менің атым Салтанат, мен үлкен отбасынан шыққанмын. Біздің отбасымызда жеті адам бар: ата-анам, әжем, екі ер бауырым, сіңлім және мен. Әкем — инженер, ал анам — мұғалім. Ағам Ерлан үйленген. Оның әйелінің аты — Әсем, олардың кішкентай ұлы бар. Әжем бізбен бірге тұрады. Ол әлемдегі ең дәмді бауырсақ пісіреді! Жексенбі сайын барлық туыстарымыз бізге кешкі асқа келеді.",
        questions: [
          ch(K.right, "How many people are in Saltanat's family?", ["Five", "Six", "Seven", "Eight"], "Seven"),
          ch(K.right, "What does her mother do?", ["She is an engineer", "She is a teacher", "She is a doctor", "She is a cook"], "She is a teacher"),
          ch(K.right, "Who is Asem?", ["Saltanat's sister", "Yerlan's wife", "Her grandmother", "Her cousin"], "Yerlan's wife"),
          ch(K.right, "When do the relatives come for dinner?", ["On Mondays", "On Fridays", "On Sundays", "Every day"], "On Sundays"),
        ],
      },
      dialog: [
        d("A", "Is this a photo of your family?", "Это фото твоей семьи?", "Бұл сенің отбасыңның суреті ме?"),
        d("B", "Yes. These are my parents.", "Да. Это мои родители.", "Иә. Бұлар — менің ата-анам."),
        d("A", "Your mother looks very young! Who's this?", "Твоя мама выглядит очень молодо! А это кто?", "Анаң өте жас көрінеді! Мынау кім?"),
        d("B", "That's my younger brother, Nurlan. He's fourteen.", "Это мой младший брат Нурлан. Ему четырнадцать.", "Бұл — інім Нұрлан. Ол он төрт жаста."),
        d("A", "Do you have any sisters?", "У тебя есть сёстры?", "Сенің әпке-сіңлілерің бар ма?"),
        d("B", "No, I don't. But I have three cousins.", "Нет. Но у меня трое двоюродных братьев и сестёр.", "Жоқ. Бірақ менің үш немере бауырым бар."),
        d("A", "Do you see them often?", "Ты часто с ними видишься?", "Олармен жиі кездесесің бе?"),
        d("B", "Yes, every weekend at my grandmother's house.", "Да, каждые выходные у бабушки.", "Иә, әр демалыста әжемнің үйінде."),
      ],
      speaking: {
        ru: "Расскажи о своей семье: сколько человек, как их зовут, сколько им лет, чем они занимаются. Используй have / has и притяжательный 's.",
        kk: "Отбасың туралы айт: неше адам, олардың аттары, жастары, немен айналысатыны. have / has және тәуелдік 's қолдан.",
        phrases: ["There are … people in my family.", "I have an older sister.", "My father's name is …", "She is a teacher.", "We live in …", "I love my family."],
      },
      writing: {
        ru: "Напиши текст «My family»: опиши 4–5 членов семьи (имя, возраст, работа или учёба, характер или увлечение).",
        kk: "«My family» мәтінін жаз: отбасыңның 4–5 мүшесін сипатта (есімі, жасы, жұмысы не оқуы, мінезі не әуестігі).",
        minWords: 50,
      },
    },
    {
      id: "A1-food", level: "A1", n: 3, cat: "food", grammar: null,
      title: { ru: "Еда", kk: "Тамақ", en: "Food" },
      theory: {
        ru: `<p>В теме «Еда» главное — понять разницу между <b>исчисляемыми</b> и <b>неисчисляемыми</b> существительными.</p>
<ul><li><b>Исчисляемые</b> можно посчитать: an apple, two apples, an egg, three eggs. У них есть множественное число.</li>
<li><b>Неисчисляемые</b> нельзя посчитать поштучно: water, milk, rice, bread, sugar, tea, meat, cheese. У них нет -s и нет артикля a/an.</li></ul>
<p>Чтобы посчитать неисчисляемое, используют «упаковку»: <b>a cup of</b> tea, <b>a glass of</b> water, <b>a bottle of</b> juice, <b>a piece of</b> cake, <b>a loaf of</b> bread, <b>a kilo of</b> rice.</p>
<table><tr><th></th><th>Исчисляемые</th><th>Неисчисляемые</th></tr>
<tr><td>Утверждение</td><td>some apples</td><td>some milk</td></tr>
<tr><td>Вопрос</td><td>any apples? How many apples?</td><td>any milk? How much milk?</td></tr>
<tr><td>Отрицание</td><td>no / not any apples</td><td>no / not any milk</td></tr></table>
<p><b>Some</b> — в утвердительных предложениях и вежливых просьбах (Can I have some tea?), <b>any</b> — в вопросах и отрицаниях (We don't have any eggs).</p>
<p><b>Приёмы пищи</b>: breakfast (завтрак), lunch (обед), dinner (ужин), snack (перекус). Говорим без артикля: <b>have breakfast</b>, <b>have lunch</b>.</p>
<p><b>Вкусы</b>: sweet (сладкий), salty (солёный), spicy (острый), sour (кислый), bitter (горький), delicious (очень вкусный).</p>
<p><b>Вежливо заказать</b>: I'd like a coffee, please. / Can I have some water, please? «I want» звучит грубовато.</p>`,
        kk: `<p>«Тамақ» тақырыбында ең бастысы — <b>саналатын</b> және <b>саналмайтын</b> зат есімдердің айырмашылығын түсіну.</p>
<ul><li><b>Саналатын</b> заттарды санауға болады: an apple, two apples, an egg, three eggs. Олардың көпше түрі бар.</li>
<li><b>Саналмайтын</b> заттарды данамен санауға болмайды: water, milk, rice, bread, sugar, tea, meat, cheese. Оларға -s жалғанбайды және a/an артиклі қойылмайды.</li></ul>
<p>Саналмайтын затты санау үшін «өлшем» қолданылады: <b>a cup of</b> tea, <b>a glass of</b> water, <b>a bottle of</b> juice, <b>a piece of</b> cake, <b>a loaf of</b> bread, <b>a kilo of</b> rice.</p>
<table><tr><th></th><th>Саналатын</th><th>Саналмайтын</th></tr>
<tr><td>Хабарлы</td><td>some apples</td><td>some milk</td></tr>
<tr><td>Сұраулы</td><td>any apples? How many apples?</td><td>any milk? How much milk?</td></tr>
<tr><td>Болымсыз</td><td>no / not any apples</td><td>no / not any milk</td></tr></table>
<p><b>Some</b> — хабарлы сөйлемдерде және сыпайы өтініштерде (Can I have some tea?), <b>any</b> — сұраулы және болымсыз сөйлемдерде (We don't have any eggs).</p>
<p><b>Ас ішу уақыттары</b>: breakfast (таңғы ас), lunch (түскі ас), dinner (кешкі ас), snack (жеңіл тамақ). Артикльсіз айтылады: <b>have breakfast</b>, <b>have lunch</b>.</p>
<p><b>Дәмдер</b>: sweet (тәтті), salty (тұзды), spicy (ащы), sour (қышқыл), bitter (ащы, кермек), delicious (өте дәмді).</p>
<p><b>Сыпайы тапсырыс беру</b>: I'd like a coffee, please. / Can I have some water, please? «I want» дөрекілеу естіледі.</p>`,
      },
      examples: [
        ex("I usually have porridge for breakfast.", "На завтрак я обычно ем кашу.", "Таңғы асқа әдетте ботқа ішемін."),
        ex("Can I have a glass of water, please?", "Можно мне стакан воды, пожалуйста?", "Маған бір стақан су берсеңіз?"),
        ex("We don't have any milk.", "У нас нет молока.", "Бізде сүт жоқ."),
        ex("How much sugar do you want in your tea?", "Сколько сахара положить тебе в чай?", "Шайыңа қанша қант саламын?"),
        ex("I'd like a piece of chocolate cake.", "Я бы хотела кусочек шоколадного торта.", "Маған бір кесек шоколад торты керек еді."),
        ex("This soup is delicious!", "Этот суп очень вкусный!", "Бұл сорпа өте дәмді!"),
        ex("How many eggs do we need?", "Сколько яиц нам нужно?", "Бізге неше жұмыртқа керек?"),
      ],
      vocab: [
        v("bread", "/bred/", "хлеб", "нан"),
        v("rice", "/raɪs/", "рис", "күріш"),
        v("meat", "/miːt/", "мясо", "ет"),
        v("chicken", "/ˈtʃɪkɪn/", "курица", "тауық еті"),
        v("egg", "/eɡ/", "яйцо", "жұмыртқа"),
        v("cheese", "/tʃiːz/", "сыр", "сыр, ірімшік"),
        v("milk", "/mɪlk/", "молоко", "сүт"),
        v("vegetables", "/ˈvedʒtəblz/", "овощи", "көкөністер"),
        v("fruit", "/fruːt/", "фрукты", "жеміс"),
        v("sugar", "/ˈʃʊɡə/", "сахар", "қант"),
        v("breakfast", "/ˈbrekfəst/", "завтрак", "таңғы ас"),
        v("lunch", "/lʌntʃ/", "обед", "түскі ас"),
        v("dinner", "/ˈdɪnə/", "ужин", "кешкі ас"),
        v("delicious", "/dɪˈlɪʃəs/", "очень вкусный", "өте дәмді"),
        v("spicy", "/ˈspaɪsi/", "острый", "ащы, дәмдеуішті"),
        v("hungry", "/ˈhʌŋɡri/", "голодный", "аш"),
      ],
      tasks: [
        mt(K.match, MQ, [["bread", "хлеб"], ["cheese", "сыр"], ["meat", "мясо"], ["rice", "рис"], ["egg", "яйцо"]],
          rk("Самые частые продукты стоит знать наизусть.", "Ең жиі кездесетін өнімдерді жатқа білген жөн.")),
        ch(K.gap, "How ___ milk do we have?", ["many", "much", "any", "some"], "much",
          rk("milk — неисчисляемое, поэтому How much.", "milk — саналмайтын, сондықтан How much."), "How much milk do we have?"),
        ch(K.gap, "How ___ apples do you want?", ["much", "many", "a", "any"], "many",
          rk("apples — исчисляемое во множественном числе: How many.", "apples — саналатын, көпше түрде: How many.")),
        ch(K.gap, "We don't have ___ bread.", ["some", "any", "a", "many"], "any",
          rk("В отрицании используем any.", "Болымсыз сөйлемде any қолданылады.")),
        ch(K.error, rk("Найди правильный вариант", "Дұрыс нұсқаны тап"), ["a water", "waters", "a glass of water", "a glass of waters"], "a glass of water",
          rk("water — неисчисляемое: a glass of water.", "water — саналмайтын: a glass of water.")),
        inp(K.write, rk("Переведи: «чашка чая»", "Аудар: «бір кесе шай»"), ["a cup of tea", "cup of tea"],
          rk("a cup of + напиток.", "a cup of + сусын.")),
        ch(K.right, rk("Как вежливо заказать кофе?", "Кофеге қалай сыпайы тапсырыс береді?"), ["I want coffee.", "Give me coffee.", "I'd like a coffee, please.", "Coffee, now."], "I'd like a coffee, please.",
          rk("I'd like… please — вежливая форма заказа.", "I'd like… please — тапсырыс берудің сыпайы түрі.")),
        ch(K.ant, rk("Антоним: «sweet»", "Антонимі: «sweet»"), ["delicious", "sour", "hungry", "hot"], "sour",
          rk("sweet — сладкий, sour — кислый (также bitter — горький).", "sweet — тәтті, sour — қышқыл (сондай-ақ bitter — кермек).")),
        ord(K.build, rk("Составь: «Можно мне немного воды?»", "Құра: «Маған аздап су беруге бола ма?»"), "Can I have some water?",
          rk("В вежливой просьбе используем some.", "Сыпайы өтініште some қолданылады.")),
        inp(K.gap, "I always have ___ at 8 a.m. (завтрак / таңғы ас)", ["breakfast"],
          rk("have breakfast — завтракать (без артикля).", "have breakfast — таңғы ас ішу (артикльсіз).")),
      ],
      text: {
        en: "Food is very important in Kazakh culture. Guests always get tea with milk, baursaks, sweets and dried fruit. The most famous dish is beshbarmak: meat with flat noodles and onion sauce. People also love plov, manti and kuyrdak. In the morning many students have a quick breakfast: tea, bread with butter and an egg. For lunch they often eat at the university café. In the evening the whole family has dinner together.",
        ru: "Еда очень важна в казахской культуре. Гостям всегда подают чай с молоком, баурсаки, сладости и сухофрукты. Самое известное блюдо — бешбармак: мясо с тонким тестом и луковым соусом. Люди также любят плов, манты и куырдак. Утром многие студенты быстро завтракают: чай, хлеб с маслом и яйцо. Обедают они часто в кафе университета. Вечером вся семья ужинает вместе.",
        kk: "Қазақ мәдениетінде тамақтың орны ерекше. Қонаққа әрдайым сүт қосылған шай, бауырсақ, тәттілер мен кептірілген жемістер ұсынылады. Ең танымал тағам — бешбармақ: жұқа қамыр мен пияз тұздығы қосылған ет. Адамдар палау, манты және қуырдақты да жақсы көреді. Таңертең көптеген студенттер тез тамақтанады: шай, май жағылған нан және жұмыртқа. Түскі асты олар көбіне университет кафесінде ішеді. Кешке бүкіл отбасы бірге кешкі ас ішеді.",
        questions: [
          ch(K.right, "What do guests always get?", ["Coffee and cake", "Tea with milk and baursaks", "Pizza", "Only water"], "Tea with milk and baursaks"),
          ch(K.right, "What is the most famous dish?", ["Plov", "Beshbarmak", "Manti", "Kuyrdak"], "Beshbarmak"),
          ch(K.right, "Where do students often have lunch?", ["At home", "At the university café", "In a park", "At a friend's house"], "At the university café"),
          ch(K.right, "Who has dinner together?", ["Only students", "The whole family", "Guests", "Teachers"], "The whole family"),
        ],
      },
      dialog: [
        d("A", "Hello! Are you ready to order?", "Здравствуйте! Вы готовы сделать заказ?", "Сәлеметсіз бе! Тапсырыс беруге дайынсыз ба?"),
        d("B", "Yes. I'd like the chicken salad, please.", "Да. Я бы хотела салат с курицей, пожалуйста.", "Иә. Маған тауық еті қосылған салат беріңізші."),
        d("A", "Anything to drink?", "Что-нибудь из напитков?", "Ішетін бірдеңе аласыз ба?"),
        d("B", "A cup of green tea, please.", "Чашку зелёного чая, пожалуйста.", "Бір кесе көк шай, өтінемін."),
        d("A", "Would you like some dessert?", "Хотите десерт?", "Десерт қалайсыз ба?"),
        d("B", "Yes, a piece of honey cake, please.", "Да, кусочек медового торта, пожалуйста.", "Иә, бір кесек бал торты, өтінемін."),
        d("A", "Is that everything?", "Это всё?", "Осы ма, басқа ештеңе керек емес пе?"),
        d("B", "Yes, thank you. Can I pay by card?", "Да, спасибо. Можно оплатить картой?", "Иә, рахмет. Картамен төлеуге бола ма?"),
        d("A", "Of course.", "Конечно.", "Әрине."),
      ],
      speaking: {
        ru: "Расскажи, что ты обычно ешь на завтрак, обед и ужин. Затем разыграй заказ в кафе: напиток, основное блюдо и десерт.",
        kk: "Таңғы, түскі және кешкі асқа әдетте не жейтініңді айт. Содан кейін кафеде тапсырыс беруді ойнап көр: сусын, негізгі тағам және десерт.",
        phrases: ["I'd like …, please.", "Can I have some water?", "For breakfast I usually have …", "It's delicious!", "I'm hungry.", "Can I pay by card?"],
      },
      writing: {
        ru: "Напиши рецепт своего любимого блюда или опиши свой обычный рацион за день. Используй some, any, much, many и слова a cup of / a piece of.",
        kk: "Сүйікті тағамыңның рецептін жаз немесе бір күндік әдеттегі асыңды сипатта. some, any, much, many және a cup of / a piece of тіркестерін қолдан.",
        minWords: 50,
      },
    },
    {
      id: "A1-daily-life", level: "A1", n: 4, cat: "verbs", grammar: null,
      title: { ru: "Повседневная жизнь", kk: "Күнделікті өмір", en: "Daily life" },
      theory: {
        ru: `<p>Чтобы рассказать о своём дне, нужны <b>глаголы распорядка дня</b>, <b>время</b> и <b>наречия частоты</b>.</p>
<p><b>Распорядок дня</b>: wake up (просыпаться), get up (вставать), take a shower (принимать душ), get dressed (одеваться), have breakfast (завтракать), go to university (идти в университет), have lunch (обедать), come home (приходить домой), do homework (делать домашнее задание), cook dinner (готовить ужин), watch TV (смотреть телевизор), go to bed (ложиться спать).</p>
<p><b>Время</b>: What time is it? — It's seven o'clock (7:00), half past seven (7:30), quarter past eight (8:15), quarter to nine (8:45). Предлоги: <b>at</b> 7 o'clock, <b>in</b> the morning / afternoon / evening, <b>at</b> night, <b>on</b> Monday.</p>
<p><b>Наречия частоты</b> показывают, как часто что-то происходит:</p>
<table><tr><th>Слово</th><th>Значение</th></tr>
<tr><td>always</td><td>всегда (100%)</td></tr>
<tr><td>usually</td><td>обычно</td></tr>
<tr><td>often</td><td>часто</td></tr>
<tr><td>sometimes</td><td>иногда</td></tr>
<tr><td>rarely</td><td>редко</td></tr>
<tr><td>never</td><td>никогда (0%)</td></tr></table>
<p><b>Место в предложении</b>: перед основным глаголом, но после <b>am / is / are</b>.</p>
<ul><li>I <b>usually</b> get up at seven.</li>
<li>She <b>never</b> drinks coffee.</li>
<li>I am <b>always</b> tired on Mondays.</li></ul>
<p>Не забывай: с he / she / it глагол получает <b>-s</b>: she gets up, he goes, she watches. В английском одно отрицание: I <b>never</b> eat meat (не «I don't never»).</p>`,
        kk: `<p>Өз күніңді айтып беру үшін <b>күн тәртібі етістіктері</b>, <b>уақыт</b> және <b>жиілік үстеулері</b> керек.</p>
<p><b>Күн тәртібі</b>: wake up (ояну), get up (төсектен тұру), take a shower (душқа түсу), get dressed (киіну), have breakfast (таңғы ас ішу), go to university (университетке бару), have lunch (түскі ас ішу), come home (үйге келу), do homework (үй тапсырмасын орындау), cook dinner (кешкі ас әзірлеу), watch TV (теледидар көру), go to bed (ұйықтауға жату).</p>
<p><b>Уақыт</b>: What time is it? — It's seven o'clock (7:00), half past seven (7:30), quarter past eight (8:15), quarter to nine (8:45). Предлогтар: <b>at</b> 7 o'clock, <b>in</b> the morning / afternoon / evening, <b>at</b> night, <b>on</b> Monday.</p>
<p><b>Жиілік үстеулері</b> бір істің қаншалықты жиі болатынын көрсетеді:</p>
<table><tr><th>Сөз</th><th>Мағынасы</th></tr>
<tr><td>always</td><td>әрдайым (100%)</td></tr>
<tr><td>usually</td><td>әдетте</td></tr>
<tr><td>often</td><td>жиі</td></tr>
<tr><td>sometimes</td><td>кейде</td></tr>
<tr><td>rarely</td><td>сирек</td></tr>
<tr><td>never</td><td>ешқашан (0%)</td></tr></table>
<p><b>Сөйлемдегі орны</b>: негізгі етістіктің алдында, бірақ <b>am / is / are</b> етістігінен кейін.</p>
<ul><li>I <b>usually</b> get up at seven.</li>
<li>She <b>never</b> drinks coffee.</li>
<li>I am <b>always</b> tired on Mondays.</li></ul>
<p>Ұмытпа: he / she / it кезінде етістікке <b>-s</b> жалғанады: she gets up, he goes, she watches. Ағылшын тілінде бір ғана болымсыздық болады: I <b>never</b> eat meat («I don't never» емес).</p>`,
      },
      examples: [
        ex("I wake up at half past six.", "Я просыпаюсь в половине седьмого.", "Мен сағат алты жарымда оянамын."),
        ex("I usually take a shower in the morning.", "Обычно я принимаю душ утром.", "Мен әдетте таңертең душқа түсемін."),
        ex("She always has breakfast with her family.", "Она всегда завтракает с семьёй.", "Ол әрдайым отбасымен бірге таңғы ас ішеді."),
        ex("We go to university by bus.", "Мы ездим в университет на автобусе.", "Біз университетке автобуспен барамыз."),
        ex("I sometimes cook dinner for my parents.", "Иногда я готовлю ужин для родителей.", "Мен кейде ата-анама кешкі ас әзірлеймін."),
        ex("He never goes to bed before midnight.", "Он никогда не ложится спать раньше полуночи.", "Ол ешқашан түн ортасына дейін ұйықтамайды."),
        ex("What time do you finish classes?", "Во сколько у тебя заканчиваются занятия?", "Сабақтарың сағат нешеде бітеді?"),
      ],
      vocab: [
        v("wake up", "/weɪk ʌp/", "просыпаться", "ояну"),
        v("get up", "/ɡet ʌp/", "вставать", "төсектен тұру"),
        v("shower", "/ˈʃaʊə/", "душ", "душ"),
        v("get dressed", "/ɡet drest/", "одеваться", "киіну"),
        v("go", "/ɡəʊ/", "идти, ехать", "бару"),
        v("work", "/wɜːk/", "работать; работа", "жұмыс істеу; жұмыс"),
        v("cook", "/kʊk/", "готовить (еду)", "тамақ пісіру"),
        v("clean", "/kliːn/", "убирать, чистить", "тазалау"),
        v("homework", "/ˈhəʊmwɜːk/", "домашнее задание", "үй тапсырмасы"),
        v("always", "/ˈɔːlweɪz/", "всегда", "әрдайым"),
        v("usually", "/ˈjuːʒuəli/", "обычно", "әдетте"),
        v("often", "/ˈɒfn/", "часто", "жиі"),
        v("sometimes", "/ˈsʌmtaɪmz/", "иногда", "кейде"),
        v("never", "/ˈnevə/", "никогда", "ешқашан"),
        v("weekend", "/ˌwiːkˈend/", "выходные", "демалыс күндері"),
      ],
      tasks: [
        ch(K.right, rk("Где правильный порядок слов?", "Сөз реті қай жерде дұрыс?"), ["I get up usually at 7.", "Usually I at 7 get up.", "I usually get up at 7.", "I get usually up at 7."], "I usually get up at 7.",
          rk("Наречие частоты ставится перед основным глаголом.", "Жиілік үстеуі негізгі етістіктің алдына қойылады.")),
        ch(K.right, rk("Где правильный порядок слов?", "Сөз реті қай жерде дұрыс?"), ["She is always late.", "She always is late.", "Always she late is.", "She is late always is."], "She is always late.",
          rk("С глаголом to be наречие стоит после него: is always.", "to be етістігімен үстеу одан кейін тұрады: is always.")),
        ch(K.gap, "My sister ___ to the gym every evening.", ["go", "goes", "going", "is go"], "goes",
          rk("she → goes (go + es).", "she → goes (go + es)."), "My sister goes to the gym every evening."),
        mt(K.match, MQ, [["get dressed", "одеваться"], ["wake up", "просыпаться"], ["go to bed", "ложиться спать"], ["do homework", "делать домашнее задание"], ["take a shower", "принимать душ"]],
          rk("Это устойчивые сочетания — запоминай их целиком.", "Бұлар тұрақты тіркестер — оларды тұтас жатта.")),
        ch(K.choose, "8:30 = ?", ["half past eight", "half to eight", "eight and half", "half past nine"], "half past eight",
          rk("8:30 — half past eight (половина после восьми).", "8:30 — half past eight (сегізден жарты сағат өтті).")),
        ch(K.gap, "I have lunch ___ 1 o'clock.", ["in", "on", "at", "by"], "at",
          rk("С точным временем — at: at 1 o'clock.", "Нақты уақытпен — at: at 1 o'clock.")),
        ch(K.ant, rk("Антоним: «always»", "Антонимі: «always»"), ["often", "usually", "never", "sometimes"], "never",
          rk("always (всегда) — never (никогда).", "always (әрдайым) — never (ешқашан).")),
        ch(K.error, rk("Найди правильное предложение", "Дұрыс сөйлемді тап"), ["I don't never drink coffee.", "I never drink coffee.", "I never don't drink coffee.", "I not never drink coffee."], "I never drink coffee.",
          rk("В английском одно отрицание: never уже значит «не… никогда».", "Ағылшын тілінде бір ғана болымсыздық: never өзі «ешқашан… емес» дегенді білдіреді.")),
        ord(K.build, rk("Составь: «Я часто делаю домашнее задание вечером.»", "Құра: «Мен үй тапсырмасын жиі кешке орындаймын.»"), "I often do my homework in the evening.",
          rk("Подлежащее + наречие + глагол + объект + время.", "Бастауыш + үстеу + етістік + толықтауыш + уақыт.")),
        inp(K.write, rk("Переведи: «Я встаю в семь.»", "Аудар: «Мен жетіде тұрамын.»"), ["I get up at seven", "I get up at 7", "I get up at seven o'clock", "I wake up at seven", "I wake up at 7"],
          rk("get up — вставать, at seven — в семь.", "get up — тұру, at seven — жетіде.")),
      ],
      text: {
        en: "Assel is a student in Astana. On weekdays she gets up at seven o'clock. She takes a shower, gets dressed and has breakfast with her roommate. At eight she goes to university by bus. Her classes finish at two. After lunch she usually works in a coffee shop for three hours. In the evening she does her homework and sometimes watches a film. She goes to bed at eleven. At the weekend she never gets up early!",
        ru: "Асель — студентка в Астане. В будние дни она встаёт в семь часов. Она принимает душ, одевается и завтракает с соседкой по комнате. В восемь она едет в университет на автобусе. Её занятия заканчиваются в два. После обеда она обычно работает в кофейне три часа. Вечером она делает домашнее задание и иногда смотрит фильм. Она ложится спать в одиннадцать. На выходных она никогда не встаёт рано!",
        kk: "Әсел — Астанадағы студент. Жұмыс күндері ол сағат жетіде тұрады. Душқа түсіп, киініп, бөлмелес құрбысымен бірге таңғы ас ішеді. Сағат сегізде университетке автобуспен барады. Оның сабақтары сағат екіде бітеді. Түскі астан кейін ол әдетте кофеханада үш сағат жұмыс істейді. Кешке үй тапсырмасын орындап, кейде фильм көреді. Ол сағат он бірде ұйықтауға жатады. Демалыс күндері ол ешқашан ерте тұрмайды!",
        questions: [
          ch(K.right, "What time does Assel get up on weekdays?", ["At six", "At seven", "At eight", "At eleven"], "At seven"),
          ch(K.right, "How does she go to university?", ["On foot", "By car", "By bus", "By metro"], "By bus"),
          ch(K.right, "Where does she work?", ["In a shop", "In a coffee shop", "At university", "In a library"], "In a coffee shop"),
          ch(K.right, "What does she never do at the weekend?", ["Watch films", "Get up early", "Cook", "Meet friends"], "Get up early"),
        ],
      },
      dialog: [
        d("A", "You look tired. What time do you get up?", "Ты выглядишь уставшей. Во сколько ты встаёшь?", "Шаршаған көрінесің. Сағат нешеде тұрасың?"),
        d("B", "At six. My classes start at eight.", "В шесть. Мои занятия начинаются в восемь.", "Алтыда. Сабақтарым сегізде басталады."),
        d("A", "That's early! Do you have breakfast?", "Это рано! Ты завтракаешь?", "Ерте екен! Таңғы ас ішесің бе?"),
        d("B", "Not always. Sometimes I just drink tea.", "Не всегда. Иногда просто пью чай.", "Әрдайым емес. Кейде тек шай ішемін."),
        d("A", "And what do you do after classes?", "А что ты делаешь после занятий?", "Ал сабақтан кейін не істейсің?"),
        d("B", "I usually go to the library and then go home.", "Обычно я иду в библиотеку, а потом домой.", "Әдетте кітапханаға барамын, содан кейін үйге қайтамын."),
        d("A", "What time do you go to bed?", "Во сколько ты ложишься спать?", "Сағат нешеде ұйықтауға жатасың?"),
        d("B", "Usually after midnight. That's the problem!", "Обычно после полуночи. В этом и проблема!", "Әдетте түн ортасынан кейін. Мәселе сонда!"),
      ],
      speaking: {
        ru: "Расскажи о своём обычном будничном дне с утра до вечера, называя время. Затем расскажи, чем отличаются твои выходные. Используй always, usually, sometimes, never.",
        kk: "Таңнан кешке дейінгі әдеттегі жұмыс күніңді уақытын атап айтып бер. Содан кейін демалыс күндерің несімен ерекшеленетінін айт. always, usually, sometimes, never сөздерін қолдан.",
        phrases: ["I usually get up at …", "Then I have breakfast.", "My classes start at …", "After classes I …", "In the evening I sometimes …", "I go to bed at …"],
      },
      writing: {
        ru: "Напиши текст «My typical day»: опиши свой день по порядку с указанием времени. Используй минимум 4 наречия частоты и слова first, then, after that.",
        kk: "«My typical day» мәтінін жаз: күніңді уақытымен ретімен сипатта. Кемінде 4 жиілік үстеуін және first, then, after that сөздерін қолдан.",
        minWords: 60,
      },
    },
    {
      id: "A1-word-order", level: "A1", n: 5, cat: null, grammar: "word-order",
      title: { ru: "Простые предложения", kk: "Жай сөйлемдер", en: "Simple sentences" },
      theory: {
        ru: `<p>В русском и казахском языках порядок слов довольно свободный. В английском он <b>строгий</b>: от порядка зависит смысл. «The cat sees the dog» и «The dog sees the cat» — разные вещи.</p>
<p><b>Основная схема</b> утвердительного предложения:</p>
<table><tr><th>Кто? (подлежащее)</th><th>Что делает? (глагол)</th><th>Что? Кого?</th><th>Где?</th><th>Когда?</th></tr>
<tr><td>I</td><td>read</td><td>books</td><td>in the library</td><td>every day.</td></tr>
<tr><td>My sister</td><td>studies</td><td>English</td><td>at home</td><td>in the evening.</td></tr></table>
<p>Обрати внимание: в казахском глагол стоит в конце (Мен кітап оқимын), а в английском — сразу после подлежащего: I <b>read</b> books.</p>
<p><b>Важные правила</b>:</p>
<ul><li>В каждом предложении должно быть <b>подлежащее</b>. Если «деятеля» нет, ставят <b>it</b>: <b>It</b> is cold. <b>It</b> is Monday.</li>
<li>В каждом предложении должен быть <b>глагол</b>. По-русски «Я студентка», а по-английски нужен глагол to be: I <b>am</b> a student.</li>
<li><b>Прилагательное</b> стоит перед существительным: a <b>beautiful</b> city.</li>
<li><b>Место</b> обычно идёт перед <b>временем</b>: I work <b>at home</b> <b>on Fridays</b>.</li></ul>
<p><b>Вопросы и отрицания</b> строятся с помощью вспомогательных слов (am / is / are, do / does): <b>Do</b> you like tea? I <b>don't</b> like coffee. В вопросе вспомогательное слово стоит <b>перед</b> подлежащим.</p>
<p><b>Союзы</b> соединяют простые предложения: <b>and</b> (и), <b>but</b> (но), <b>or</b> (или), <b>because</b> (потому что), <b>so</b> (поэтому).</p>`,
        kk: `<p>Орыс және қазақ тілдерінде сөз реті едәуір еркін. Ағылшын тілінде ол <b>қатаң</b>: мағына сөз ретіне байланысты. «The cat sees the dog» мен «The dog sees the cat» — әртүрлі нәрсе.</p>
<p>Хабарлы сөйлемнің <b>негізгі үлгісі</b>:</p>
<table><tr><th>Кім? (бастауыш)</th><th>Не істейді? (етістік)</th><th>Нені? Кімді?</th><th>Қайда?</th><th>Қашан?</th></tr>
<tr><td>I</td><td>read</td><td>books</td><td>in the library</td><td>every day.</td></tr>
<tr><td>My sister</td><td>studies</td><td>English</td><td>at home</td><td>in the evening.</td></tr></table>
<p>Назар аудар: қазақ тілінде етістік сөйлемнің соңында тұрады (Мен кітап оқимын), ал ағылшын тілінде бастауыштан кейін бірден келеді: I <b>read</b> books.</p>
<p><b>Маңызды ережелер</b>:</p>
<ul><li>Әр сөйлемде <b>бастауыш</b> болуы керек. Егер «іс-әрекет иесі» болмаса, <b>it</b> қойылады: <b>It</b> is cold. <b>It</b> is Monday.</li>
<li>Әр сөйлемде <b>етістік</b> болуы керек. Қазақша «Мен студентпін», ал ағылшынша to be етістігі керек: I <b>am</b> a student.</li>
<li><b>Сын есім</b> зат есімнің алдында тұрады: a <b>beautiful</b> city.</li>
<li><b>Орын</b> әдетте <b>уақыттың</b> алдында тұрады: I work <b>at home</b> <b>on Fridays</b>.</li></ul>
<p><b>Сұраулы және болымсыз сөйлемдер</b> көмекші сөздер (am / is / are, do / does) арқылы жасалады: <b>Do</b> you like tea? I <b>don't</b> like coffee. Сұрақта көмекші сөз бастауыштың <b>алдында</b> тұрады.</p>
<p><b>Шылаулар</b> жай сөйлемдерді байланыстырады: <b>and</b> (және), <b>but</b> (бірақ), <b>or</b> (немесе), <b>because</b> (өйткені), <b>so</b> (сондықтан).</p>`,
      },
      examples: [
        ex("I read books in the library every day.", "Я читаю книги в библиотеке каждый день.", "Мен күн сайын кітапханада кітап оқимын."),
        ex("My friend lives in a beautiful city.", "Моя подруга живёт в красивом городе.", "Менің құрбым әдемі қалада тұрады."),
        ex("It is cold today.", "Сегодня холодно.", "Бүгін суық."),
        ex("We study English at university on Mondays.", "По понедельникам мы изучаем английский в университете.", "Дүйсенбі сайын біз университетте ағылшын тілін оқимыз."),
        ex("I like tea, but my sister likes coffee.", "Я люблю чай, а моя сестра любит кофе.", "Мен шайды ұнатамын, ал әпкем кофені ұнатады."),
        ex("Do you speak English?", "Ты говоришь по-английски?", "Сен ағылшынша сөйлейсің бе?"),
        ex("I'm tired because I work a lot.", "Я устала, потому что много работаю.", "Мен шаршадым, өйткені көп жұмыс істеймін."),
      ],
      vocab: [
        v("sentence", "/ˈsentəns/", "предложение", "сөйлем"),
        v("question", "/ˈkwestʃən/", "вопрос", "сұрақ"),
        v("answer", "/ˈɑːnsə/", "ответ; отвечать", "жауап; жауап беру"),
        v("and", "/ænd/", "и", "және"),
        v("but", "/bʌt/", "но", "бірақ"),
        v("or", "/ɔː/", "или", "немесе"),
        v("because", "/bɪˈkɒz/", "потому что", "өйткені"),
        v("so", "/səʊ/", "поэтому, так", "сондықтан"),
        v("every", "/ˈevri/", "каждый", "әр, күн сайын (every day)"),
        v("today", "/təˈdeɪ/", "сегодня", "бүгін"),
        v("here", "/hɪə/", "здесь", "мұнда"),
        v("there", "/ðeə/", "там", "онда"),
        v("very", "/ˈveri/", "очень", "өте"),
        v("beautiful", "/ˈbjuːtɪfl/", "красивый", "әдемі"),
      ],
      tasks: [
        ord(K.build, rk("Составь: «Я изучаю английский каждый день.»", "Құра: «Мен ағылшын тілін күн сайын оқимын.»"), "I study English every day.",
          rk("Кто + что делает + что + когда.", "Кім + не істейді + нені + қашан.")),
        ord(K.build, rk("Составь: «Моя мама работает в больнице.»", "Құра: «Менің анам ауруханада жұмыс істейді.»"), "My mother works in a hospital.",
          rk("Глагол сразу после подлежащего, место — в конце.", "Етістік бастауыштан кейін бірден, орын — соңында.")),
        ch(K.error, rk("Найди правильное предложение", "Дұрыс сөйлемді тап"), ["Is cold today.", "It is cold today.", "Cold is today.", "Today cold."], "It is cold today.",
          rk("В английском нужно подлежащее: It is cold.", "Ағылшын тілінде бастауыш керек: It is cold.")),
        ch(K.error, rk("Найди правильное предложение", "Дұрыс сөйлемді тап"), ["I a student.", "I am a student.", "I student am.", "Am I student."], "I am a student.",
          rk("Нужен глагол am: I am a student.", "am етістігі керек: I am a student.")),
        ch(K.right, rk("Где правильный порядок?", "Қай жерде рет дұрыс?"), ["a city beautiful", "a beautiful city", "beautiful a city", "city a beautiful"], "a beautiful city",
          rk("Прилагательное перед существительным.", "Сын есім зат есімнің алдында.")),
        ch(K.right, rk("Где правильный порядок?", "Қай жерде рет дұрыс?"), ["I work on Fridays at home.", "I work at home on Fridays.", "I at home work on Fridays.", "On Fridays at home I work."], "I work at home on Fridays.",
          rk("Обычно сначала место, потом время.", "Әдетте алдымен орын, содан кейін уақыт.")),
        ch(K.gap, "I like pizza, ___ I don't like burgers.", ["and", "but", "or", "because"], "but",
          rk("but — противопоставление: «но».", "but — қарсылықты: «бірақ»."), "I like pizza, but I don't like burgers."),
        ch(K.gap, "I'm hungry, ___ I want to eat.", ["but", "or", "so", "because"], "so",
          rk("so — следствие: «поэтому».", "so — салдар: «сондықтан».")),
        inp(K.write, rk("Переведи: «Сегодня понедельник.»", "Аудар: «Бүгін дүйсенбі.»"), ["It is Monday today", "It's Monday today", "Today is Monday", "It is Monday", "It's Monday"],
          rk("It is Monday (today). / Today is Monday.", "It is Monday (today). / Today is Monday.")),
        ord(K.build, rk("Составь вопрос: «Ты любишь чай?»", "Сұрақ құра: «Сен шайды ұнатасың ба?»"), "Do you like tea?",
          rk("Вопрос: Do + подлежащее + глагол.", "Сұрақ: Do + бастауыш + етістік.")),
      ],
      text: {
        en: "My name is Moldir. I am a student. I live in Karaganda with my parents. Every morning I drink tea and eat a sandwich. Then I go to university by bus. I study economics. It is a difficult subject, but I like it. My best friend is Aidana. She studies with me. We often have lunch together. In the evening I read books or watch films. I am happy here because I have good friends.",
        ru: "Меня зовут Мольдир. Я студентка. Я живу в Караганде с родителями. Каждое утро я пью чай и ем бутерброд. Потом я еду в университет на автобусе. Я изучаю экономику. Это трудный предмет, но он мне нравится. Моя лучшая подруга — Айдана. Она учится со мной. Мы часто обедаем вместе. Вечером я читаю книги или смотрю фильмы. Мне здесь хорошо, потому что у меня есть хорошие друзья.",
        kk: "Менің атым Мөлдір. Мен студентпін. Қарағандыда ата-анаммен бірге тұрамын. Күн сайын таңертең шай ішіп, бутерброд жеймін. Содан кейін университетке автобуспен барамын. Мен экономика оқимын. Бұл — қиын пән, бірақ маған ұнайды. Менің ең жақын құрбым — Айдана. Ол менімен бірге оқиды. Біз жиі бірге түскі ас ішеміз. Кешке кітап оқимын немесе фильм көремін. Маған мұнда жақсы, өйткені менің жақсы достарым бар.",
        questions: [
          ch(K.right, "Where does Moldir live?", ["In Almaty", "In Karaganda", "In Astana", "In Taraz"], "In Karaganda"),
          ch(K.right, "What does she study?", ["Law", "Economics", "English", "Medicine"], "Economics"),
          ch(K.right, "Who is Aidana?", ["Her sister", "Her teacher", "Her best friend", "Her mother"], "Her best friend"),
          ch(K.right, "Why is Moldir happy?", ["Because she has good friends", "Because it is summer", "Because she is rich", "Because she lives alone"], "Because she has good friends"),
        ],
      },
      dialog: [
        d("A", "Do you live here?", "Ты живёшь здесь?", "Сен осында тұрасың ба?"),
        d("B", "Yes, I live near the university.", "Да, я живу рядом с университетом.", "Иә, университеттің жанында тұрамын."),
        d("A", "Do you like this city?", "Тебе нравится этот город?", "Саған бұл қала ұнай ма?"),
        d("B", "Yes, it is very beautiful, but it is cold in winter.", "Да, он очень красивый, но зимой холодно.", "Иә, ол өте әдемі, бірақ қыста суық."),
        d("A", "Do you study or work?", "Ты учишься или работаешь?", "Оқисың ба, әлде жұмыс істейсің бе?"),
        d("B", "I study, and I work on Saturdays.", "Я учусь, а по субботам работаю.", "Оқимын, ал сенбі күндері жұмыс істеймін."),
        d("A", "Where do you work?", "Где ты работаешь?", "Қайда жұмыс істейсің?"),
        d("B", "In a bookshop, because I love books.", "В книжном магазине, потому что люблю книги.", "Кітап дүкенінде, өйткені кітапты жақсы көремін."),
      ],
      speaking: {
        ru: "Скажи вслух 6 простых предложений о себе по схеме «кто — что делает — что — где — когда». Затем соедини их союзами and, but, because.",
        kk: "Өзің туралы «кім — не істейді — нені — қайда — қашан» үлгісімен 6 жай сөйлемді дауыстап айт. Содан кейін оларды and, but, because шылауларымен байланыстыр.",
        phrases: ["I live in …", "I study … at …", "It is very …", "I like …, but I don't like …", "I'm happy because …", "Do you …?"],
      },
      writing: {
        ru: "Напиши 8 предложений о своём городе и своей жизни. Проверь: в каждом есть подлежащее и глагол? Используй and, but, so, because хотя бы по одному разу.",
        kk: "Қалаң және өмірің туралы 8 сөйлем жаз. Тексер: әр сөйлемде бастауыш пен етістік бар ма? and, but, so, because шылауларын кемінде бір реттен қолдан.",
        minWords: 50,
      },
    },
    {
      id: "A1-to-be", level: "A1", n: 6, cat: null, grammar: "to-be",
      title: { ru: "Глагол to be", kk: "To be етістігі", en: "The verb to be" },
      theory: {
        ru: `<p>Глагол <b>to be</b> значит «быть, являться, находиться». В русском языке в настоящем времени он обычно пропускается («Я студентка»), а в английском <b>обязателен</b>: I <b>am</b> a student.</p>
<p>В настоящем времени у него три формы:</p>
<table><tr><th>Утверждение</th><th>Отрицание</th><th>Вопрос</th></tr>
<tr><td>I <b>am</b> (I'm)</td><td>I am not (I'm not)</td><td><b>Am</b> I…?</td></tr>
<tr><td>he / she / it <b>is</b> (she's)</td><td>is not (isn't)</td><td><b>Is</b> she…?</td></tr>
<tr><td>you / we / they <b>are</b> (we're)</td><td>are not (aren't)</td><td><b>Are</b> they…?</td></tr></table>
<p><b>Когда используется to be</b>:</p>
<ul><li>кто ты, профессия: She <b>is</b> a doctor.</li>
<li>откуда: We <b>are</b> from Kazakhstan.</li>
<li>возраст: I <b>am</b> 19.</li>
<li>описание, чувства: The city <b>is</b> beautiful. I <b>am</b> tired.</li>
<li>место: The keys <b>are</b> on the table.</li></ul>
<p><b>Вопрос</b>: глагол выходит вперёд — <b>Are</b> you a student? Краткий ответ: Yes, I <b>am</b>. / No, I'<b>m not</b>. (В положительном кратком ответе сокращение не используют: Yes, I am — не «Yes, I'm».)</p>
<p><b>Типичные ошибки</b>:</p>
<ul><li>«I student» — нет глагола. Правильно: I <b>am</b> a student.</li>
<li>«She are» — неправильная форма. Правильно: She <b>is</b>.</li>
<li>«I have 20 years» — возраст через to be: I <b>am</b> 20.</li>
<li>«Do you are…?» — с to be не нужен do: <b>Are</b> you…?</li></ul>
<p>В прошедшем времени: I / he / she / it <b>was</b>, you / we / they <b>were</b>.</p>`,
        kk: `<p><b>To be</b> етістігі «болу, табылу» дегенді білдіреді. Қазақ тілінде осы шақта жіктік жалғау қолданылады (Мен студент<b>пін</b>), ал ағылшын тілінде бұл қызметті to be атқарады және ол <b>міндетті</b>: I <b>am</b> a student.</p>
<p>Осы шақта оның үш түрі бар:</p>
<table><tr><th>Хабарлы</th><th>Болымсыз</th><th>Сұраулы</th></tr>
<tr><td>I <b>am</b> (I'm)</td><td>I am not (I'm not)</td><td><b>Am</b> I…?</td></tr>
<tr><td>he / she / it <b>is</b> (she's)</td><td>is not (isn't)</td><td><b>Is</b> she…?</td></tr>
<tr><td>you / we / they <b>are</b> (we're)</td><td>are not (aren't)</td><td><b>Are</b> they…?</td></tr></table>
<p><b>To be қашан қолданылады</b>:</p>
<ul><li>кім екенің, мамандығың: She <b>is</b> a doctor.</li>
<li>қайдан: We <b>are</b> from Kazakhstan.</li>
<li>жас: I <b>am</b> 19.</li>
<li>сипаттама, сезім: The city <b>is</b> beautiful. I <b>am</b> tired.</li>
<li>орын: The keys <b>are</b> on the table.</li></ul>
<p><b>Сұрақ</b>: етістік алға шығады — <b>Are</b> you a student? Қысқа жауап: Yes, I <b>am</b>. / No, I'<b>m not</b>. (Болымды қысқа жауапта қысқартылған түр қолданылмайды: Yes, I am — «Yes, I'm» емес.)</p>
<p><b>Жиі кездесетін қателер</b>:</p>
<ul><li>«I student» — етістік жоқ. Дұрысы: I <b>am</b> a student.</li>
<li>«She are» — түрі қате. Дұрысы: She <b>is</b>.</li>
<li>«I have 20 years» — жас to be арқылы айтылады: I <b>am</b> 20.</li>
<li>«Do you are…?» — to be етістігімен do керек емес: <b>Are</b> you…?</li></ul>
<p>Өткен шақта: I / he / she / it <b>was</b>, you / we / they <b>were</b>.</p>`,
      },
      examples: [
        ex("I am a student at Satbayev University.", "Я студентка Университета Сатпаева.", "Мен Сәтбаев университетінің студентімін."),
        ex("She is from Kostanay.", "Она из Костаная.", "Ол Қостанайдан."),
        ex("We are not tired.", "Мы не устали.", "Біз шаршаған жоқпыз."),
        ex("Is your sister at home? — Yes, she is.", "Твоя сестра дома? — Да.", "Әпкең үйде ме? — Иә, үйде."),
        ex("They aren't in the classroom. They're in the café.", "Их нет в аудитории. Они в кафе.", "Олар аудиторияда емес. Олар кафеде."),
        ex("It's very hot today.", "Сегодня очень жарко.", "Бүгін өте ыстық."),
        ex("Are you ready? — No, I'm not.", "Ты готова? — Нет.", "Дайынсың ба? — Жоқ, дайын емеспін."),
        ex("I was at home yesterday.", "Вчера я была дома.", "Кеше мен үйде болдым."),
      ],
      vocab: [
        v("be", "/biː/", "быть, являться, находиться", "болу"),
        v("happy", "/ˈhæpi/", "счастливый, довольный", "бақытты, қуанышты"),
        v("tired", "/ˈtaɪəd/", "уставший", "шаршаған"),
        v("busy", "/ˈbɪzi/", "занятой", "бос емес, қолы тимейді"),
        v("ready", "/ˈredi/", "готовый", "дайын"),
        v("late", "/leɪt/", "поздний; опоздавший", "кеш, кешіккен"),
        v("hot", "/hɒt/", "горячий, жаркий", "ыстық"),
        v("cold", "/kəʊld/", "холодный", "суық"),
        v("young", "/jʌŋ/", "молодой", "жас"),
        v("old", "/əʊld/", "старый", "кәрі, ескі"),
        v("married", "/ˈmærid/", "женатый, замужем", "үйленген, тұрмыста"),
        v("hungry", "/ˈhʌŋɡri/", "голодный", "аш"),
        v("angry", "/ˈæŋɡri/", "злой, сердитый", "ашулы"),
        v("sure", "/ʃʊə/", "уверенный", "сенімді"),
      ],
      tasks: [
        ch(K.gap, "She ___ a nurse.", ["am", "is", "are", "be"], "is",
          rk("she → is.", "she → is."), "She is a nurse."),
        ch(K.gap, "We ___ from Kazakhstan.", ["am", "is", "are", "be"], "are",
          rk("we → are.", "we → are.")),
        ch(K.gap, "I ___ nineteen years old.", ["am", "is", "are", "have"], "am",
          rk("Возраст через to be: I am 19.", "Жас to be арқылы айтылады: I am 19.")),
        inp(K.gap, "They ___ (not) at home. (сокращённо / қысқартып)", ["aren't", "are not", "'re not", "re not"],
          rk("they + are not = aren't / they're not.", "they + are not = aren't / they're not.")),
        ord(K.build, rk("Составь вопрос: «Ты студентка?»", "Сұрақ құра: «Сен студентсің бе?»"), "Are you a student?",
          rk("В вопросе are ставится перед подлежащим.", "Сұрақта are бастауыштың алдына қойылады.")),
        ch(K.dialog, "— Is Dana your sister? — Yes, …", ["she is.", "she's.", "she does.", "is she."], "she is.",
          rk("Краткий положительный ответ без сокращения: Yes, she is.", "Болымды қысқа жауап қысқартусыз айтылады: Yes, she is.")),
        ch(K.error, rk("Найди правильное предложение", "Дұрыс сөйлемді тап"), ["Do you are tired?", "Are you tired?", "You are tired?", "Is you tired?"], "Are you tired?",
          rk("С to be вопрос строится без do: Are you…?", "to be етістігімен сұрақ do-сыз құрылады: Are you…?")),
        ch(K.error, rk("Где ошибка?", "Қате қайда?"), ["My parents are teachers.", "The book is on the table.", "My brother are a doctor.", "I am hungry."], "My brother are a doctor.",
          rk("brother = he → is: My brother is a doctor.", "brother = he → is: My brother is a doctor.")),
        inp(K.write, rk("Переведи: «Я устала.»", "Аудар: «Мен шаршадым.»"), ["I am tired", "I'm tired", "I am so tired", "I'm so tired", "I am very tired", "I'm very tired"],
          rk("Состояние передаётся через to be: I'm tired.", "Күй to be арқылы беріледі: I'm tired.")),
        ch(K.ant, rk("Антоним: «hot»", "Антонимі: «hot»"), ["cold", "tired", "busy", "late"], "cold",
          rk("hot — горячий, жаркий; cold — холодный.", "hot — ыстық; cold — суық.")),
      ],
      text: {
        en: "Hi, I'm Kamila. I'm twenty and I'm a student in Almaty. I'm from Kostanay, so my family isn't here. My parents are teachers. My brother Aibek is fifteen. He is a schoolboy and he is very funny. My roommate is Ayana. She is from Shymkent. Our room is small, but it is warm and cosy. Today is Sunday. We aren't busy, so we are happy. Are you a student too?",
        ru: "Привет, я Камила. Мне двадцать, я студентка в Алматы. Я из Костаная, поэтому моей семьи здесь нет. Мои родители — учителя. Моему брату Айбеку пятнадцать. Он школьник, и он очень смешной. Моя соседка по комнате — Аяна. Она из Шымкента. Наша комната маленькая, но тёплая и уютная. Сегодня воскресенье. Мы не заняты, поэтому мы счастливы. Ты тоже студентка?",
        kk: "Сәлем, мен Камиламын. Жиырма жастамын, Алматыда студентпін. Мен Қостанайданмын, сондықтан отбасым мұнда емес. Ата-анам — мұғалімдер. Інім Айбек он бес жаста. Ол — оқушы және өте күлдіргі. Менің бөлмелес құрбым — Аяна. Ол Шымкенттен. Біздің бөлмеміз шағын, бірақ жылы әрі жайлы. Бүгін жексенбі. Қолымыз бос, сондықтан көңіліміз көтеріңкі. Сен де студентсің бе?",
        questions: [
          ch(K.right, "Where is Kamila from?", ["Almaty", "Kostanay", "Shymkent", "Astana"], "Kostanay"),
          ch(K.right, "What are her parents?", ["Doctors", "Teachers", "Students", "Engineers"], "Teachers"),
          ch(K.right, "How old is Aibek?", ["Twenty", "Fifteen", "Twelve", "Nineteen"], "Fifteen"),
          ch(K.right, "What is their room like?", ["Big and cold", "Small but cosy", "New and big", "Dark"], "Small but cosy"),
        ],
      },
      dialog: [
        d("A", "Excuse me, are you Ms Ospanova?", "Простите, вы госпожа Оспанова?", "Кешіріңіз, сіз Оспанова ханымсыз ба?"),
        d("B", "No, I'm not. I'm a student here.", "Нет. Я здесь студентка.", "Жоқ. Мен мұнда студентпін."),
        d("A", "Oh, sorry! Is she in room twelve?", "Ой, извините! Она в двенадцатой аудитории?", "О, кешіріңіз! Ол он екінші аудиторияда ма?"),
        d("B", "No, she isn't. She's in the office.", "Нет. Она в кабинете.", "Жоқ. Ол кабинетте."),
        d("A", "Where is the office?", "Где кабинет?", "Кабинет қайда?"),
        d("B", "It's on the third floor, next to the library.", "На третьем этаже, рядом с библиотекой.", "Үшінші қабатта, кітапхананың жанында."),
        d("A", "Thank you! Are you a first-year student?", "Спасибо! Ты студентка первого курса?", "Рахмет! Сен бірінші курс студентісің бе?"),
        d("B", "Yes, I am. We're in the same group, I think!", "Да. Кажется, мы в одной группе!", "Иә. Менің ойымша, біз бір топтамыз!"),
      ],
      speaking: {
        ru: "Опиши себя и двух близких людей с помощью to be: кто они, откуда, сколько им лет, какие они. Затем задай подруге 5 вопросов с Are you…? / Is she…?",
        kk: "To be арқылы өзіңді және екі жақын адамыңды сипатта: олар кім, қайдан, жасы нешеде, қандай. Содан кейін құрбыңа Are you…? / Is she…? арқылы 5 сұрақ қой.",
        phrases: ["I'm a student.", "She is from …", "They are very kind.", "Are you busy?", "Yes, I am. / No, I'm not.", "It isn't far."],
      },
      writing: {
        ru: "Напиши о себе и своих одногруппницах 8–10 предложений с am / is / are, включая 2 отрицания и 2 вопроса.",
        kk: "Өзің және курстастарың туралы am / is / are қатысқан 8–10 сөйлем жаз: оның ішінде 2 болымсыз сөйлем және 2 сұрақ болсын.",
        minWords: 50,
      },
    },
    {
      id: "A1-present-simple", level: "A1", n: 7, cat: null, grammar: "present-simple",
      title: { ru: "Present Simple", kk: "Present Simple", en: "Present Simple" },
      theory: {
        ru: `<p><b>Present Simple</b> — простое настоящее время. Оно описывает то, что происходит <b>регулярно</b>, привычки, факты и расписания.</p>
<ul><li>Привычки: I drink coffee every morning.</li>
<li>Факты: Water boils at 100 degrees.</li>
<li>Постоянное: She lives in Astana.</li>
<li>Расписание: The train leaves at 9.</li></ul>
<p><b>Маркеры</b>: always, usually, often, sometimes, never, every day, every week, on Mondays.</p>
<table><tr><th></th><th>I / you / we / they</th><th>he / she / it</th></tr>
<tr><td>+</td><td>I <b>work</b>.</td><td>She <b>works</b>.</td></tr>
<tr><td>−</td><td>I <b>don't</b> work.</td><td>She <b>doesn't</b> work.</td></tr>
<tr><td>?</td><td><b>Do</b> you work?</td><td><b>Does</b> she work?</td></tr></table>
<p><b>Окончание -s у he / she / it</b>:</p>
<ul><li>обычно + <b>s</b>: works, reads, likes</li>
<li>после s, sh, ch, x, o + <b>es</b>: watches, washes, goes, does</li>
<li>согласная + y → <b>ies</b>: study — studies, but play — plays</li>
<li>исключение: have — <b>has</b></li></ul>
<p><b>Главное правило</b>: -s появляется только один раз. Если есть does / doesn't, основной глагол — без -s: She <b>doesn't work</b> (не «doesn't works»). <b>Does</b> he <b>like</b> tea? (не «likes»).</p>
<p><b>Краткие ответы</b>: Do you like it? — Yes, I do. / No, I don't. Does she study? — Yes, she does. / No, she doesn't.</p>
<p><b>Вопросы со словами</b>: Where <b>do</b> you live? What time <b>does</b> the lesson start?</p>`,
        kk: `<p><b>Present Simple</b> — жай осы шақ. Ол <b>үнемі</b> болатын әрекетті, әдеттерді, фактілерді және кестелерді сипаттайды.</p>
<ul><li>Әдеттер: I drink coffee every morning.</li>
<li>Фактілер: Water boils at 100 degrees.</li>
<li>Тұрақты жағдай: She lives in Astana.</li>
<li>Кесте: The train leaves at 9.</li></ul>
<p><b>Белгі сөздер</b>: always, usually, often, sometimes, never, every day, every week, on Mondays.</p>
<table><tr><th></th><th>I / you / we / they</th><th>he / she / it</th></tr>
<tr><td>+</td><td>I <b>work</b>.</td><td>She <b>works</b>.</td></tr>
<tr><td>−</td><td>I <b>don't</b> work.</td><td>She <b>doesn't</b> work.</td></tr>
<tr><td>?</td><td><b>Do</b> you work?</td><td><b>Does</b> she work?</td></tr></table>
<p><b>he / she / it кезіндегі -s жалғауы</b>:</p>
<ul><li>әдетте + <b>s</b>: works, reads, likes</li>
<li>s, sh, ch, x, o-дан кейін + <b>es</b>: watches, washes, goes, does</li>
<li>дауыссыз + y → <b>ies</b>: study — studies, бірақ play — plays</li>
<li>ерекшелік: have — <b>has</b></li></ul>
<p><b>Басты ереже</b>: -s тек бір рет қолданылады. Егер does / doesn't болса, негізгі етістік -s-сыз тұрады: She <b>doesn't work</b> («doesn't works» емес). <b>Does</b> he <b>like</b> tea? («likes» емес).</p>
<p><b>Қысқа жауаптар</b>: Do you like it? — Yes, I do. / No, I don't. Does she study? — Yes, she does. / No, she doesn't.</p>
<p><b>Сұрау сөздерімен</b>: Where <b>do</b> you live? What time <b>does</b> the lesson start?</p>`,
      },
      examples: [
        ex("I study at university.", "Я учусь в университете.", "Мен университетте оқимын."),
        ex("She works in a bank.", "Она работает в банке.", "Ол банкте жұмыс істейді."),
        ex("We don't eat fast food.", "Мы не едим фастфуд.", "Біз фастфуд жемейміз."),
        ex("My brother doesn't like football.", "Мой брат не любит футбол.", "Ағам футболды ұнатпайды."),
        ex("Do you speak Kazakh? — Yes, I do.", "Ты говоришь по-казахски? — Да.", "Сен қазақша сөйлейсің бе? — Иә."),
        ex("Does she live near here? — No, she doesn't.", "Она живёт поблизости? — Нет.", "Ол осы маңда тұра ма? — Жоқ."),
        ex("What time does the lesson start?", "Во сколько начинается урок?", "Сабақ сағат нешеде басталады?"),
        ex("The sun rises in the east.", "Солнце встаёт на востоке.", "Күн шығыстан шығады."),
      ],
      vocab: [
        v("live", "/lɪv/", "жить", "тұру, өмір сүру"),
        v("work", "/wɜːk/", "работать", "жұмыс істеу"),
        v("study", "/ˈstʌdi/", "учиться", "оқу"),
        v("watch", "/wɒtʃ/", "смотреть", "көру, қарау"),
        v("play", "/pleɪ/", "играть", "ойнау"),
        v("drink", "/drɪŋk/", "пить", "ішу"),
        v("eat", "/iːt/", "есть, кушать", "жеу"),
        v("speak", "/spiːk/", "говорить", "сөйлеу"),
        v("start", "/stɑːt/", "начинать(ся)", "басталу, бастау"),
        v("finish", "/ˈfɪnɪʃ/", "заканчивать(ся)", "аяқтау, бітіру"),
        v("love", "/lʌv/", "любить", "жақсы көру"),
        v("hate", "/heɪt/", "ненавидеть", "жек көру"),
        v("need", "/niːd/", "нуждаться, нужно", "қажет ету"),
        v("want", "/wɒnt/", "хотеть", "қалау"),
        v("go", "/ɡəʊ/", "идти, ехать", "бару"),
      ],
      tasks: [
        ch(K.gap, "My mother ___ in a hospital.", ["work", "works", "working", "is work"], "works",
          rk("she → глагол + s: works.", "she → етістік + s: works."), "My mother works in a hospital."),
        ch(K.gap, "___ your brother play the guitar?", ["Do", "Does", "Is", "Are"], "Does",
          rk("he / she / it → Does в вопросе.", "he / she / it → сұрақта Does."), "Does your brother play the guitar?"),
        ch(K.gap, "We ___ like horror films.", ["doesn't", "don't", "aren't", "not"], "don't",
          rk("we → don't.", "we → don't.")),
        inp(K.gap, "She ___ (study) English every day.", ["studies"],
          rk("study → studies: согласная + y → ies.", "study → studies: дауыссыз + y → ies.")),
        inp(K.gap, "He ___ (watch) TV in the evening.", ["watches"],
          rk("После ch добавляем -es: watches.", "ch-тан кейін -es жалғанады: watches.")),
        ch(K.error, rk("Найди правильное предложение", "Дұрыс сөйлемді тап"), ["She doesn't works.", "She don't work.", "She doesn't work.", "She not works."], "She doesn't work.",
          rk("После doesn't глагол без -s.", "doesn't-тан кейін етістік -s-сыз тұрады.")),
        ch(K.dialog, "— Do you live in Almaty? — No, …", ["I don't.", "I doesn't.", "I'm not live.", "I not."], "I don't.",
          rk("Краткий ответ на Do you…?: Yes, I do / No, I don't.", "Do you…? сұрағына қысқа жауап: Yes, I do / No, I don't.")),
        ord(K.build, rk("Составь: «Во сколько ты встаёшь?»", "Құра: «Сен сағат нешеде тұрасың?»"), "What time do you get up?",
          rk("Вопросительное слово + do + подлежащее + глагол.", "Сұрау сөз + do + бастауыш + етістік.")),
        ch(K.tense, rk("Какое время нужно? «Я пью кофе каждое утро.»", "Қай шақ керек? «Мен күнде таңертең кофе ішемін.»"), ["Present Simple", "Present Continuous", "Past Simple", "Future Simple"], "Present Simple",
          rk("Every morning — регулярное действие, значит Present Simple.", "Every morning — тұрақты әрекет, сондықтан Present Simple.")),
        inp(K.write, rk("Переведи: «Она не говорит по-английски.»", "Аудар: «Ол ағылшынша сөйлемейді.»"), ["She doesn't speak English", "She does not speak English"],
          rk("she + doesn't + speak (без -s).", "she + doesn't + speak (-s-сыз).")),
      ],
      text: {
        en: "Zarina is twenty-one. She studies medicine in Karaganda and works part-time in a pharmacy. She gets up at six every day because her classes start at eight. Zarina doesn't drink coffee; she prefers green tea. After classes she goes to the pharmacy and works there until seven. She doesn't have much free time, but on Sundays she meets her friends and they go to the cinema. Zarina loves her future job.",
        ru: "Зарине двадцать один год. Она изучает медицину в Караганде и подрабатывает в аптеке. Она встаёт в шесть каждый день, потому что её занятия начинаются в восемь. Зарина не пьёт кофе — она предпочитает зелёный чай. После занятий она идёт в аптеку и работает там до семи. У неё мало свободного времени, но по воскресеньям она встречается с подругами, и они ходят в кино. Зарина любит свою будущую профессию.",
        kk: "Зарина жиырма бір жаста. Ол Қарағандыда медицина саласында оқиды және дәріханада қосымша жұмыс істейді. Ол күн сайын сағат алтыда тұрады, өйткені сабақтары сегізде басталады. Зарина кофе ішпейді — ол көк шайды ұнатады. Сабақтан кейін дәріханаға барып, сонда сағат жетіге дейін жұмыс істейді. Оның бос уақыты аз, бірақ жексенбі сайын құрбыларымен кездесіп, бірге киноға барады. Зарина болашақ мамандығын жақсы көреді.",
        questions: [
          ch(K.right, "What does Zarina study?", ["Law", "Medicine", "Economics", "Tourism"], "Medicine"),
          ch(K.right, "Where does she work?", ["In a hospital", "In a pharmacy", "In a café", "In a bank"], "In a pharmacy"),
          ch(K.right, "What does she drink?", ["Coffee", "Green tea", "Juice", "Milk"], "Green tea"),
          ch(K.right, "What does she do on Sundays?", ["She works", "She goes to the cinema with friends", "She studies", "She sleeps all day"], "She goes to the cinema with friends"),
        ],
      },
      dialog: [
        d("A", "Do you work, or do you only study?", "Ты работаешь или только учишься?", "Жұмыс істейсің бе, әлде тек оқисың ба?"),
        d("B", "I study and I work at weekends.", "Я учусь и работаю на выходных.", "Оқимын және демалыс күндері жұмыс істеймін."),
        d("A", "Where do you work?", "Где ты работаешь?", "Қайда жұмыс істейсің?"),
        d("B", "In a flower shop. I love flowers.", "В цветочном магазине. Я люблю цветы.", "Гүл дүкенінде. Мен гүлдерді жақсы көремін."),
        d("A", "Does your sister work there too?", "Твоя сестра тоже там работает?", "Әпкең де сонда жұмыс істей ме?"),
        d("B", "No, she doesn't. She teaches English at a school.", "Нет. Она преподаёт английский в школе.", "Жоқ. Ол мектепте ағылшын тілінен сабақ береді."),
        d("A", "Does she like her job?", "Ей нравится её работа?", "Оған жұмысы ұнай ма?"),
        d("B", "Yes, she does. She says the children are very funny.", "Да. Она говорит, что дети очень смешные.", "Иә, ұнайды. Оның айтуынша, балалар өте күлдіргі."),
      ],
      speaking: {
        ru: "Расскажи о привычках одного члена семьи или подруги: что она делает каждый день, что любит и чего не любит. Следи за окончанием -s и doesn't.",
        kk: "Отбасыңның бір мүшесінің немесе құрбыңның әдеттері туралы айт: ол күн сайын не істейді, нені ұнатады, нені ұнатпайды. -s жалғауы мен doesn't-қа назар аудар.",
        phrases: ["She usually gets up at …", "He works in …", "She doesn't like …", "Do you …?", "Yes, I do. / No, I don't.", "What time does … start?"],
      },
      writing: {
        ru: "Напиши текст о человеке, которым ты восхищаешься: где он живёт, чем занимается, какие у него привычки. Используй минимум 3 отрицания с doesn't и 2 вопроса.",
        kk: "Өзің тәнті болатын адам туралы мәтін жаз: ол қайда тұрады, немен айналысады, қандай әдеттері бар. doesn't қатысқан кемінде 3 болымсыз сөйлем және 2 сұрақ қолдан.",
        minWords: 60,
      },
    },
    /* ============================ A2 ============================ */
    {
      id: "A2-travel", level: "A2", n: 1, cat: "travel", grammar: null,
      title: { ru: "Путешествия", kk: "Саяхат", en: "Travel" },
      theory: {
        ru: `<p>В путешествии английский нужен в аэропорту, в отеле и на улице. Вот ключевые ситуации и фразы.</p>
<p><b>В аэропорту</b>: check in (регистрироваться), boarding pass (посадочный талон), passport (паспорт), luggage / baggage (багаж — неисчисляемое: <b>my luggage is</b>, не «luggages»), hand luggage (ручная кладь), gate (выход на посадку), departure (вылет), arrival (прилёт), delay (задержка).</p>
<ul><li>Where is gate 12? — Где выход 12?</li>
<li>My flight is delayed. — Мой рейс задерживается.</li>
<li>Can I take this bag on board? — Можно взять эту сумку в салон?</li></ul>
<p><b>В отеле</b>: book a room (забронировать номер), single / double room (одноместный / двухместный номер), reception (ресепшен), key card (ключ-карта), check out (выехать).</p>
<ul><li>I have a reservation. My name is… — У меня бронь. Моя фамилия…</li>
<li>Is breakfast included? — Завтрак включён?</li>
<li>What time is check-out? — Во сколько нужно выехать?</li></ul>
<p><b>На улице</b>: How can I get to the museum? — Как пройти к музею? Is it far from here? — Это далеко отсюда? Go straight, turn left / right, it's on the corner.</p>
<p><b>Глаголы</b>: <b>travel</b> (путешествовать), <b>go on a trip</b> (поехать в поездку), <b>go abroad</b> (поехать за границу — без to!), <b>visit</b> a place (посетить), <b>stay</b> at a hotel (остановиться в отеле).</p>
<p><b>Trip, journey, travel</b>: <b>trip</b> — поездка (a business trip), <b>journey</b> — сам путь (a long journey), <b>travel</b> — путешествия в целом (I love travel).</p>`,
        kk: `<p>Саяхатта ағылшын тілі әуежайда, қонақүйде және көшеде қажет болады. Міне, негізгі жағдайлар мен тіркестер.</p>
<p><b>Әуежайда</b>: check in (тіркелу), boarding pass (отырғызу талоны), passport (төлқұжат), luggage / baggage (жүк — саналмайды: <b>my luggage is</b>, «luggages» емес), hand luggage (қол жүгі), gate (отырғызу шығысы), departure (ұшып шығу), arrival (ұшып келу), delay (кешігу).</p>
<ul><li>Where is gate 12? — 12-ші шығыс қайда?</li>
<li>My flight is delayed. — Менің рейсім кешігіп жатыр.</li>
<li>Can I take this bag on board? — Бұл сөмкені салонға алуға бола ма?</li></ul>
<p><b>Қонақүйде</b>: book a room (бөлме брондау), single / double room (бір орындық / екі орындық бөлме), reception (қабылдау орны), key card (кілт-карта), check out (қонақүйден шығу).</p>
<ul><li>I have a reservation. My name is… — Менің броным бар. Тегім…</li>
<li>Is breakfast included? — Таңғы ас кіре ме?</li>
<li>What time is check-out? — Сағат нешеде шығу керек?</li></ul>
<p><b>Көшеде</b>: How can I get to the museum? — Мұражайға қалай баруға болады? Is it far from here? — Бұл жерден алыс па? Go straight, turn left / right, it's on the corner.</p>
<p><b>Етістіктер</b>: <b>travel</b> (саяхаттау), <b>go on a trip</b> (сапарға шығу), <b>go abroad</b> (шетелге бару — to-сыз!), <b>visit</b> a place (бір жерге бару), <b>stay</b> at a hotel (қонақүйге тоқтау).</p>
<p><b>Trip, journey, travel</b>: <b>trip</b> — сапар (a business trip), <b>journey</b> — жолдың өзі (a long journey), <b>travel</b> — жалпы саяхат (I love travel).</p>`,
      },
      examples: [
        ex("I'd like to check in, please. Here is my passport.", "Я хотела бы зарегистрироваться. Вот мой паспорт.", "Тіркелгім келеді. Міне, төлқұжатым."),
        ex("Our flight is delayed by two hours.", "Наш рейс задерживается на два часа.", "Біздің рейсіміз екі сағатқа кешігеді."),
        ex("I have a reservation for two nights.", "У меня бронь на две ночи.", "Менің екі түнге броным бар."),
        ex("Is breakfast included in the price?", "Завтрак включён в стоимость?", "Таңғы ас бағаға кіре ме?"),
        ex("How can I get to the old town?", "Как добраться до старого города?", "Ескі қалаға қалай баруға болады?"),
        ex("Last summer we went abroad for the first time.", "Прошлым летом мы впервые поехали за границу.", "Өткен жазда біз алғаш рет шетелге бардық."),
        ex("Have a good trip!", "Хорошей поездки!", "Сапарың сәтті болсын!"),
      ],
      vocab: [
        v("travel", "/ˈtrævl/", "путешествовать; путешествия", "саяхаттау; саяхат"),
        v("trip", "/trɪp/", "поездка", "сапар"),
        v("journey", "/ˈdʒɜːni/", "путь, поездка", "жол, сапар"),
        v("passport", "/ˈpɑːspɔːt/", "паспорт", "төлқұжат"),
        v("ticket", "/ˈtɪkɪt/", "билет", "билет"),
        v("flight", "/flaɪt/", "рейс, полёт", "рейс, ұшу"),
        v("luggage", "/ˈlʌɡɪdʒ/", "багаж", "жүк, багаж"),
        v("airport", "/ˈeəpɔːt/", "аэропорт", "әуежай"),
        v("hotel", "/həʊˈtel/", "отель", "қонақүй"),
        v("reservation", "/ˌrezəˈveɪʃn/", "бронь", "брондау"),
        v("abroad", "/əˈbrɔːd/", "за границей, за границу", "шетелде, шетелге"),
        v("map", "/mæp/", "карта", "карта"),
        v("sightseeing", "/ˈsaɪtsiːɪŋ/", "осмотр достопримечательностей", "көрікті жерлерді аралау"),
        v("delay", "/dɪˈleɪ/", "задержка; задерживать", "кешігу; кешіктіру"),
        v("departure", "/dɪˈpɑːtʃə/", "отправление, вылет", "жөнелу, ұшып шығу"),
        v("arrival", "/əˈraɪvl/", "прибытие, прилёт", "келу, ұшып келу"),
      ],
      tasks: [
        mt(K.match, MQ, [["luggage", "багаж"], ["boarding pass", "посадочный талон"], ["departure", "вылет"], ["arrival", "прилёт"], ["delay", "задержка"]],
          rk("Эти слова ты увидишь на табло в любом аэропорту.", "Бұл сөздерді кез келген әуежайдың таблосынан көресің.")),
        ch(K.error, rk("Найди правильное предложение", "Дұрыс сөйлемді тап"), ["My luggages are heavy.", "My luggage is heavy.", "My luggage are heavy.", "My luggages is heavy."], "My luggage is heavy.",
          rk("luggage — неисчисляемое: без -s, глагол is.", "luggage — саналмайтын: -s жалғанбайды, етістік is.")),
        ch(K.gap, "Next year I want to go ___ .", ["to abroad", "abroad", "in abroad", "at abroad"], "abroad",
          rk("go abroad — без предлога to.", "go abroad — to предлогынсыз.")),
        ch(K.gap, "We stayed ___ a nice hotel near the sea.", ["in", "on", "to", "by"], "in",
          rk("stay in / at a hotel.", "stay in / at a hotel."), "We stayed in a nice hotel near the sea."),
        ch(K.right, rk("Ты хочешь узнать, входит ли завтрак в цену. Что спросить?", "Таңғы ас бағаға кіретінін білгің келеді. Не сұрайсың?"), ["Is breakfast included?", "Do you have breakfast?", "Where is breakfast?", "Can I cook breakfast?"], "Is breakfast included?",
          rk("Is … included? — Включено ли…?", "Is … included? — …кіре ме?")),
        inp(K.write, rk("Переведи: «Где мой паспорт?»", "Аудар: «Менің төлқұжатым қайда?»"), ["Where is my passport", "Where's my passport"],
          rk("Where is + существительное?", "Where is + зат есім?")),
        ord(K.build, rk("Составь: «Как мне добраться до вокзала?»", "Құра: «Вокзалға қалай баруға болады?»"), "How can I get to the station?",
          rk("How can I get to…? — Как добраться до…?", "How can I get to…? — …қалай баруға болады?")),
        ch(K.syn, rk("Синоним: «journey»", "Синонимі: «journey»"), ["trip", "ticket", "hotel", "luggage"], "trip",
          rk("trip и journey — поездка (journey — с акцентом на дорогу).", "trip пен journey — сапар (journey — жолдың өзіне мән береді).")),
        ch(K.dialog, "— Do you have a reservation? — …", ["Yes, my name is Aliya Serikova.", "Yes, I'm a reservation.", "No, I'm fine.", "Yes, it's delicious."], "Yes, my name is Aliya Serikova.",
          rk("На вопрос о брони называют фамилию.", "Брон туралы сұраққа тегіңді айтасың.")),
        inp(K.gap, "Excuse me, where is ___ 15? (выход на посадку / отырғызу шығысы)", ["gate"],
          rk("gate — выход на посадку в аэропорту.", "gate — әуежайдағы отырғызу шығысы.")),
      ],
      text: {
        en: "Last summer Dina and her friend Aigul went on their first trip abroad. They flew from Almaty to Istanbul. At the airport they checked in, showed their passports and waited at gate 7. Their flight was delayed by an hour, so they had coffee and read about the city. In Istanbul they stayed at a small hotel in the old town. Breakfast was included. Every day they went sightseeing, took a lot of photos and tried new food. They want to travel again next year.",
        ru: "Прошлым летом Дина и её подруга Айгуль впервые поехали за границу. Они полетели из Алматы в Стамбул. В аэропорту они зарегистрировались, показали паспорта и ждали у выхода 7. Их рейс задержали на час, поэтому они выпили кофе и почитали о городе. В Стамбуле они остановились в маленьком отеле в старом городе. Завтрак был включён. Каждый день они осматривали достопримечательности, много фотографировали и пробовали новую еду. Они хотят снова поехать в путешествие в следующем году.",
        kk: "Өткен жазда Дина мен оның құрбысы Айгүл алғаш рет шетелге сапарға шықты. Олар Алматыдан Ыстамбұлға ұшты. Әуежайда тіркеліп, төлқұжаттарын көрсетіп, 7-ші шығыстың алдында күтті. Рейстері бір сағатқа кешіктірілді, сондықтан олар кофе ішіп, қала туралы оқыды. Ыстамбұлда ескі қаладағы шағын қонақүйге тоқтады. Таңғы ас бағаға кірді. Күн сайын көрікті жерлерді аралап, көп сурет түсіріп, жаңа тағамдардың дәмін татты. Олар келесі жылы тағы саяхаттағысы келеді.",
        questions: [
          ch(K.right, "Where did the girls fly?", ["To Astana", "To Istanbul", "To Dubai", "To Seoul"], "To Istanbul"),
          ch(K.right, "Why did they have coffee at the airport?", ["Their flight was delayed", "They were hungry", "They met friends", "The coffee was free"], "Their flight was delayed"),
          ch(K.right, "Where did they stay?", ["At a big hotel by the sea", "At a small hotel in the old town", "With friends", "In a hostel"], "At a small hotel in the old town"),
          ch(K.right, "What did they do every day?", ["Went shopping", "Went sightseeing", "Stayed in the hotel", "Worked"], "Went sightseeing"),
        ],
      },
      dialog: [
        d("A", "Good evening. Welcome to the Grand Hotel.", "Добрый вечер. Добро пожаловать в отель «Гранд».", "Қайырлы кеш. «Гранд» қонақүйіне қош келдіңіз."),
        d("B", "Good evening. I have a reservation. My name is Aisha Nurlanova.", "Добрый вечер. У меня бронь. Меня зовут Айша Нурланова.", "Қайырлы кеш. Менің броным бар. Есімім — Айша Нұрланова."),
        d("A", "Yes, a double room for three nights. Can I see your passport?", "Да, двухместный номер на три ночи. Можно ваш паспорт?", "Иә, үш түнге екі орындық бөлме. Төлқұжатыңызды көрсетесіз бе?"),
        d("B", "Here you are. Is breakfast included?", "Вот, пожалуйста. Завтрак включён?", "Міне. Таңғы ас кіре ме?"),
        d("A", "Yes, it's from seven to ten in the restaurant.", "Да, с семи до десяти в ресторане.", "Иә, мейрамханада сағат жетіден онға дейін."),
        d("B", "Great. And what time is check-out?", "Отлично. А во сколько выезд?", "Тамаша. Ал сағат нешеде шығу керек?"),
        d("A", "At twelve. Here is your key card. Room 304.", "В двенадцать. Вот ваша ключ-карта. Номер 304.", "Сағат он екіде. Міне, кілт-картаңыз. 304-бөлме."),
        d("B", "Thank you very much!", "Большое спасибо!", "Көп рахмет!"),
        d("A", "Enjoy your stay!", "Приятного отдыха!", "Жақсы демалыңыз!"),
      ],
      speaking: {
        ru: "Расскажи о путешествии, которое ты помнишь (или о поездке мечты): куда, с кем, как добирались, где жили, что видели.",
        kk: "Есіңде қалған саяхат (немесе арман сапарың) туралы айт: қайда, кіммен, қалай бардыңдар, қайда тұрдыңдар, не көрдіңдер.",
        phrases: ["I'd like to check in.", "I have a reservation.", "Is breakfast included?", "How can I get to …?", "My flight is delayed.", "Have a good trip!"],
      },
      writing: {
        ru: "Напиши письмо в отель: забронируй номер на определённые даты, спроси о завтраке, трансфере из аэропорта и времени выезда.",
        kk: "Қонақүйге хат жаз: белгілі бір күндерге бөлме брондап, таңғы ас, әуежайдан трансфер және шығу уақыты туралы сұра.",
        minWords: 60,
      },
    },
    {
      id: "A2-shopping", level: "A2", n: 2, cat: "shopping", grammar: null,
      title: { ru: "Покупки", kk: "Сауда", en: "Shopping" },
      theory: {
        ru: `<p>В магазине нужно уметь спросить цену, размер, примерить вещь и оплатить покупку.</p>
<p><b>Цена</b>: How much is this dress? — Сколько стоит это платье? How much are these shoes? — Сколько стоят эти туфли? (is — для одного предмета, are — для нескольких). Ответ: It's 15,000 tenge. / They're 20 dollars.</p>
<p><b>Размер и примерка</b>:</p>
<ul><li>What size are you? — Какой у вас размер? — I'm a small / medium / size 38.</li>
<li>Can I try it on? — Можно примерить? Where are the fitting rooms? — Где примерочные?</li>
<li>It's too big / too small. — Слишком большое / маленькое. Do you have it in a smaller size? — Есть размер поменьше?</li>
<li>Do you have it in black? — Есть такое в чёрном?</li>
<li>It suits you! — Тебе идёт! It fits well. — Хорошо сидит.</li></ul>
<p><b>Оплата</b>: Can I pay by card? — Можно оплатить картой? I'll pay in cash. — Заплачу наличными. Can I have a receipt? — Можно чек? Is there a discount? — Есть скидка?</p>
<p><b>Возврат</b>: I'd like to return this. — Я хотела бы это вернуть. Can I exchange it? — Можно обменять?</p>
<p><b>Сравнение</b>: cheap — cheaper — the cheapest, expensive — more expensive — the most expensive. This bag is cheaper than that one.</p>
<p><b>Полезные слова</b>: sale (распродажа), price (цена), discount (скидка), shop assistant (продавец), cashier (кассир), shopping centre / mall (торговый центр), online shopping (покупки онлайн).</p>
<p>Если продавец спрашивает <b>Can I help you?</b>, а ты просто смотришь, скажи: <b>I'm just looking, thanks.</b></p>`,
        kk: `<p>Дүкенде бағаны, өлшемді сұрап, затты киіп көріп, сатып алған затқа төлей білу керек.</p>
<p><b>Баға</b>: How much is this dress? — Бұл көйлек қанша тұрады? How much are these shoes? — Мына туфли қанша тұрады? (is — бір затқа, are — бірнеше затқа). Жауап: It's 15,000 tenge. / They're 20 dollars.</p>
<p><b>Өлшем және киіп көру</b>:</p>
<ul><li>What size are you? — Өлшеміңіз қандай? — I'm a small / medium / size 38.</li>
<li>Can I try it on? — Киіп көруге бола ма? Where are the fitting rooms? — Киім ауыстыратын бөлме қайда?</li>
<li>It's too big / too small. — Тым үлкен / тым кішкентай. Do you have it in a smaller size? — Кішірек өлшемі бар ма?</li>
<li>Do you have it in black? — Қара түстісі бар ма?</li>
<li>It suits you! — Саған жарасады! It fits well. — Жақсы қонады.</li></ul>
<p><b>Төлем</b>: Can I pay by card? — Картамен төлеуге бола ма? I'll pay in cash. — Қолма-қол төлеймін. Can I have a receipt? — Түбіртек бересіз бе? Is there a discount? — Жеңілдік бар ма?</p>
<p><b>Қайтару</b>: I'd like to return this. — Мұны қайтарғым келеді. Can I exchange it? — Айырбастауға бола ма?</p>
<p><b>Салыстыру</b>: cheap — cheaper — the cheapest, expensive — more expensive — the most expensive. This bag is cheaper than that one.</p>
<p><b>Пайдалы сөздер</b>: sale (жаппай жеңілдік), price (баға), discount (жеңілдік), shop assistant (сатушы), cashier (кассир), shopping centre / mall (сауда орталығы), online shopping (онлайн сауда).</p>
<p>Сатушы <b>Can I help you?</b> деп сұраса, ал сен жай қарап жүрсең: <b>I'm just looking, thanks.</b> де.</p>`,
      },
      examples: [
        ex("How much is this jacket?", "Сколько стоит эта куртка?", "Бұл күртеше қанша тұрады?"),
        ex("Can I try these jeans on?", "Можно примерить эти джинсы?", "Мына джинсыны киіп көруге бола ма?"),
        ex("It's too small. Do you have a bigger size?", "Маловато. Есть размер побольше?", "Тым кішкентай. Үлкенірек өлшемі бар ма?"),
        ex("That dress really suits you.", "Это платье тебе очень идёт.", "Бұл көйлек саған қатты жарасады."),
        ex("Can I pay by card?", "Можно оплатить картой?", "Картамен төлеуге бола ма?"),
        ex("There is a 30% discount on all bags today.", "Сегодня на все сумки скидка 30%.", "Бүгін барлық сөмкелерге 30% жеңілдік бар."),
        ex("I'm just looking, thanks.", "Я просто смотрю, спасибо.", "Жай қарап жүрмін, рахмет."),
      ],
      vocab: [
        v("shop", "/ʃɒp/", "магазин; делать покупки", "дүкен; сауда жасау"),
        v("buy", "/baɪ/", "покупать", "сатып алу"),
        v("sell", "/sel/", "продавать", "сату"),
        v("price", "/praɪs/", "цена", "баға"),
        v("cheap", "/tʃiːp/", "дешёвый", "арзан"),
        v("expensive", "/ɪkˈspensɪv/", "дорогой", "қымбат"),
        v("size", "/saɪz/", "размер", "өлшем"),
        v("try on", "/traɪ ɒn/", "примерять", "киіп көру"),
        v("discount", "/ˈdɪskaʊnt/", "скидка", "жеңілдік"),
        v("sale", "/seɪl/", "распродажа", "жаппай жеңілдік, сатылым"),
        v("cash", "/kæʃ/", "наличные", "қолма-қол ақша"),
        v("receipt", "/rɪˈsiːt/", "чек", "түбіртек, чек"),
        v("return", "/rɪˈtɜːn/", "возвращать", "қайтару"),
        v("customer", "/ˈkʌstəmə/", "покупатель, клиент", "сатып алушы, клиент"),
        v("suit", "/suːt/", "идти (об одежде); костюм", "жарасу; костюм"),
      ],
      tasks: [
        ch(K.gap, "How much ___ these shoes?", ["is", "are", "do", "does"], "are",
          rk("shoes — множественное число: How much are…?", "shoes — көпше түр: How much are…?"), "How much are these shoes?"),
        ch(K.ant, rk("Антоним: «cheap»", "Антонимі: «cheap»"), ["expensive", "small", "cheaper", "free"], "expensive",
          rk("cheap — дешёвый, expensive — дорогой.", "cheap — арзан, expensive — қымбат.")),
        ch(K.ant, rk("Антоним: «buy»", "Антонимі: «buy»"), ["pay", "sell", "shop", "spend"], "sell",
          rk("buy — покупать, sell — продавать.", "buy — сатып алу, sell — сату.")),
        mt(K.match, MQ, [["receipt", "чек"], ["discount", "скидка"], ["fitting room", "примерочная"], ["cash", "наличные"], ["size", "размер"]],
          rk("Эти слова пригодятся в любом магазине.", "Бұл сөздер кез келген дүкенде керек болады.")),
        ch(K.right, rk("Продавец: «Can I help you?» Ты просто смотришь. Ответ:", "Сатушы: «Can I help you?» Сен жай қарап жүрсің. Жауап:"), ["I'm just looking, thanks.", "No, I don't help.", "Yes, I'm fine.", "I'm a customer."], "I'm just looking, thanks.",
          rk("I'm just looking — вежливый отказ от помощи.", "I'm just looking — көмектен сыпайы бас тарту.")),
        ord(K.build, rk("Составь: «Можно это примерить?»", "Құра: «Мұны киіп көруге бола ма?»"), "Can I try it on?",
          rk("try on — фразовый глагол; местоимение it стоит между try и on.", "try on — фразалық етістік; it есімдігі try мен on арасында тұрады.")),
        ch(K.error, rk("Найди правильное предложение", "Дұрыс сөйлемді тап"), ["This bag is more cheap than that one.", "This bag is cheaper than that one.", "This bag is cheaper that that one.", "This bag is the cheaper than that one."], "This bag is cheaper than that one.",
          rk("Короткие прилагательные: + er + than.", "Қысқа сын есімдер: + er + than.")),
        inp(K.write, rk("Переведи: «Это слишком дорого.»", "Аудар: «Бұл тым қымбат.»"), ["It's too expensive", "It is too expensive", "This is too expensive", "That's too expensive", "That is too expensive"],
          rk("too + прилагательное = слишком.", "too + сын есім = тым.")),
        ch(K.dialog, "— What size are you? — …", ["I'm a medium.", "I'm twenty.", "It's 5,000 tenge.", "I'm from Almaty."], "I'm a medium.",
          rk("О размере: I'm a small / medium / large или size 38.", "Өлшем туралы: I'm a small / medium / large немесе size 38.")),
        inp(K.gap, "Can I pay ___ card?", ["by", "with"],
          rk("pay by card — оплатить картой; pay in cash — наличными.", "pay by card — картамен төлеу; pay in cash — қолма-қол төлеу.")),
      ],
      text: {
        en: "On Saturday Laura went to a shopping centre with her sister. There was a big sale, and many shops had discounts of 50%. Laura wanted a new coat for winter. In the first shop the coats were very expensive. In the second shop she found a beautiful grey coat. She tried it on, but it was too big. The shop assistant brought a smaller size, and it fitted perfectly. The price was 35,000 tenge instead of 70,000. Laura paid by card and kept the receipt.",
        ru: "В субботу Лаура пошла в торговый центр с сестрой. Там была большая распродажа, и во многих магазинах были скидки 50%. Лаура хотела новое пальто на зиму. В первом магазине пальто были очень дорогими. Во втором магазине она нашла красивое серое пальто. Она примерила его, но оно было слишком большим. Продавец принесла размер поменьше, и оно село идеально. Цена была 35 000 тенге вместо 70 000. Лаура оплатила картой и сохранила чек.",
        kk: "Сенбі күні Лаура әпкесімен бірге сауда орталығына барды. Онда үлкен жеңілдік маусымы жүріп жатты, көп дүкенде 50% жеңілдік болды. Лаура қысқа жаңа пальто алғысы келді. Бірінші дүкенде пальтолар өте қымбат болды. Екінші дүкенде ол әдемі сұр пальто тапты. Оны киіп көрді, бірақ ол тым үлкен болды. Сатушы кішірек өлшемін әкелді, ол дәл қонды. Бағасы 70 000 орнына 35 000 теңге болды. Лаура картамен төлеп, түбіртекті сақтап қойды.",
        questions: [
          ch(K.right, "What did Laura want to buy?", ["A dress", "A winter coat", "Shoes", "A bag"], "A winter coat"),
          ch(K.right, "What was the problem with the first coat she tried?", ["It was too small", "It was too big", "It was red", "It was dirty"], "It was too big"),
          ch(K.right, "How much did she pay?", ["70,000 tenge", "35,000 tenge", "50,000 tenge", "15,000 tenge"], "35,000 tenge"),
          ch(K.right, "How did she pay?", ["In cash", "By card", "Online", "Her sister paid"], "By card"),
        ],
      },
      dialog: [
        d("A", "Hello! Can I help you?", "Здравствуйте! Вам помочь?", "Сәлеметсіз бе! Көмектесейін бе?"),
        d("B", "Yes, please. How much is this dress?", "Да, пожалуйста. Сколько стоит это платье?", "Иә, өтінемін. Бұл көйлек қанша тұрады?"),
        d("A", "It's 18,000 tenge, but today there's a 20% discount.", "18 000 тенге, но сегодня скидка 20%.", "18 000 теңге, бірақ бүгін 20% жеңілдік бар."),
        d("B", "Great! Can I try it on?", "Отлично! Можно примерить?", "Тамаша! Киіп көруге бола ма?"),
        d("A", "Of course. The fitting rooms are over there.", "Конечно. Примерочные вон там.", "Әрине. Киім ауыстыратын бөлмелер анау жақта."),
        d("B", "It's a bit tight. Do you have a bigger size?", "Немного тесновато. Есть размер побольше?", "Сәл тар екен. Үлкенірек өлшемі бар ма?"),
        d("A", "Here's a medium. — Oh, it suits you!", "Вот размер M. — О, вам идёт!", "Міне, орташа өлшемі. — О, сізге жарасады!"),
        d("B", "Thank you, I'll take it. Can I pay by card?", "Спасибо, я беру. Можно оплатить картой?", "Рахмет, алайын. Картамен төлеуге бола ма?"),
        d("A", "Sure. Here's your receipt.", "Конечно. Вот ваш чек.", "Әрине. Міне, түбіртегіңіз."),
      ],
      speaking: {
        ru: "Разыграй сцену в магазине одежды: спроси цену, размер, другой цвет, примерь вещь, спроси о скидке и оплати. Потом расскажи о своей последней покупке.",
        kk: "Киім дүкеніндегі көріністі ойна: бағасын, өлшемін, басқа түсін сұра, затты киіп көр, жеңілдік туралы сұрап, төле. Содан кейін соңғы сатып алған затың туралы айт.",
        phrases: ["How much is it?", "Can I try it on?", "Do you have it in a smaller size?", "It suits you!", "Is there a discount?", "I'll take it."],
      },
      writing: {
        ru: "Напиши отзыв о покупке в интернет-магазине: что купила, сколько стоило, подошёл ли размер, понравилось ли качество, советуешь ли магазин.",
        kk: "Интернет-дүкеннен сатып алған затқа пікір жаз: не сатып алдың, бағасы қанша, өлшемі келді ме, сапасы ұнады ма, дүкенді ұсынасың ба.",
        minWords: 60,
      },
    },
    {
      id: "A2-university", level: "A2", n: 3, cat: "university", grammar: null,
      title: { ru: "Университет", kk: "Университет", en: "University" },
      theory: {
        ru: `<p>Студенческая жизнь — отличная тема для разговора. Вот слова и выражения, которые нужны каждый день.</p>
<p><b>Люди</b>: student, first-year student / fresher (первокурсник), classmate / groupmate (одногруппник), teacher / lecturer (преподаватель), professor (профессор), dean (декан), supervisor (научный руководитель).</p>
<p><b>Места</b>: faculty (факультет), department (кафедра), lecture hall (лекционный зал), classroom (аудитория), library (библиотека), canteen (столовая), dormitory / dorm (общежитие), campus (кампус).</p>
<p><b>Учёба</b>:</p>
<table><tr><th>Английский</th><th>Русский</th></tr>
<tr><td>attend lectures</td><td>посещать лекции</td></tr>
<tr><td>take notes</td><td>конспектировать</td></tr>
<tr><td>do an assignment</td><td>выполнять задание</td></tr>
<tr><td>take / pass / fail an exam</td><td>сдавать / сдать / провалить экзамен</td></tr>
<tr><td>get a good mark (grade)</td><td>получить хорошую оценку</td></tr>
<tr><td>write a term paper</td><td>писать курсовую</td></tr>
<tr><td>miss a class</td><td>пропустить занятие</td></tr>
<tr><td>get a scholarship / a grant</td><td>получить стипендию / грант</td></tr></table>
<p><b>Внимание — ложные друзья</b>:</p>
<ul><li><b>take an exam</b> — сдавать (процесс), <b>pass an exam</b> — сдать (успешно). «Сдать экзамен» — не «give an exam».</li>
<li><b>mark</b> / <b>grade</b> — оценка, а <b>note</b> — это заметка.</li>
<li><b>audience</b> — это зрители, а аудитория (комната) — <b>classroom</b> или <b>room</b>.</li>
<li><b>faculty</b> в США может значить «преподавательский состав».</li></ul>
<p><b>Курс</b>: I'm in my first / second year. — Я на первом / втором курсе. <b>Специальность</b>: My major is finance. / I major in finance.</p>`,
        kk: `<p>Студенттік өмір — әңгімеге таптырмас тақырып. Міне, күнде керек болатын сөздер мен тіркестер.</p>
<p><b>Адамдар</b>: student, first-year student / fresher (бірінші курс студенті), classmate / groupmate (топтас, курстас), teacher / lecturer (оқытушы), professor (профессор), dean (декан), supervisor (ғылыми жетекші).</p>
<p><b>Орындар</b>: faculty (факультет), department (кафедра), lecture hall (дәрісхана), classroom (аудитория), library (кітапхана), canteen (асхана), dormitory / dorm (жатақхана), campus (кампус).</p>
<p><b>Оқу</b>:</p>
<table><tr><th>Ағылшынша</th><th>Қазақша</th></tr>
<tr><td>attend lectures</td><td>дәріске қатысу</td></tr>
<tr><td>take notes</td><td>конспект жазу</td></tr>
<tr><td>do an assignment</td><td>тапсырма орындау</td></tr>
<tr><td>take / pass / fail an exam</td><td>емтихан тапсыру / сәтті тапсыру / құлау</td></tr>
<tr><td>get a good mark (grade)</td><td>жақсы баға алу</td></tr>
<tr><td>write a term paper</td><td>курстық жұмыс жазу</td></tr>
<tr><td>miss a class</td><td>сабақтан қалу</td></tr>
<tr><td>get a scholarship / a grant</td><td>шәкіртақы / грант алу</td></tr></table>
<p><b>Назар аудар — жалған достар</b>:</p>
<ul><li><b>take an exam</b> — емтихан тапсыру (үдеріс), <b>pass an exam</b> — емтиханнан сәтті өту. «Емтихан тапсыру» — «give an exam» емес.</li>
<li><b>mark</b> / <b>grade</b> — баға, ал <b>note</b> — жазба.</li>
<li><b>audience</b> — көрермендер, ал аудитория (бөлме) — <b>classroom</b> немесе <b>room</b>.</li>
<li>АҚШ-та <b>faculty</b> «профессорлық-оқытушылық құрам» дегенді де білдіреді.</li></ul>
<p><b>Курс</b>: I'm in my first / second year. — Мен бірінші / екінші курстамын. <b>Мамандық</b>: My major is finance. / I major in finance.</p>`,
      },
      examples: [
        ex("I'm in my second year at the Faculty of Economics.", "Я на втором курсе экономического факультета.", "Мен экономика факультетінің екінші курсындамын."),
        ex("We have three lectures and one seminar today.", "Сегодня у нас три лекции и один семинар.", "Бүгін бізде үш дәріс және бір семинар бар."),
        ex("I always take notes during lectures.", "Я всегда конспектирую на лекциях.", "Мен дәріс кезінде әрдайым конспект жазамын."),
        ex("She passed all her exams with excellent marks.", "Она сдала все экзамены на отлично.", "Ол барлық емтиханын үздік бағамен тапсырды."),
        ex("I live in the university dorm.", "Я живу в университетском общежитии.", "Мен университет жатақханасында тұрамын."),
        ex("Don't miss the class — there's a test.", "Не пропускай занятие — будет тест.", "Сабақтан қалма — тест болады."),
        ex("My major is international law.", "Моя специальность — международное право.", "Менің мамандығым — халықаралық құқық."),
      ],
      vocab: [
        v("lecture", "/ˈlektʃə/", "лекция", "дәріс"),
        v("seminar", "/ˈsemɪnɑː/", "семинар", "семинар"),
        v("lecturer", "/ˈlektʃərə/", "преподаватель, лектор", "оқытушы, дәріскер"),
        v("faculty", "/ˈfæklti/", "факультет", "факультет"),
        v("library", "/ˈlaɪbrəri/", "библиотека", "кітапхана"),
        v("dormitory", "/ˈdɔːmətri/", "общежитие", "жатақхана"),
        v("exam", "/ɪɡˈzæm/", "экзамен", "емтихан"),
        v("mark", "/mɑːk/", "оценка", "баға"),
        v("assignment", "/əˈsaɪnmənt/", "задание", "тапсырма"),
        v("scholarship", "/ˈskɒləʃɪp/", "стипендия", "шәкіртақы"),
        v("timetable", "/ˈtaɪmteɪbl/", "расписание", "сабақ кестесі"),
        v("subject", "/ˈsʌbdʒɪkt/", "предмет", "пән"),
        v("degree", "/dɪˈɡriː/", "степень, диплом", "дәреже, диплом"),
        v("graduate", "/ˈɡrædʒueɪt/", "окончить вуз", "оқу орнын бітіру"),
        v("classmate", "/ˈklɑːsmeɪt/", "одногруппник, одноклассник", "курстас, сыныптас"),
        v("pass", "/pɑːs/", "сдать (экзамен)", "(емтиханнан) өту"),
      ],
      tasks: [
        mt(K.match, MQ, [["lecture", "лекция"], ["dormitory", "общежитие"], ["timetable", "расписание"], ["scholarship", "стипендия"], ["assignment", "задание"]],
          rk("Ключевые слова студенческой жизни.", "Студенттік өмірдің негізгі сөздері.")),
        ch(K.gap, "I hope I ___ the exam tomorrow.", ["give", "pass", "make", "do pass"], "pass",
          rk("pass an exam — успешно сдать. «Give an exam» значит «принимать экзамен».", "pass an exam — емтиханнан сәтті өту. «Give an exam» — «емтихан алу» дегенді білдіреді.")),
        ch(K.gap, "Students usually ___ notes during lectures.", ["do", "make", "take", "write down on"], "take",
          rk("take notes — конспектировать.", "take notes — конспект жазу.")),
        ch(K.error, rk("Где ошибка?", "Қате қайда?"), ["I got a good mark.", "I got a good note.", "I passed the test.", "I missed the lecture."], "I got a good note.",
          rk("Оценка — mark или grade. Note — заметка.", "Баға — mark немесе grade. Note — жазба.")),
        ch(K.choose, rk("Как сказать «Я на первом курсе»?", "«Мен бірінші курстамын» қалай айтылады?"), ["I'm on the first course.", "I'm in my first year.", "I'm first course.", "I have first year."], "I'm in my first year.",
          rk("Курс — year: I'm in my first year.", "Курс — year: I'm in my first year.")),
        ch(K.ant, rk("Антоним: «pass an exam»", "Антонимі: «pass an exam»"), ["fail an exam", "take an exam", "give an exam", "write an exam"], "fail an exam",
          rk("pass — сдать, fail — провалить.", "pass — өту, fail — құлау.")),
        inp(K.write, rk("Переведи: «библиотека»", "Аудар: «кітапхана»"), ["library"],
          rk("library — библиотека (не «librery»).", "library — кітапхана («librery» емес)."), "I study in the library."),
        ord(K.build, rk("Составь: «Я живу в общежитии с двумя девушками.»", "Құра: «Мен жатақханада екі қызбен бірге тұрамын.»"), "I live in a dorm with two girls.",
          rk("live in a dorm — жить в общежитии.", "live in a dorm — жатақханада тұру.")),
        ch(K.gap, "If you get good marks, you can get a ___ .", ["scholarship", "timetable", "lecture", "dorm"], "scholarship",
          rk("scholarship — стипендия за хорошую учёбу.", "scholarship — жақсы оқығаны үшін берілетін шәкіртақы.")),
        ch(K.dialog, "— What's your major? — …", ["I'm in my second year.", "It's finance.", "I'm a major.", "At nine o'clock."], "It's finance.",
          rk("major — специальность: My major is… / It's…", "major — мамандық: My major is… / It's…")),
      ],
      text: {
        en: "Akmaral is a second-year student at the Faculty of Journalism in Almaty. She lives in the university dorm with two roommates. Her timetable is busy: she has lectures from nine to one, and seminars in the afternoon. Her favourite subject is media writing. Akmaral always takes notes and does her assignments on time, so she gets good marks. Last semester she passed all her exams and now she gets a scholarship. After she graduates, she wants to work for a TV channel.",
        ru: "Акмарал — студентка второго курса факультета журналистики в Алматы. Она живёт в университетском общежитии с двумя соседками. Её расписание насыщенное: лекции с девяти до часу, а после обеда — семинары. Её любимый предмет — медиаписьмо. Акмарал всегда конспектирует и вовремя выполняет задания, поэтому получает хорошие оценки. В прошлом семестре она сдала все экзамены и теперь получает стипендию. После окончания университета она хочет работать на телеканале.",
        kk: "Ақмарал — Алматыдағы журналистика факультетінің екінші курс студенті. Ол университет жатақханасында екі бөлмелес құрбысымен бірге тұрады. Оның сабақ кестесі тығыз: сағат тоғыздан бірге дейін дәрістер, ал түстен кейін семинарлар. Сүйікті пәні — медиа мәтін жазу. Ақмарал әрдайым конспект жазып, тапсырмаларын уақытында орындайды, сондықтан жақсы баға алады. Өткен семестрде ол барлық емтиханын тапсырды, енді шәкіртақы алады. Университетті бітірген соң, ол телеарнада жұмыс істегісі келеді.",
        questions: [
          ch(K.right, "Where does Akmaral live?", ["With her parents", "In the university dorm", "In a flat alone", "With her aunt"], "In the university dorm"),
          ch(K.right, "When does she have seminars?", ["In the morning", "In the afternoon", "In the evening", "At weekends"], "In the afternoon"),
          ch(K.right, "Why does she get good marks?", ["She is lucky", "She takes notes and does assignments on time", "Her teachers are kind", "She has a scholarship"], "She takes notes and does assignments on time"),
          ch(K.right, "Where does she want to work?", ["At a school", "For a TV channel", "In a bank", "At the university"], "For a TV channel"),
        ],
      },
      dialog: [
        d("A", "Hi! Are you in group 203?", "Привет! Ты из группы 203?", "Сәлем! Сен 203-топтансың ба?"),
        d("B", "Yes, I am. Do you know where the lecture is?", "Да. Ты не знаешь, где лекция?", "Иә. Дәріс қай жерде екенін білесің бе?"),
        d("A", "It's in lecture hall 5, on the second floor.", "В лекционном зале 5, на втором этаже.", "5-дәрісханада, екінші қабатта."),
        d("B", "Thanks! Who is the lecturer?", "Спасибо! А кто преподаватель?", "Рахмет! Ал оқытушы кім?"),
        d("A", "Professor Akhmetova. She's strict but very interesting.", "Профессор Ахметова. Она строгая, но очень интересная.", "Профессор Ахметова. Ол қатал, бірақ өте қызықты."),
        d("B", "Is there an exam at the end of the course?", "В конце курса будет экзамен?", "Курстың соңында емтихан бола ма?"),
        d("A", "Yes, and we also write a term paper.", "Да, и ещё мы пишем курсовую.", "Иә, сондай-ақ курстық жұмыс жазамыз."),
        d("B", "Oh no! Let's go, we don't want to be late.", "О нет! Пойдём, не хочется опаздывать.", "Қап! Кеттік, кешіккіміз келмейді."),
      ],
      speaking: {
        ru: "Расскажи о своём университете: где учишься, на каком курсе, какая специальность, какие предметы любишь, какое у тебя расписание и где ты живёшь.",
        kk: "Университетің туралы айт: қайда оқисың, нешінші курстасың, мамандығың қандай, қай пәндерді ұнатасың, сабақ кестең қандай және қайда тұрасың.",
        phrases: ["I'm in my … year.", "My major is …", "My favourite subject is …", "We have lectures from … to …", "I live in a dorm.", "I hope I pass the exam."],
      },
      writing: {
        ru: "Напиши пост для блога «Один день из жизни студентки»: расписание, предметы, преподаватели, учёба в библиотеке, планы на сессию.",
        kk: "«Студент қыздың бір күні» атты блогқа жазба жаз: сабақ кестесі, пәндер, оқытушылар, кітапханада оқу, сессияға жоспарлар.",
        minWords: 70,
      },
    },
    {
      id: "A2-transport", level: "A2", n: 4, cat: "transport", grammar: null,
      title: { ru: "Транспорт", kk: "Көлік", en: "Transport" },
      theory: {
        ru: `<p>В этой теме главное — правильные <b>предлоги</b> и глаголы движения.</p>
<p><b>Как ты добираешься?</b> — используем <b>by</b> + вид транспорта без артикля:</p>
<ul><li>by bus, by car, by taxi, by train, by plane, by metro (by underground), by bike</li>
<li>но пешком — <b>on foot</b>: I go to university on foot.</li>
<li>Если есть артикль или притяжательное слово, by не используется: <b>in my car</b>, <b>on the 7:30 bus</b>.</li></ul>
<p><b>Сесть и выйти</b>:</p>
<table><tr><th>Транспорт</th><th>Сесть</th><th>Выйти</th></tr>
<tr><td>bus, train, plane, metro, bike</td><td>get <b>on</b></td><td>get <b>off</b></td></tr>
<tr><td>car, taxi</td><td>get <b>in / into</b></td><td>get <b>out of</b></td></tr></table>
<p>Правило простое: если в транспорте можно стоять и ходить — on / off; если только сидеть — in / out of.</p>
<p><b>Глаголы</b>: <b>take</b> a bus / taxi (поехать на), <b>catch</b> a bus (успеть на), <b>miss</b> a bus (опоздать на), <b>drive</b> a car (вести машину), <b>ride</b> a bike (ехать на велосипеде), <b>change</b> buses (делать пересадку).</p>
<p><b>Время в пути</b>: How long does it take? — It takes 20 minutes by bus. (Сколько времени занимает дорога? — 20 минут на автобусе.)</p>
<p><b>Полезные фразы</b>:</p>
<ul><li>Which bus goes to the centre? — Какой автобус идёт в центр?</li>
<li>Where is the nearest bus stop? — Где ближайшая остановка?</li>
<li>How much is the fare? — Сколько стоит проезд?</li>
<li>Can you tell me when to get off? — Подскажете, когда выходить?</li>
<li>There's a lot of traffic. / I'm stuck in a traffic jam. — Много машин. / Я стою в пробке.</li></ul>`,
        kk: `<p>Бұл тақырыпта ең бастысы — дұрыс <b>предлогтар</b> мен қозғалыс етістіктері.</p>
<p><b>Қалай барасың?</b> — <b>by</b> + көлік түрі, артикльсіз:</p>
<ul><li>by bus, by car, by taxi, by train, by plane, by metro (by underground), by bike</li>
<li>бірақ жаяу — <b>on foot</b>: I go to university on foot.</li>
<li>Артикль немесе тәуелдік сөз болса, by қолданылмайды: <b>in my car</b>, <b>on the 7:30 bus</b>.</li></ul>
<p><b>Міну және түсу</b>:</p>
<table><tr><th>Көлік</th><th>Міну</th><th>Түсу</th></tr>
<tr><td>bus, train, plane, metro, bike</td><td>get <b>on</b></td><td>get <b>off</b></td></tr>
<tr><td>car, taxi</td><td>get <b>in / into</b></td><td>get <b>out of</b></td></tr></table>
<p>Ереже қарапайым: көлікте тұруға және жүруге болса — on / off; тек отыруға болса — in / out of.</p>
<p><b>Етістіктер</b>: <b>take</b> a bus / taxi (автобуспен / таксимен бару), <b>catch</b> a bus (автобусқа үлгеру), <b>miss</b> a bus (автобустан қалу), <b>drive</b> a car (көлік жүргізу), <b>ride</b> a bike (велосипед тебу), <b>change</b> buses (көлік ауыстыру).</p>
<p><b>Жолдағы уақыт</b>: How long does it take? — It takes 20 minutes by bus. (Жолға қанша уақыт кетеді? — Автобуспен 20 минут.)</p>
<p><b>Пайдалы тіркестер</b>:</p>
<ul><li>Which bus goes to the centre? — Орталыққа қай автобус барады?</li>
<li>Where is the nearest bus stop? — Ең жақын аялдама қайда?</li>
<li>How much is the fare? — Жол ақысы қанша?</li>
<li>Can you tell me when to get off? — Қашан түсу керектігін айтып жібересіз бе?</li>
<li>There's a lot of traffic. / I'm stuck in a traffic jam. — Көлік көп. / Кептелісте тұрмын.</li></ul>`,
      },
      examples: [
        ex("I usually go to university by bus.", "Обычно я езжу в университет на автобусе.", "Мен университетке әдетте автобуспен барамын."),
        ex("My sister walks to work — she goes on foot.", "Моя сестра ходит на работу пешком.", "Әпкем жұмысқа жаяу барады."),
        ex("Get off at the next stop.", "Выходи на следующей остановке.", "Келесі аялдамада түс."),
        ex("She got into the taxi and closed the door.", "Она села в такси и закрыла дверь.", "Ол таксиге отырып, есікті жапты."),
        ex("Hurry up or we'll miss the train!", "Поторопись, а то опоздаем на поезд!", "Асық, әйтпесе пойыздан қаламыз!"),
        ex("It takes forty minutes to get to the centre.", "До центра добираться сорок минут.", "Орталыққа жету үшін қырық минут кетеді."),
        ex("Sorry I'm late, I was stuck in a traffic jam.", "Извини за опоздание, я стояла в пробке.", "Кешіккенім үшін кешір, кептелісте тұрып қалдым."),
      ],
      vocab: [
        v("bus stop", "/ˈbʌs stɒp/", "автобусная остановка", "аялдама"),
        v("station", "/ˈsteɪʃn/", "станция, вокзал", "бекет, вокзал"),
        v("train", "/treɪn/", "поезд", "пойыз"),
        v("plane", "/pleɪn/", "самолёт", "ұшақ"),
        v("taxi", "/ˈtæksi/", "такси", "такси"),
        v("metro", "/ˈmetrəʊ/", "метро", "метро"),
        v("ticket", "/ˈtɪkɪt/", "билет", "билет"),
        v("fare", "/feə/", "стоимость проезда", "жол ақысы"),
        v("driver", "/ˈdraɪvə/", "водитель", "жүргізуші"),
        v("passenger", "/ˈpæsɪndʒə/", "пассажир", "жолаушы"),
        v("traffic jam", "/ˈtræfɪk dʒæm/", "пробка", "көлік кептелісі"),
        v("drive", "/draɪv/", "водить машину", "көлік жүргізу"),
        v("ride", "/raɪd/", "ехать (верхом, на велосипеде)", "міну, тебу"),
        v("miss", "/mɪs/", "опоздать (на транспорт); скучать", "(көліктен) қалу; сағыну"),
        v("catch", "/kætʃ/", "успеть (на транспорт); ловить", "(көлікке) үлгеру; ұстау"),
      ],
      tasks: [
        ch(K.gap, "I go to university ___ bus.", ["on", "by", "in", "with"], "by",
          rk("by + транспорт без артикля: by bus.", "by + артикльсіз көлік: by bus."), "I go to university by bus."),
        ch(K.gap, "She goes to work ___ foot.", ["by", "on", "in", "with"], "on",
          rk("Пешком — on foot (исключение).", "Жаяу — on foot (ерекшелік).")),
        ch(K.gap, "Quick! Get ___ the bus!", ["in", "on", "into", "at"], "on",
          rk("bus, train, plane — get on / get off.", "bus, train, plane — get on / get off.")),
        ch(K.gap, "She got ___ the taxi at the hotel.", ["off", "out of", "on", "down"], "out of",
          rk("car, taxi — get in / get out of.", "car, taxi — get in / get out of.")),
        ch(K.ant, rk("Антоним: «catch the bus»", "Антонимі: «catch the bus»"), ["miss the bus", "take the bus", "drive the bus", "get on the bus"], "miss the bus",
          rk("catch — успеть, miss — опоздать.", "catch — үлгеру, miss — қалып қою.")),
        mt(K.match, MQ, [["traffic jam", "пробка"], ["fare", "стоимость проезда"], ["passenger", "пассажир"], ["bus stop", "остановка"], ["driver", "водитель"]],
          rk("Самые нужные слова для поездок по городу.", "Қала ішінде жүруге керек ең қажетті сөздер.")),
        ch(K.error, rk("Найди правильное предложение", "Дұрыс сөйлемді тап"), ["I go to work by the car.", "I go to work by car.", "I go to work with car.", "I go to work on car."], "I go to work by car.",
          rk("by car — без артикля.", "by car — артикльсіз.")),
        ord(K.build, rk("Составь: «Сколько времени занимает дорога?»", "Құра: «Жолға қанша уақыт кетеді?»"), "How long does it take?",
          rk("How long does it take? — устойчивый вопрос о времени в пути.", "How long does it take? — жолдағы уақыт туралы тұрақты сұрақ.")),
        inp(K.write, rk("Переведи: «Я опоздала на автобус.»", "Аудар: «Мен автобустан қалып қойдым.»"), ["I missed the bus", "I missed my bus"],
          rk("miss the bus — опоздать на автобус (past: missed).", "miss the bus — автобустан қалу (өткен шақ: missed).")),
        ch(K.dialog, "— Which bus goes to the airport? — …", ["Number 92.", "By bus.", "It takes an hour.", "Yes, it does."], "Number 92.",
          rk("Which bus…? — какой автобус? Ответ: номер.", "Which bus…? — қай автобус? Жауап: нөмірі.")),
      ],
      text: {
        en: "Almaty is a big city, and transport is very important for students. Many students take the bus because it is cheap: one ride costs about 200 tenge if you pay by card. The metro is fast and clean, but it has only one line. Some people prefer taxis, especially at night. In the morning there is a lot of traffic, and buses are often full. That's why Aruzhan rides her bike to university when the weather is good. It takes her only fifteen minutes.",
        ru: "Алматы — большой город, и транспорт очень важен для студентов. Многие студенты ездят на автобусе, потому что это дёшево: одна поездка стоит около 200 тенге, если платить картой. Метро быстрое и чистое, но в нём только одна линия. Некоторые предпочитают такси, особенно ночью. Утром на дорогах много машин, и автобусы часто переполнены. Поэтому, когда хорошая погода, Аружан ездит в университет на велосипеде. Это занимает у неё всего пятнадцать минут.",
        kk: "Алматы — үлкен қала, сондықтан студенттер үшін көліктің маңызы зор. Көп студент автобуспен жүреді, өйткені бұл арзан: картамен төлесең, бір рет жүру шамамен 200 теңге тұрады. Метро жылдам әрі таза, бірақ оның бір ғана желісі бар. Кейбіреулер, әсіресе түнде, таксиді таңдайды. Таңертең жолда көлік көп, автобустар жиі лық толы болады. Сондықтан ауа райы жақсы болғанда Аружан университетке велосипедпен барады. Бұған небәрі он бес минут кетеді.",
        questions: [
          ch(K.right, "Why do many students take the bus?", ["It is fast", "It is cheap", "It is new", "It is free"], "It is cheap"),
          ch(K.right, "What is the problem with the metro?", ["It is dirty", "It has only one line", "It is expensive", "It is slow"], "It has only one line"),
          ch(K.right, "When do people often take taxis?", ["In the morning", "At night", "At lunch", "On Mondays"], "At night"),
          ch(K.right, "How long does it take Aruzhan to get to university by bike?", ["Five minutes", "Fifteen minutes", "Fifty minutes", "An hour"], "Fifteen minutes"),
        ],
      },
      dialog: [
        d("A", "Excuse me, which bus goes to Mega shopping centre?", "Простите, какой автобус идёт до торгового центра «Мега»?", "Кешіріңіз, «Мега» сауда орталығына қай автобус барады?"),
        d("B", "You can take number 12 or the metro.", "Можно сесть на двенадцатый или поехать на метро.", "12-автобусқа отыруға немесе метромен баруға болады."),
        d("A", "Which is faster?", "Что быстрее?", "Қайсысы жылдамырақ?"),
        d("B", "The bus, but there's a lot of traffic now.", "Автобус, но сейчас много машин.", "Автобус, бірақ қазір көлік көп."),
        d("A", "How long does it take by bus?", "Сколько ехать на автобусе?", "Автобуспен қанша уақыт кетеді?"),
        d("B", "About twenty-five minutes. The stop is over there.", "Минут двадцать пять. Остановка вон там.", "Шамамен жиырма бес минут. Аялдама анау жақта."),
        d("A", "Where do I get off?", "Где мне выходить?", "Қай жерде түсуім керек?"),
        d("B", "Get off at the sixth stop. You'll see it.", "Выходите на шестой остановке. Вы его увидите.", "Алтыншы аялдамада түсіңіз. Оны көресіз."),
        d("A", "Thank you so much!", "Большое спасибо!", "Көп рахмет!"),
      ],
      speaking: {
        ru: "Расскажи, как ты добираешься до университета: каким транспортом, сколько это занимает, сколько стоит, бывают ли пробки. Какой транспорт ты любишь больше всего и почему?",
        kk: "Университетке қалай баратыныңды айт: қандай көлікпен, қанша уақыт кетеді, қанша тұрады, кептеліс бола ма. Қай көлікті бәрінен көп ұнатасың және неге?",
        phrases: ["I go to university by …", "It takes about … minutes.", "The fare is …", "I get off at …", "I often miss the bus.", "There's a lot of traffic in the morning."],
      },
      writing: {
        ru: "Напиши подруге из другого города, как добраться от вокзала до твоего дома или университета: какой транспорт, где сесть, где выйти, сколько стоит.",
        kk: "Басқа қаладағы құрбыңа вокзалдан үйіңе немесе университетке қалай жетуге болатынын жаз: қандай көлік, қай жерден міну, қай жерде түсу, қанша тұрады.",
        minWords: 60,
      },
    },
    {
      id: "A2-past-simple", level: "A2", n: 5, cat: null, grammar: "past-simple",
      title: { ru: "Past Simple", kk: "Past Simple", en: "Past Simple" },
      theory: {
        ru: `<p><b>Past Simple</b> — простое прошедшее время. Оно описывает действия, которые <b>произошли и закончились</b> в прошлом, особенно если указано, когда.</p>
<p><b>Маркеры</b>: yesterday, last week / month / year, two days ago, in 2020, when I was a child.</p>
<p><b>Правильные глаголы</b> получают окончание <b>-ed</b>:</p>
<ul><li>work — work<b>ed</b>, watch — watch<b>ed</b></li>
<li>на -e: live — liv<b>ed</b>, like — lik<b>ed</b></li>
<li>согласная + y → <b>-ied</b>: study — stud<b>ied</b>, но play — play<b>ed</b></li>
<li>краткий ударный слог: stop — sto<b>pped</b>, plan — pla<b>nned</b></li></ul>
<p>Произношение -ed: /t/ после глухих (worked), /d/ после звонких (played), /ɪd/ после t и d (wanted, needed).</p>
<p><b>Неправильные глаголы</b> нужно выучить: go — <b>went</b>, have — <b>had</b>, see — <b>saw</b>, buy — <b>bought</b>, eat — <b>ate</b>, make — <b>made</b>, get — <b>got</b>, take — <b>took</b>, come — <b>came</b>, write — <b>wrote</b>.</p>
<table><tr><th></th><th>Все лица</th></tr>
<tr><td>+</td><td>She <b>watched</b> a film. We <b>went</b> home.</td></tr>
<tr><td>−</td><td>She <b>didn't watch</b>. We <b>didn't go</b>.</td></tr>
<tr><td>?</td><td><b>Did</b> she <b>watch</b>? <b>Did</b> you <b>go</b>?</td></tr></table>
<p><b>Главное правило</b>: после <b>did / didn't</b> глагол стоит в начальной форме. Did you <b>go</b>? (не «Did you went?»). I didn't <b>see</b> him (не «didn't saw»).</p>
<p><b>To be</b> в прошлом: I / he / she / it <b>was</b>, you / we / they <b>were</b>. Отрицание: wasn't, weren't. Вопрос: <b>Were</b> you at home? (без did!)</p>
<p>Краткие ответы: Did you like it? — Yes, I did. / No, I didn't.</p>`,
        kk: `<p><b>Past Simple</b> — жай өткен шақ. Ол өткенде <b>болып, аяқталған</b> әрекетті сипаттайды, әсіресе қашан болғаны көрсетілсе.</p>
<p><b>Белгі сөздер</b>: yesterday, last week / month / year, two days ago, in 2020, when I was a child.</p>
<p><b>Дұрыс етістіктерге</b> <b>-ed</b> жалғанады:</p>
<ul><li>work — work<b>ed</b>, watch — watch<b>ed</b></li>
<li>-e-ге аяқталса: live — liv<b>ed</b>, like — lik<b>ed</b></li>
<li>дауыссыз + y → <b>-ied</b>: study — stud<b>ied</b>, бірақ play — play<b>ed</b></li>
<li>қысқа екпінді буын: stop — sto<b>pped</b>, plan — pla<b>nned</b></li></ul>
<p>-ed айтылуы: қатаң дыбыстан кейін /t/ (worked), ұяңнан кейін /d/ (played), t мен d-дан кейін /ɪd/ (wanted, needed).</p>
<p><b>Бұрыс етістіктерді</b> жаттау керек: go — <b>went</b>, have — <b>had</b>, see — <b>saw</b>, buy — <b>bought</b>, eat — <b>ate</b>, make — <b>made</b>, get — <b>got</b>, take — <b>took</b>, come — <b>came</b>, write — <b>wrote</b>.</p>
<table><tr><th></th><th>Барлық жақтар</th></tr>
<tr><td>+</td><td>She <b>watched</b> a film. We <b>went</b> home.</td></tr>
<tr><td>−</td><td>She <b>didn't watch</b>. We <b>didn't go</b>.</td></tr>
<tr><td>?</td><td><b>Did</b> she <b>watch</b>? <b>Did</b> you <b>go</b>?</td></tr></table>
<p><b>Басты ереже</b>: <b>did / didn't</b>-тен кейін етістік бастапқы түрде тұрады. Did you <b>go</b>? («Did you went?» емес). I didn't <b>see</b> him («didn't saw» емес).</p>
<p>Өткен шақтағы <b>to be</b>: I / he / she / it <b>was</b>, you / we / they <b>were</b>. Болымсыз: wasn't, weren't. Сұрақ: <b>Were</b> you at home? (did-сіз!)</p>
<p>Қысқа жауаптар: Did you like it? — Yes, I did. / No, I didn't.</p>`,
      },
      examples: [
        ex("I watched a great film yesterday.", "Вчера я посмотрела отличный фильм.", "Кеше мен керемет фильм көрдім."),
        ex("We went to Burabay last summer.", "Прошлым летом мы ездили в Боровое.", "Өткен жазда біз Бурабайға бардық."),
        ex("She studied all night before the exam.", "Она занималась всю ночь перед экзаменом.", "Ол емтихан алдында түні бойы оқыды."),
        ex("I didn't see you at the party.", "Я не видела тебя на вечеринке.", "Мен сені кешеде көрмедім."),
        ex("Did you buy the tickets? — Yes, I did.", "Ты купила билеты? — Да.", "Билеттерді алдың ба? — Иә, алдым."),
        ex("The concert was amazing!", "Концерт был потрясающим!", "Концерт керемет болды!"),
        ex("Where were you two hours ago?", "Где ты была два часа назад?", "Екі сағат бұрын қайда болдың?"),
        ex("My grandmother made baursaks on Sunday.", "Бабушка в воскресенье сделала баурсаки.", "Әжем жексенбіде бауырсақ пісірді."),
      ],
      vocab: [
        v("yesterday", "/ˈjestədeɪ/", "вчера", "кеше"),
        v("ago", "/əˈɡəʊ/", "назад (тому назад)", "бұрын"),
        v("last", "/lɑːst/", "прошлый, последний", "өткен, соңғы"),
        v("went", "/went/", "пошёл, поехал (go)", "барды (go)"),
        v("saw", "/sɔː/", "увидел (see)", "көрді (see)"),
        v("bought", "/bɔːt/", "купил (buy)", "сатып алды (buy)"),
        v("ate", "/et/", "съел (eat)", "жеді (eat)"),
        v("made", "/meɪd/", "сделал (make)", "жасады (make)"),
        v("took", "/tʊk/", "взял (take)", "алды (take)"),
        v("came", "/keɪm/", "пришёл (come)", "келді (come)"),
        v("wrote", "/rəʊt/", "написал (write)", "жазды (write)"),
        v("met", "/met/", "встретил (meet)", "кездесті (meet)"),
        v("found", "/faʊnd/", "нашёл (find)", "тапты (find)"),
        v("was", "/wɒz/", "был, была (be)", "болды (be)"),
        v("were", "/wɜː/", "были (be)", "болды (be, көпше)"),
      ],
      tasks: [
        ch(K.gap, "Yesterday I ___ to the cinema.", ["go", "goes", "went", "gone"], "went",
          rk("go — went (неправильный глагол). Yesterday — маркер Past Simple.", "go — went (бұрыс етістік). Yesterday — Past Simple белгісі."), "Yesterday I went to the cinema."),
        ch(K.gap, "___ you see the new film?", ["Do", "Did", "Were", "Was"], "Did",
          rk("Вопрос в прошлом: Did + подлежащее + глагол.", "Өткен шақтағы сұрақ: Did + бастауыш + етістік.")),
        ch(K.error, rk("Найди правильное предложение", "Дұрыс сөйлемді тап"), ["I didn't went home.", "I didn't go home.", "I not went home.", "I don't went home."], "I didn't go home.",
          rk("После didn't — начальная форма: didn't go.", "didn't-тен кейін — бастапқы түр: didn't go.")),
        inp(K.gap, "She ___ (study) French at school.", ["studied"],
          rk("study → studied (y → ied).", "study → studied (y → ied).")),
        inp(K.gap, "We ___ (stop) at a café on the way.", ["stopped"],
          rk("stop → stopped: согласная удваивается.", "stop → stopped: дауыссыз екі еселенеді.")),
        mt(K.match, rk("Соедини глагол и его форму в прошедшем времени", "Етістікті оның өткен шақ түрімен сәйкестендір"), [["buy", "bought"], ["see", "saw"], ["eat", "ate"], ["take", "took"], ["write", "wrote"]],
          rk("Неправильные глаголы нужно учить наизусть.", "Бұрыс етістіктерді жатқа білу керек.")),
        ch(K.gap, "___ you at home last night?", ["Did", "Was", "Were", "Do"], "Were",
          rk("С to be вопрос без did: Were you…?", "to be етістігімен сұрақ did-сіз құрылады: Were you…?")),
        ch(K.tense, rk("Выбери время: «Два года назад я жила в Таразе.»", "Шақты таңда: «Екі жыл бұрын мен Таразда тұрдым.»"), ["Present Simple", "Past Simple", "Future Simple", "Present Continuous"], "Past Simple",
          rk("ago — маркер Past Simple: I lived in Taraz two years ago.", "ago — Past Simple белгісі: I lived in Taraz two years ago.")),
        ord(K.build, rk("Составь: «Мы встретились в университете.»", "Құра: «Біз университетте кездестік.»"), "We met at university.",
          rk("meet — met (неправильный глагол).", "meet — met (бұрыс етістік).")),
        inp(K.write, rk("Переведи: «Вчера было холодно.»", "Аудар: «Кеше суық болды.»"), ["It was cold yesterday", "Yesterday it was cold", "It was cold"],
          rk("it + was: It was cold yesterday.", "it + was: It was cold yesterday.")),
      ],
      text: {
        en: "Last weekend Gulnaz had a wonderful time. On Saturday morning she met her friends and they went to Medeu. They took the cable car up to Shymbulak, and the view was amazing. They walked a lot and took hundreds of photos. For lunch they ate hot soup in a small café. In the evening Gulnaz was very tired, so she didn't go out. On Sunday she studied for her exam and called her grandmother. It was a perfect weekend!",
        ru: "В прошлые выходные Гульназ замечательно провела время. В субботу утром она встретилась с подругами, и они поехали на Медеу. Они поднялись на канатной дороге до Шымбулака, и вид был потрясающим. Они много гуляли и сделали сотни фотографий. На обед они ели горячий суп в маленьком кафе. Вечером Гульназ очень устала, поэтому никуда не пошла. В воскресенье она готовилась к экзамену и позвонила бабушке. Это были идеальные выходные!",
        kk: "Өткен демалыста Гүлназ керемет уақыт өткізді. Сенбі күні таңертең ол құрбыларымен кездесіп, олар Медеуге барды. Аспалы жолмен Шымбұлаққа көтерілді, көрініс керемет болды. Олар көп серуендеп, жүздеген сурет түсірді. Түскі асқа шағын кафеде ыстық сорпа ішті. Кешке Гүлназ қатты шаршады, сондықтан ешқайда шықпады. Жексенбіде ол емтиханға дайындалып, әжесіне қоңырау шалды. Бұл тамаша демалыс болды!",
        questions: [
          ch(K.right, "Where did Gulnaz go on Saturday?", ["To Medeu and Shymbulak", "To the cinema", "To her grandmother's", "To university"], "To Medeu and Shymbulak"),
          ch(K.right, "What did they eat for lunch?", ["Pizza", "Hot soup", "Plov", "Nothing"], "Hot soup"),
          ch(K.right, "Why didn't Gulnaz go out in the evening?", ["She was ill", "She was very tired", "It was raining", "She had no money"], "She was very tired"),
          ch(K.right, "What did she do on Sunday?", ["She went shopping", "She studied and called her grandmother", "She went to Medeu again", "She worked"], "She studied and called her grandmother"),
        ],
      },
      dialog: [
        d("A", "Hi! How was your weekend?", "Привет! Как прошли выходные?", "Сәлем! Демалысың қалай өтті?"),
        d("B", "It was great! I went to my cousin's wedding.", "Отлично! Я была на свадьбе двоюродной сестры.", "Керемет! Немере апамның тойында болдым."),
        d("A", "Oh, nice! Where was it?", "О, здорово! Где она была?", "О, тамаша! Той қай жерде болды?"),
        d("B", "In a big restaurant in Shymkent. There were three hundred guests!", "В большом ресторане в Шымкенте. Было триста гостей!", "Шымкенттегі үлкен мейрамханада. Үш жүз қонақ болды!"),
        d("A", "Wow! Did you dance?", "Ого! Ты танцевала?", "Ойпырым-ай! Би биледің бе?"),
        d("B", "Of course! We danced all night. And what did you do?", "Конечно! Мы танцевали всю ночь. А ты что делала?", "Әрине! Түні бойы биледік. Ал сен не істедің?"),
        d("A", "Nothing special. I stayed at home and watched series.", "Ничего особенного. Сидела дома и смотрела сериалы.", "Ерекше ештеңе. Үйде отырып, телехикая көрдім."),
        d("B", "Sometimes that's the best weekend!", "Иногда это и есть лучшие выходные!", "Кейде ең жақсы демалыс сол!"),
      ],
      speaking: {
        ru: "Расскажи о своих прошлых выходных или о самом запоминающемся дне в жизни: где ты была, с кем, что делала, что тебе понравилось. Используй минимум 6 неправильных глаголов.",
        kk: "Өткен демалысың немесе өміріңдегі ең есте қалған күн туралы айт: қайда болдың, кіммен, не істедің, не ұнады. Кемінде 6 бұрыс етістік қолдан.",
        phrases: ["Last weekend I went to …", "It was amazing.", "We had a great time.", "I didn't …", "Did you …?", "Two days ago I …"],
      },
      writing: {
        ru: "Напиши рассказ «My best holiday»: когда и куда ты ездила, с кем, что делала, что ела, что случилось интересного. Используй was / were, правильные и неправильные глаголы.",
        kk: "«My best holiday» әңгімесін жаз: қашан және қайда бардың, кіммен, не істедің, не жедің, қандай қызық оқиға болды. was / were, дұрыс және бұрыс етістіктерді қолдан.",
        minWords: 70,
      },
    },
    {
      id: "A2-future-simple", level: "A2", n: 6, cat: null, grammar: "future-simple",
      title: { ru: "Future Simple", kk: "Future Simple", en: "Future Simple" },
      theory: {
        ru: `<p><b>Future Simple</b> строится с помощью <b>will</b> + глагол в начальной форме. Will одинаков для всех лиц.</p>
<table><tr><th></th><th>Все лица</th></tr>
<tr><td>+</td><td>I <b>will</b> (I'll) help you.</td></tr>
<tr><td>−</td><td>She <b>will not</b> (won't) come.</td></tr>
<tr><td>?</td><td><b>Will</b> you call me? — Yes, I will. / No, I won't.</td></tr></table>
<p><b>Когда используется will</b>:</p>
<ul><li><b>решение в момент речи</b>: It's cold. I'll close the window.</li>
<li><b>предсказание, мнение</b> (часто с I think, maybe, probably): I think it will rain tomorrow.</li>
<li><b>обещание</b>: I'll call you tonight, I promise.</li>
<li><b>предложение помощи</b>: I'll carry your bag.</li>
<li><b>просьба</b>: Will you help me, please?</li>
<li><b>факты о будущем</b>: I will be 20 next month.</li></ul>
<p><b>Маркеры</b>: tomorrow, next week / year, in two days, soon, in the future, one day.</p>
<p><b>Will или be going to?</b></p>
<ul><li><b>be going to</b> — заранее принятый план: I'm going to visit my parents this weekend (я уже решила).</li>
<li><b>will</b> — решение прямо сейчас: The phone is ringing. — I'll answer it!</li></ul>
<p><b>Важно</b>:</p>
<ul><li>После will — глагол без to и без -s: She will <b>go</b> (не «will goes», не «will to go»).</li>
<li>Won't = will not. Не путай с want (хотеть).</li>
<li>После <b>when, if</b> (когда, если) в значении будущего используется Present Simple: When I <b>finish</b> university, I will work abroad (не «when I will finish»).</li></ul>`,
        kk: `<p><b>Future Simple</b> <b>will</b> + бастапқы түрдегі етістік арқылы жасалады. Will барлық жақта бірдей.</p>
<table><tr><th></th><th>Барлық жақтар</th></tr>
<tr><td>+</td><td>I <b>will</b> (I'll) help you.</td></tr>
<tr><td>−</td><td>She <b>will not</b> (won't) come.</td></tr>
<tr><td>?</td><td><b>Will</b> you call me? — Yes, I will. / No, I won't.</td></tr></table>
<p><b>Will қашан қолданылады</b>:</p>
<ul><li><b>сөйлеп тұрған сәтте қабылданған шешім</b>: It's cold. I'll close the window.</li>
<li><b>болжам, пікір</b> (көбіне I think, maybe, probably сөздерімен): I think it will rain tomorrow.</li>
<li><b>уәде</b>: I'll call you tonight, I promise.</li>
<li><b>көмек ұсыну</b>: I'll carry your bag.</li>
<li><b>өтініш</b>: Will you help me, please?</li>
<li><b>болашақ туралы факт</b>: I will be 20 next month.</li></ul>
<p><b>Белгі сөздер</b>: tomorrow, next week / year, in two days, soon, in the future, one day.</p>
<p><b>Will ме, әлде be going to ма?</b></p>
<ul><li><b>be going to</b> — алдын ала жасалған жоспар: I'm going to visit my parents this weekend (мен бұрыннан шештім).</li>
<li><b>will</b> — дәл қазір қабылданған шешім: The phone is ringing. — I'll answer it!</li></ul>
<p><b>Маңызды</b>:</p>
<ul><li>will-ден кейін етістік to-сыз және -s-сыз тұрады: She will <b>go</b> («will goes» емес, «will to go» емес).</li>
<li>Won't = will not. Оны want (қалау) сөзімен шатастырма.</li>
<li>Болашақ мағынасындағы <b>when, if</b> (қашан, егер) сөздерінен кейін Present Simple қолданылады: When I <b>finish</b> university, I will work abroad («when I will finish» емес).</li></ul>`,
      },
      examples: [
        ex("I'll call you tomorrow, I promise.", "Я позвоню тебе завтра, обещаю.", "Ертең саған қоңырау шаламын, уәде беремін."),
        ex("I think it will be sunny at the weekend.", "Думаю, на выходных будет солнечно.", "Менің ойымша, демалыста күн ашық болады."),
        ex("Don't worry, I won't tell anyone.", "Не переживай, я никому не скажу.", "Уайымдама, ешкімге айтпаймын."),
        ex("Will you help me with my homework?", "Ты поможешь мне с домашним заданием?", "Үй тапсырмасына көмектесесің бе?"),
        ex("The bag looks heavy. I'll carry it for you.", "Сумка выглядит тяжёлой. Я донесу её.", "Сөмке ауыр сияқты. Мен көтеріп берейін."),
        ex("She will be twenty next month.", "В следующем месяце ей будет двадцать.", "Келесі айда ол жиырмаға толады."),
        ex("When I finish university, I'll travel the world.", "Когда я окончу университет, я буду путешествовать по миру.", "Университетті бітірген соң, әлемді аралаймын."),
      ],
      vocab: [
        v("will", "/wɪl/", "вспомогательный глагол будущего времени", "келер шақтың көмекші етістігі"),
        v("tomorrow", "/təˈmɒrəʊ/", "завтра", "ертең"),
        v("next", "/nekst/", "следующий", "келесі"),
        v("soon", "/suːn/", "скоро", "жақында"),
        v("future", "/ˈfjuːtʃə/", "будущее", "болашақ"),
        v("promise", "/ˈprɒmɪs/", "обещать; обещание", "уәде беру; уәде"),
        v("probably", "/ˈprɒbəbli/", "вероятно", "мүмкін, бәлкім"),
        v("maybe", "/ˈmeɪbi/", "может быть", "мүмкін, бәлкім"),
        v("plan", "/plæn/", "план; планировать", "жоспар; жоспарлау"),
        v("hope", "/həʊp/", "надеяться", "үміттену"),
        v("decide", "/dɪˈsaɪd/", "решать", "шешу"),
        v("become", "/bɪˈkʌm/", "становиться", "болу (айналу)"),
        v("forget", "/fəˈɡet/", "забывать", "ұмыту"),
        v("weather", "/ˈweðə/", "погода", "ауа райы"),
      ],
      tasks: [
        ch(K.gap, "I think it ___ rain tomorrow.", ["will", "is", "does", "was"], "will",
          rk("Предсказание с I think → will.", "I think сөзімен айтылған болжам → will."), "I think it will rain tomorrow."),
        ch(K.error, rk("Найди правильное предложение", "Дұрыс сөйлемді тап"), ["She will goes to Astana.", "She will go to Astana.", "She will to go to Astana.", "She wills go to Astana."], "She will go to Astana.",
          rk("will + глагол без to и без -s.", "will + to-сыз және -s-сыз етістік.")),
        ch(K.choose, rk("Что значит «won't»?", "«Won't» нені білдіреді?"), ["хочу", "не буду (will not)", "хотела", "должна"], "не буду (will not)",
          rk("won't = will not. Не путай с want — хотеть.", "won't = will not. Оны want (қалау) сөзімен шатастырма.")),
        ch(K.right, rk("Звонит телефон. Ты решаешь ответить:", "Телефон шырылдап тұр. Жауап беруді шештің:"), ["I'll answer it!", "I answer it!", "I'm answer it!", "I answered it!"], "I'll answer it!",
          rk("Решение в момент речи — will.", "Сөйлеп тұрған сәтте қабылданған шешім — will.")),
        ch(K.gap, "When I ___ university, I'll work in a bank.", ["will finish", "finish", "finished", "finishing"], "finish",
          rk("После when в значении будущего — Present Simple.", "Болашақ мағынасындағы when-нен кейін — Present Simple.")),
        ch(K.dialog, "— Will you come to my party? — Yes, …", ["I will.", "I'll.", "I do.", "I come."], "I will.",
          rk("Краткий положительный ответ без сокращения: Yes, I will.", "Болымды қысқа жауап қысқартусыз: Yes, I will.")),
        inp(K.write, rk("Переведи: «Я помогу тебе.»", "Аудар: «Мен саған көмектесемін.»"), ["I will help you", "I'll help you"],
          rk("Предложение помощи — I'll help you.", "Көмек ұсыну — I'll help you.")),
        ord(K.build, rk("Составь: «Я никогда тебя не забуду.»", "Құра: «Мен сені ешқашан ұмытпаймын.»"), "I will never forget you.",
          rk("never стоит между will и глаголом.", "never will мен етістіктің арасында тұрады.")),
        ch(K.tense, rk("Выбери время: «Завтра я буду дома весь день.»", "Шақты таңда: «Ертең мен күні бойы үйде боламын.»"), ["Present Simple", "Past Simple", "Future Simple", "Present Continuous"], "Future Simple",
          rk("tomorrow + будущее → I will be at home all day.", "tomorrow + болашақ → I will be at home all day.")),
        inp(K.gap, "Don't worry. I ___ (not / tell) your secret. (сокращённо / қысқартып)", ["won't tell", "will not tell"],
          rk("will not = won't + глагол.", "will not = won't + етістік.")),
      ],
      text: {
        en: "Dariga is twenty and she dreams about her future. «In two years I will finish university and get my degree in IT,» she says. «I think I will work for a big company in Astana. Maybe I will live abroad for a year to improve my English. I'll probably buy a small flat and I'll definitely get a cat!» Her mother smiles: «And will you visit us?» «Of course, Mum. I'll come home every holiday, I promise.»",
        ru: "Дариге двадцать лет, и она мечтает о будущем. «Через два года я окончу университет и получу диплом по IT, — говорит она. — Думаю, я буду работать в большой компании в Астане. Может быть, я поживу год за границей, чтобы улучшить английский. Наверное, я куплю небольшую квартиру и обязательно заведу кошку!» Мама улыбается: «А нас ты будешь навещать?» «Конечно, мама. Я буду приезжать домой на каждые каникулы, обещаю».",
        kk: "Дариға жиырма жаста, ол болашағын армандайды. «Екі жылдан кейін университетті бітіріп, IT саласы бойынша диплом аламын, — дейді ол. — Менің ойымша, Астанадағы үлкен компанияда жұмыс істеймін. Мүмкін, ағылшын тілімді жетілдіру үшін бір жыл шетелде тұрармын. Бәлкім, шағын пәтер сатып алармын, ал мысықты міндетті түрде асыраймын!» Анасы күледі: «Бізге келіп тұрасың ба?» «Әрине, апа. Әр демалыста үйге келіп тұрамын, уәде беремін».",
        questions: [
          ch(K.right, "When will Dariga finish university?", ["Next year", "In two years", "In five years", "This year"], "In two years"),
          ch(K.right, "Where does she think she will work?", ["In Almaty", "In a big company in Astana", "Abroad", "At home"], "In a big company in Astana"),
          ch(K.right, "Why will she maybe live abroad?", ["To improve her English", "To get married", "To buy a flat", "To study IT"], "To improve her English"),
          ch(K.right, "What does she promise her mother?", ["To get a cat", "To come home every holiday", "To buy a car", "To call every day"], "To come home every holiday"),
        ],
      },
      dialog: [
        d("A", "Oh no, I forgot my umbrella, and it's raining!", "О нет, я забыла зонт, а идёт дождь!", "Қап, қолшатырымды ұмытып кетіппін, ал жаңбыр жауып тұр!"),
        d("B", "Don't worry, I'll share mine with you.", "Не переживай, я поделюсь своим.", "Уайымдама, өзімдікімен бөлісемін."),
        d("A", "Thanks! Will you go to the library after class?", "Спасибо! Ты пойдёшь в библиотеку после занятия?", "Рахмет! Сабақтан кейін кітапханаға барасың ба?"),
        d("B", "Yes, I will. I have a test on Friday.", "Да. У меня в пятницу тест.", "Иә, барамын. Жұма күні тестім бар."),
        d("A", "I think it will be difficult.", "Думаю, он будет сложным.", "Менің ойымша, ол қиын болады."),
        d("B", "Maybe. But we'll study together, okay?", "Может быть. Но мы позанимаемся вместе, хорошо?", "Мүмкін. Бірақ бірге дайындаламыз, жарай ма?"),
        d("A", "Great idea! I'll bring some snacks.", "Отличная идея! Я принесу перекус.", "Керемет ой! Мен жеңіл тамақ әкелемін."),
        d("B", "Perfect. See you at three!", "Отлично. Увидимся в три!", "Тамаша. Сағат үште көріскенше!"),
      ],
      speaking: {
        ru: "Расскажи о своём будущем через 5 и через 10 лет: где ты будешь жить, кем работать, что изменится. Используй I think, maybe, probably + will.",
        kk: "5 және 10 жылдан кейінгі болашағың туралы айт: қайда тұрасың, кім болып жұмыс істейсің, не өзгереді. I think, maybe, probably + will тіркестерін қолдан.",
        phrases: ["I think I will …", "Maybe I'll live in …", "I'll probably …", "I won't …", "I promise I'll …", "When I finish university, I'll …"],
      },
      writing: {
        ru: "Напиши письмо себе в будущее («Dear future me…»): какие у тебя мечты и предсказания, что ты обещаешь себе. Используй will, won't и минимум одно предложение с when.",
        kk: "Болашақтағы өзіңе хат жаз («Dear future me…»): армандарың мен болжамдарың қандай, өзіңе не уәде бересің. will, won't және when қатысқан кемінде бір сөйлем қолдан.",
        minWords: 70,
      },
    },
    {
      id: "A2-present-continuous", level: "A2", n: 7, cat: null, grammar: "present-continuous",
      title: { ru: "Present Continuous", kk: "Present Continuous", en: "Present Continuous" },
      theory: {
        ru: `<p><b>Present Continuous</b> — настоящее длительное время. Оно описывает действие, которое происходит <b>прямо сейчас</b> или <b>в этот период</b>.</p>
<p><b>Формула</b>: am / is / are + глагол с <b>-ing</b>.</p>
<table><tr><th></th><th>Пример</th></tr>
<tr><td>+</td><td>I <b>am reading</b>. She <b>is working</b>. They <b>are studying</b>.</td></tr>
<tr><td>−</td><td>I'm not reading. She <b>isn't</b> working. They <b>aren't</b> studying.</td></tr>
<tr><td>?</td><td><b>Are</b> you reading? <b>Is</b> she working? — Yes, she is. / No, she isn't.</td></tr></table>
<p><b>Когда используется</b>:</p>
<ul><li>прямо сейчас: Look! It<b>'s snowing</b>.</li>
<li>временно, в этот период: I<b>'m living</b> with my aunt this month.</li>
<li>планы на ближайшее будущее (договорённости): I<b>'m meeting</b> Dana tonight.</li></ul>
<p><b>Маркеры</b>: now, right now, at the moment, today, this week, Look!, Listen!</p>
<p><b>Правописание -ing</b>: read — reading; e выпадает: write — writ<b>ing</b>, make — mak<b>ing</b>; удвоение после краткого ударного слога: sit — si<b>tting</b>, swim — swi<b>mming</b>, run — ru<b>nning</b>; ie → y: lie — l<b>ying</b>.</p>
<p><b>Present Simple или Continuous?</b></p>
<ul><li>I <b>work</b> in a bank (всегда, постоянно). — I<b>'m working</b> from home today (сегодня, временно).</li>
<li>She usually <b>drinks</b> tea, but now she<b>'s drinking</b> coffee.</li></ul>
<p><b>Глаголы состояния</b> обычно не используются в Continuous: know, like, love, want, need, understand, believe. Говорим I <b>know</b>, не «I'm knowing»; I <b>want</b> it, не «I'm wanting».</p>`,
        kk: `<p><b>Present Continuous</b> — нақ осы шақ. Ол <b>дәл қазір</b> немесе <b>осы кезеңде</b> болып жатқан әрекетті сипаттайды.</p>
<p><b>Формуласы</b>: am / is / are + <b>-ing</b> жалғанған етістік.</p>
<table><tr><th></th><th>Мысал</th></tr>
<tr><td>+</td><td>I <b>am reading</b>. She <b>is working</b>. They <b>are studying</b>.</td></tr>
<tr><td>−</td><td>I'm not reading. She <b>isn't</b> working. They <b>aren't</b> studying.</td></tr>
<tr><td>?</td><td><b>Are</b> you reading? <b>Is</b> she working? — Yes, she is. / No, she isn't.</td></tr></table>
<p><b>Қашан қолданылады</b>:</p>
<ul><li>дәл қазір: Look! It<b>'s snowing</b>.</li>
<li>уақытша, осы кезеңде: I<b>'m living</b> with my aunt this month.</li>
<li>жақын болашақтағы жоспарлар (келісімдер): I<b>'m meeting</b> Dana tonight.</li></ul>
<p><b>Белгі сөздер</b>: now, right now, at the moment, today, this week, Look!, Listen!</p>
<p><b>-ing жазылуы</b>: read — reading; e түсіп қалады: write — writ<b>ing</b>, make — mak<b>ing</b>; қысқа екпінді буыннан кейін екі еселенеді: sit — si<b>tting</b>, swim — swi<b>mming</b>, run — ru<b>nning</b>; ie → y: lie — l<b>ying</b>.</p>
<p><b>Present Simple ме, әлде Continuous па?</b></p>
<ul><li>I <b>work</b> in a bank (әрдайым, тұрақты). — I<b>'m working</b> from home today (бүгін, уақытша).</li>
<li>She usually <b>drinks</b> tea, but now she<b>'s drinking</b> coffee.</li></ul>
<p><b>Күй етістіктері</b> әдетте Continuous-та қолданылмайды: know, like, love, want, need, understand, believe. I <b>know</b> деп айтамыз, «I'm knowing» емес; I <b>want</b> it, «I'm wanting» емес.</p>`,
      },
      examples: [
        ex("I'm reading a very interesting book now.", "Сейчас я читаю очень интересную книгу.", "Қазір мен өте қызықты кітап оқып жатырмын."),
        ex("Look! It's snowing!", "Смотри! Идёт снег!", "Қара! Қар жауып тұр!"),
        ex("She isn't sleeping, she's doing her homework.", "Она не спит, она делает домашнее задание.", "Ол ұйықтап жатқан жоқ, үй тапсырмасын орындап жатыр."),
        ex("What are you doing? — I'm cooking dinner.", "Что ты делаешь? — Готовлю ужин.", "Не істеп жатырсың? — Кешкі ас әзірлеп жатырмын."),
        ex("We're studying for exams this week.", "На этой неделе мы готовимся к экзаменам.", "Осы аптада біз емтихандарға дайындалып жатырмыз."),
        ex("Are you listening to me?", "Ты меня слушаешь?", "Мені тыңдап отырсың ба?"),
        ex("I'm meeting my friends at six tonight.", "Сегодня в шесть я встречаюсь с друзьями.", "Бүгін сағат алтыда достарыммен кездесемін."),
      ],
      vocab: [
        v("now", "/naʊ/", "сейчас", "қазір"),
        v("moment", "/ˈməʊmənt/", "момент", "сәт"),
        v("look", "/lʊk/", "смотреть", "қарау"),
        v("listen", "/ˈlɪsn/", "слушать", "тыңдау"),
        v("wait", "/weɪt/", "ждать", "күту"),
        v("wear", "/weə/", "носить (одежду)", "кию"),
        v("sit", "/sɪt/", "сидеть", "отыру"),
        v("stand", "/stænd/", "стоять", "тұру"),
        v("run", "/rʌn/", "бегать", "жүгіру"),
        v("swim", "/swɪm/", "плавать", "жүзу"),
        v("rain", "/reɪn/", "идти (о дожде); дождь", "(жаңбыр) жауу; жаңбыр"),
        v("snow", "/snəʊ/", "идти (о снеге); снег", "(қар) жауу; қар"),
        v("chat", "/tʃæt/", "болтать, переписываться", "әңгімелесу, чатта жазысу"),
        v("prepare", "/prɪˈpeə/", "готовить(ся)", "дайындау, дайындалу"),
      ],
      tasks: [
        ch(K.gap, "Listen! The baby ___ .", ["cries", "is crying", "cry", "are crying"], "is crying",
          rk("Listen! — действие происходит сейчас: is crying.", "Listen! — әрекет қазір болып жатыр: is crying."), "Listen! The baby is crying."),
        ch(K.gap, "We ___ for the bus at the moment.", ["wait", "are waiting", "is waiting", "waits"], "are waiting",
          rk("at the moment + we → are waiting.", "at the moment + we → are waiting.")),
        inp(K.gap, "She ___ (write) an email now.", ["is writing", "'s writing", "s writing"],
          rk("write → writing (e выпадает).", "write → writing (e түсіп қалады).")),
        inp(K.gap, "They ___ (swim) in the pool right now.", ["are swimming", "'re swimming", "re swimming"],
          rk("swim → swimming (удвоение m).", "swim → swimming (m екі еселенеді).")),
        ch(K.tense, rk("Выбери время: «Обычно я пью чай, но сейчас пью кофе.» Вторая часть:", "Шақты таңда: «Әдетте шай ішемін, бірақ қазір кофе ішіп отырмын.» Екінші бөлігі:"), ["but now I drink coffee", "but now I'm drinking coffee", "but now I drank coffee", "but now I will drink coffee"], "but now I'm drinking coffee",
          rk("usually → Present Simple, now → Present Continuous.", "usually → Present Simple, now → Present Continuous.")),
        ch(K.error, rk("Найди правильное предложение", "Дұрыс сөйлемді тап"), ["I'm knowing the answer.", "I know the answer.", "I knowing the answer.", "I am know the answer."], "I know the answer.",
          rk("know — глагол состояния, в Continuous не используется.", "know — күй етістігі, Continuous-та қолданылмайды.")),
        ch(K.error, rk("Где ошибка?", "Қате қайда?"), ["She is wearing a red dress.", "They are playing tennis.", "He working now.", "I'm sitting in the park."], "He working now.",
          rk("Нужен глагол is: He is working now.", "is етістігі керек: He is working now.")),
        ord(K.build, rk("Составь: «Что ты сейчас делаешь?»", "Құра: «Сен қазір не істеп жатырсың?»"), "What are you doing now?",
          rk("Вопросительное слово + are + you + -ing.", "Сұрау сөз + are + you + -ing.")),
        ch(K.dialog, "— Is it raining? — No, …", ["it isn't.", "it doesn't.", "it not.", "it wasn't."], "it isn't.",
          rk("Краткий ответ с is: No, it isn't.", "is-пен қысқа жауап: No, it isn't.")),
        inp(K.write, rk("Переведи: «Я сейчас готовлю ужин.»", "Аудар: «Мен қазір кешкі ас әзірлеп жатырмын.»"), ["I am cooking dinner now", "I'm cooking dinner now", "I am making dinner now", "I'm making dinner now", "I'm cooking dinner", "I am cooking dinner", "Now I'm cooking dinner"],
          rk("am + cooking: I'm cooking dinner now.", "am + cooking: I'm cooking dinner now.")),
      ],
      text: {
        en: "It's Saturday afternoon and the Bekovs are at home. Mum is cooking plov in the kitchen and Dad is helping her. Grandma is sitting on the sofa and watching an old Kazakh film. Little Alikhan isn't doing his homework — he's playing a video game! Aida, the oldest daughter, is in her room. She's chatting with her friends and choosing a dress for a party tonight. Outside it's snowing, but inside it's warm and the house smells delicious.",
        ru: "Субботний день, и Бековы дома. Мама готовит плов на кухне, а папа ей помогает. Бабушка сидит на диване и смотрит старый казахский фильм. Маленький Алихан не делает домашнее задание — он играет в видеоигру! Аида, старшая дочь, в своей комнате. Она переписывается с подругами и выбирает платье на сегодняшнюю вечеринку. На улице идёт снег, но дома тепло и вкусно пахнет.",
        kk: "Сенбі күні түстен кейін, Бековтар үйде. Анасы ас үйде палау пісіріп жатыр, ал әкесі оған көмектесіп жүр. Әжесі диванда отырып, ескі қазақ фильмін көріп отыр. Кішкентай Әлихан үй тапсырмасын орындап жатқан жоқ — ол бейнеойын ойнап отыр! Үлкен қызы Аида өз бөлмесінде. Ол құрбыларымен чатта жазысып, бүгінгі кешке көйлек таңдап жатыр. Сыртта қар жауып тұр, бірақ үй іші жылы әрі тамақтың хош иісі аңқиды.",
        questions: [
          ch(K.right, "What is Mum doing?", ["Watching a film", "Cooking plov", "Sleeping", "Chatting"], "Cooking plov"),
          ch(K.right, "Who is watching a film?", ["Dad", "Grandma", "Aida", "Alikhan"], "Grandma"),
          ch(K.right, "What is Alikhan doing?", ["His homework", "Playing a video game", "Helping Mum", "Reading"], "Playing a video game"),
          ch(K.right, "What is the weather like?", ["It's raining", "It's snowing", "It's sunny", "It's windy"], "It's snowing"),
        ],
      },
      dialog: [
        d("A", "Hi, Zhanel! What are you doing?", "Привет, Жанель! Что делаешь?", "Сәлем, Жанель! Не істеп жатырсың?"),
        d("B", "I'm sitting in a café and waiting for Asel.", "Сижу в кафе и жду Асель.", "Кафеде отырып, Әселді күтіп отырмын."),
        d("A", "Is she coming soon?", "Она скоро придёт?", "Ол жақында келе ме?"),
        d("B", "I hope so. She's driving here, but there's a traffic jam.", "Надеюсь. Она едет сюда на машине, но там пробка.", "Солай деп ойлаймын. Ол осында көлікпен келе жатыр, бірақ кептеліс бар."),
        d("A", "What are you doing tonight? I'm having a small party.", "Что вы делаете вечером? Я устраиваю небольшую вечеринку.", "Бүгін кешке не істейсіңдер? Мен шағын кеш өткізейін деп жатырмын."),
        d("B", "Really? We aren't doing anything special.", "Правда? У нас ничего особенного.", "Шын ба? Біздің ерекше жоспарымыз жоқ."),
        d("A", "Then come at eight! I'm making pizza.", "Тогда приходите к восьми! Я делаю пиццу.", "Онда сағат сегізде келіңдер! Мен пицца пісіремін."),
        d("B", "Sounds great! We're coming.", "Звучит отлично! Мы придём.", "Керемет! Біз келеміз."),
      ],
      speaking: {
        ru: "Посмотри в окно или вокруг себя и опиши вслух, что происходит прямо сейчас: кто что делает, какая погода. Затем расскажи о своих планах на вечер (I'm meeting…, I'm going…).",
        kk: "Терезеден немесе айналаңа қарап, дәл қазір не болып жатқанын дауыстап сипатта: кім не істеп жатыр, ауа райы қандай. Содан кейін кешкі жоспарларың туралы айт (I'm meeting…, I'm going…).",
        phrases: ["Right now I'm …", "She is wearing …", "It's raining.", "What are you doing?", "I'm not …", "This week I'm …"],
      },
      writing: {
        ru: "Представь, что ты отправляешь подруге сообщение с места событий (кафе, парк, университет, свадьба). Опиши, что происходит вокруг и что делают люди. Используй минимум 8 глаголов в Present Continuous.",
        kk: "Құрбыңа оқиға болып жатқан жерден (кафе, саябақ, университет, той) хабарлама жіберіп отырсың деп елестет. Айналада не болып жатқанын және адамдардың не істеп жатқанын сипатта. Present Continuous-тағы кемінде 8 етістік қолдан.",
        minWords: 70,
      },
    },
    {
      id: "A2-dialogues", level: "A2", n: 8, cat: "colloquial", grammar: null,
      title: { ru: "Бытовые диалоги", kk: "Тұрмыстық диалогтар", en: "Everyday conversations" },
      theory: {
        ru: `<p>В живой речи англичане и американцы используют короткие разговорные фразы. Они делают речь естественной и вежливой.</p>
<p><b>Просьбы</b> (от простой к более вежливой):</p>
<ul><li>Can you help me? — Ты можешь мне помочь?</li>
<li>Could you open the window, please? — Не могли бы вы открыть окно?</li>
<li>Would you mind waiting a minute? — Вы не против подождать минутку?</li>
<li>Ответы: Sure! / Of course. / No problem. / Sorry, I can't.</li></ul>
<p><b>Предложения и приглашения</b>: Do you want to grab a coffee? — Хочешь выпить кофе? Shall we go? — Пойдём? Let's meet at five. — Давай встретимся в пять. How about a film tonight? — Как насчёт фильма вечером?</p>
<p><b>Согласие и отказ</b>: Sounds good! / Great idea! / I'd love to! — I'm afraid I can't. / Maybe next time. / Thanks, but I'm busy.</p>
<p><b>Реакции</b>:</p>
<table><tr><th>Фраза</th><th>Значение</th></tr>
<tr><td>Really?</td><td>Правда?</td></tr>
<tr><td>That's great! / Awesome!</td><td>Здорово!</td></tr>
<tr><td>Oh no! / That's a pity.</td><td>О нет! / Жаль.</td></tr>
<tr><td>No way!</td><td>Не может быть!</td></tr>
<tr><td>I see. / Got it.</td><td>Понятно.</td></tr>
<tr><td>Never mind. / No worries.</td><td>Ничего страшного.</td></tr></table>
<p><b>Если не поняла</b>: Sorry? / Pardon? — Простите? Could you say that again? — Повторите, пожалуйста. Could you speak more slowly? — Можно помедленнее? What does … mean? — Что значит…?</p>
<p><b>Заполнители пауз</b>: Well… (Ну…), Let me think… (Дай подумать…), You know… (Знаешь…), Actually… (Вообще-то…).</p>
<p>Помни: в английском очень важны <b>please</b> и <b>thank you</b>. Просьба без please звучит резко.</p>`,
        kk: `<p>Ауызекі тілде ағылшындар мен американдықтар қысқа сөйлеу тіркестерін қолданады. Олар сөйлеуді табиғи әрі сыпайы етеді.</p>
<p><b>Өтініштер</b> (қарапайымнан сыпайырағына):</p>
<ul><li>Can you help me? — Маған көмектесе аласың ба?</li>
<li>Could you open the window, please? — Терезені ашып жібересіз бе?</li>
<li>Would you mind waiting a minute? — Бір минут күте тұрсаңыз қарсы болмайсыз ба?</li>
<li>Жауаптар: Sure! / Of course. / No problem. / Sorry, I can't.</li></ul>
<p><b>Ұсыныстар мен шақырулар</b>: Do you want to grab a coffee? — Кофе ішіп келейік пе? Shall we go? — Кеттік пе? Let's meet at five. — Бесте кездесейік. How about a film tonight? — Бүгін кешке фильм көрсек қайтеді?</p>
<p><b>Келісу және бас тарту</b>: Sounds good! / Great idea! / I'd love to! — I'm afraid I can't. / Maybe next time. / Thanks, but I'm busy.</p>
<p><b>Реакциялар</b>:</p>
<table><tr><th>Тіркес</th><th>Мағынасы</th></tr>
<tr><td>Really?</td><td>Шын ба?</td></tr>
<tr><td>That's great! / Awesome!</td><td>Керемет!</td></tr>
<tr><td>Oh no! / That's a pity.</td><td>Әттең! / Өкінішті.</td></tr>
<tr><td>No way!</td><td>Болмайды! Мүмкін емес!</td></tr>
<tr><td>I see. / Got it.</td><td>Түсінікті.</td></tr>
<tr><td>Never mind. / No worries.</td><td>Ештеңе етпейді.</td></tr></table>
<p><b>Түсінбей қалсаң</b>: Sorry? / Pardon? — Кешіріңіз? Could you say that again? — Қайталап жібересіз бе? Could you speak more slowly? — Баяуырақ сөйлей аласыз ба? What does … mean? — …деген не?</p>
<p><b>Үзілісті толтыратын сөздер</b>: Well… (Ал енді…), Let me think… (Ойланайын…), You know… (Білесің бе…), Actually… (Шынын айтсам…).</p>
<p>Есте сақта: ағылшын тілінде <b>please</b> және <b>thank you</b> сөздері өте маңызды. please-сіз айтылған өтініш дөрекі естіледі.</p>`,
      },
      examples: [
        ex("Could you pass me the salt, please?", "Не передашь мне соль, пожалуйста?", "Тұзды беріп жібересің бе?"),
        ex("Do you want to grab a coffee after class?", "Хочешь выпить кофе после занятия?", "Сабақтан кейін кофе ішіп келейік пе?"),
        ex("Sounds good! Let's meet at the entrance.", "Звучит отлично! Давай встретимся у входа.", "Жақсы! Кіреберісте кездесейік."),
        ex("I'm afraid I can't. I have to work.", "Боюсь, не смогу. Мне нужно работать.", "Өкінішке қарай, бара алмаймын. Жұмыс істеуім керек."),
        ex("Sorry, could you say that again?", "Извините, не могли бы вы повторить?", "Кешіріңіз, қайталап жібересіз бе?"),
        ex("I lost my keys! — Oh no! Let's look for them.", "Я потеряла ключи! — О нет! Давай поищем.", "Кілттерімді жоғалтып алдым! — Әттең! Іздейік."),
        ex("Thanks for your help! — No worries.", "Спасибо за помощь! — Не за что.", "Көмегің үшін рахмет! — Түк те етпейді."),
      ],
      vocab: [
        v("could", "/kʊd/", "мог бы (вежливая просьба)", "…а аласыз ба (сыпайы өтініш)"),
        v("sure", "/ʃʊə/", "конечно", "әрине"),
        v("of course", "/əv ˈkɔːs/", "конечно", "әрине"),
        v("problem", "/ˈprɒbləm/", "проблема", "мәселе"),
        v("afraid", "/əˈfreɪd/", "боящийся; к сожалению (I'm afraid)", "қорқатын; өкінішке қарай (I'm afraid)"),
        v("mind", "/maɪnd/", "возражать; ум", "қарсы болу; ақыл"),
        v("idea", "/aɪˈdɪə/", "идея", "ой, идея"),
        v("pity", "/ˈpɪti/", "жалость; жаль (what a pity)", "өкініш; өкінішті"),
        v("really", "/ˈrɪəli/", "правда, действительно", "шынымен"),
        v("actually", "/ˈæktʃuəli/", "вообще-то, на самом деле", "шынында, негізі"),
        v("pardon", "/ˈpɑːdn/", "простите? (переспрос)", "кешіріңіз? (қайта сұрау)"),
        v("awesome", "/ˈɔːsəm/", "потрясающий, классный", "керемет"),
        v("busy", "/ˈbɪzi/", "занятой", "бос емес"),
        v("invite", "/ɪnˈvaɪt/", "приглашать", "шақыру"),
        v("borrow", "/ˈbɒrəʊ/", "брать взаймы", "қарызға алу, уақытша алу"),
      ],
      tasks: [
        ch(K.right, rk("Самый вежливый вариант просьбы:", "Өтініштің ең сыпайы түрі:"), ["Open the door.", "Could you open the door, please?", "You open the door.", "Open door now."], "Could you open the door, please?",
          rk("Could you… please? — вежливая просьба.", "Could you… please? — сыпайы өтініш.")),
        ch(K.dialog, "— Do you want to go to the cinema tonight? — …", ["Sounds good!", "You're welcome.", "Never mind.", "Pardon me."], "Sounds good!",
          rk("Sounds good! — согласие на предложение.", "Sounds good! — ұсынысқа келісу.")),
        ch(K.dialog, "— Can you come to my party on Saturday? — I'm afraid …", ["I can't.", "I can.", "of course.", "sounds good."], "I can't.",
          rk("I'm afraid I can't — вежливый отказ.", "I'm afraid I can't — сыпайы бас тарту.")),
        mt(K.match, rk("Соедини фразу и значение", "Тіркесті мағынасымен сәйкестендір"), [["No way!", "Не может быть!"], ["Never mind.", "Ничего страшного."], ["Got it.", "Понятно."], ["What a pity!", "Как жаль!"], ["Pardon?", "Простите? (переспрос)"]],
          rk("Реакции делают разговор живым.", "Реакциялар әңгімені жандандырады.")),
        ch(K.right, rk("Ты не расслышала, что сказал собеседник. Что сказать?", "Әңгімелесушінің сөзін естімей қалдың. Не дейсің?"), ["Sorry, could you say that again?", "No problem.", "Sounds good.", "Of course."], "Sorry, could you say that again?",
          rk("Переспросить: Sorry? / Pardon? / Could you say that again?", "Қайта сұрау: Sorry? / Pardon? / Could you say that again?")),
        ch(K.syn, rk("Синоним «Of course»", "«Of course» тіркесінің синонимі"), ["Sure", "Sorry", "Maybe", "Pardon"], "Sure",
          rk("Sure = Of course = Конечно.", "Sure = Of course = Әрине.")),
        ord(K.build, rk("Составь: «Давай встретимся в пять.»", "Құра: «Бесте кездесейік.»"), "Let's meet at five.",
          rk("Let's + глагол — давай(те) сделаем.", "Let's + етістік — …йік, …йық."), "Let's meet at five."),
        inp(K.write, rk("Переведи: «Нет проблем.»", "Аудар: «Еш мәселе жоқ.»"), ["No problem", "No problems", "No worries"],
          rk("No problem — частый ответ на просьбу или благодарность.", "No problem — өтінішке немесе алғысқа жиі берілетін жауап.")),
        ch(K.gap, "Would you mind ___ the window?", ["close", "closing", "to close", "closed"], "closing",
          rk("После Would you mind — глагол с -ing.", "Would you mind-тан кейін -ing жалғанған етістік келеді.")),
        ch(K.dialog, "— I passed my driving test! — …", ["That's great!", "What a pity!", "Never mind.", "Pardon?"], "That's great!",
          rk("На хорошую новость: That's great! / Congratulations!", "Жақсы жаңалыққа: That's great! / Congratulations!")),
      ],
      text: {
        en: "Yesterday Amina had a busy day. In the morning she asked her roommate, «Could you lend me your charger, please? Mine is broken.» «Sure, no problem,» said her roommate. At university her friend invited her to a café. «I'd love to, but I'm afraid I have a seminar,» Amina answered. «Never mind, maybe tomorrow!» In the evening a tourist asked her the way, but he spoke very fast. «Sorry, could you speak more slowly?» Amina said, and then she helped him find the metro.",
        ru: "Вчера у Амины был насыщенный день. Утром она спросила соседку: «Не одолжишь мне зарядку, пожалуйста? Моя сломалась». «Конечно, без проблем», — сказала соседка. В университете подруга пригласила её в кафе. «С удовольствием, но, боюсь, у меня семинар», — ответила Амина. «Ничего страшного, может, завтра!» Вечером турист спросил у неё дорогу, но говорил очень быстро. «Простите, не могли бы вы говорить помедленнее?» — сказала Амина, а потом помогла ему найти метро.",
        kk: "Кеше Әминаның күні қарбалас болды. Таңертең ол бөлмелес құрбысынан: «Зарядтағышыңды бере тұрасың ба? Менікі бұзылып қалды», — деп сұрады. «Әрине, еш мәселе жоқ», — деді құрбысы. Университетте құрбысы оны кафеге шақырды. «Қуана барар едім, бірақ өкінішке қарай, семинарым бар», — деп жауап берді Әмина. «Ештеңе етпейді, мүмкін ертең!» Кешке бір турист одан жол сұрады, бірақ өте тез сөйледі. «Кешіріңіз, баяуырақ сөйлей аласыз ба?» — деді Әмина, содан кейін оған метроны табуға көмектесті.",
        questions: [
          ch(K.right, "What did Amina need in the morning?", ["A pen", "A charger", "Money", "A book"], "A charger"),
          ch(K.right, "Why didn't Amina go to the café?", ["She was ill", "She had a seminar", "She had no money", "She didn't like coffee"], "She had a seminar"),
          ch(K.right, "What was the problem with the tourist?", ["He was rude", "He spoke very fast", "He didn't speak English", "He was lost in the dorm"], "He spoke very fast"),
          ch(K.right, "Where did the tourist want to go?", ["To the metro", "To a hotel", "To the airport", "To a café"], "To the metro"),
        ],
      },
      dialog: [
        d("A", "Hey, Aruzhan! Do you want to grab lunch?", "Привет, Аружан! Хочешь пообедать вместе?", "Сәлем, Аружан! Бірге түскі ас ішейік пе?"),
        d("B", "I'd love to, but I'm a bit busy right now.", "С удовольствием, но я сейчас немного занята.", "Қуана барар едім, бірақ қазір сәл бос емеспін."),
        d("A", "No worries. How about in an hour?", "Ничего страшного. Как насчёт через час?", "Ештеңе етпейді. Бір сағаттан кейін ше?"),
        d("B", "Sounds good! Actually, could you help me with something?", "Отлично! Слушай, а можешь мне кое с чем помочь?", "Жақсы! Айтпақшы, маған бір нәрсеге көмектесе аласың ба?"),
        d("A", "Sure! What is it?", "Конечно! Что такое?", "Әрине! Не болды?"),
        d("B", "Could I borrow your notes from yesterday's lecture?", "Можно взять твой конспект вчерашней лекции?", "Кешегі дәрістің конспектісін уақытша беріп тұрасың ба?"),
        d("A", "Of course. Here you are.", "Конечно. Держи.", "Әрине. Мә, ал."),
        d("B", "Thanks a lot! You're the best.", "Огромное спасибо! Ты лучшая.", "Көп рахмет! Сен ең жақсысың."),
        d("A", "No problem. See you at one!", "Не за что. Увидимся в час!", "Түк те етпейді. Сағат бірде көріскенше!"),
      ],
      speaking: {
        ru: "Разыграй 3 мини-диалога: попроси что-то у одногруппницы, пригласи подругу в кафе и вежливо откажись от приглашения. Используй could, would you mind, I'm afraid, sounds good.",
        kk: "3 шағын диалог ойна: курстасыңнан бір нәрсе сұра, құрбыңды кафеге шақыр және шақырудан сыпайы бас тарт. could, would you mind, I'm afraid, sounds good тіркестерін қолдан.",
        phrases: ["Could you …, please?", "Do you want to …?", "Sounds good!", "I'm afraid I can't.", "Sorry, could you say that again?", "No worries."],
      },
      writing: {
        ru: "Напиши переписку в мессенджере (8–10 сообщений) с подругой: договоритесь встретиться, обсудите время и место, одна из вас вежливо попросит перенести встречу.",
        kk: "Құрбыңмен мессенджердегі хат алмасуды жаз (8–10 хабарлама): кездесуге келісіп, уақыты мен орнын талқылаңдар, біреуің кездесуді басқа уақытқа ауыстыруды сыпайы сұрасын.",
        minWords: 60,
      },
    },
  ];

  list.forEach((t) => { if (!t.words) t.words = t.vocab.map((x) => x.en); });
  PK.topics = (PK.topics || []).concat(list);
})();
