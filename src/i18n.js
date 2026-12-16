import { ref } from 'vue'

// Лёгкая локализация без внешних зависимостей: t() читает locale внутри
// рендера, поэтому Vue сам отслеживает зависимость и перерисовывает текст.

const STORAGE_KEY = 'oyan-lang'

export const LOCALES = [
  { code: 'kk', label: 'ҚАЗ' },
  { code: 'ru', label: 'РУС' },
  { code: 'en', label: 'ENG' },
]

export const messages = {
  kk: {
    meta: {
      title: 'Oyan — оян және баста',
      description:
        'Oyan — тәртіп пен әдет трекері: лентаға созылған қолды ұстап қалып, сол бес минутты өзіңе қайтарады. 30 күндегі тәртіп, әдеттер, мақсаттар, рефлексия, жеке AI-тәлімгер, достармен челлендждер және сториске арналған апта қорытындысы.',
    },
    nav: {
      week: 'Апта қорытындысы',
      features: 'Мүмкіндіктер',
      ai: 'AI-тәлімгер',
      get: 'Жүктеу',
    },
    hero: {
      line1: 'Оян.',
      line2: 'Баста.',
      line3: 'Өзгер.',
      sub: 'Тәртіп — ерік-жігер емес, күн сайынғы кішкентай іс. Oyan лентаға созылған қолды ұстап қалып, бес минутты есептелген күнге айналдырады.',
      scroll: 'айналдыр — бұл қолыңнан келеді',
      newTag: 'Жаңа',
      newText: 'Апта тәртібі — сторисқа',
    },
    // Сцена «лента»: бір минутқа ашылған Instagram және оны ұстап қалатын баннер.
    feed: {
      cap1: 'Бір минутқа ғана аштым.',
      clockLabel: 'лентада',
      cap2: 'Ал кеш өтіп кетті.',
      bannerNow: 'қазір',
      bannerTitle: 'Instagram аштың',
      bannerBody: 'Алдымен «Оқу» болсын ба? Бар болғаны 5 минут.',
      cap3: 'Oyan дәл осы сәтті ұстайды.',
      cap3Sub: 'Бұғаттау да, тыйым да жоқ. Тек дер кезінде қойылған сұрақ.',
      fine: 'iPhone-да «Команды» арқылы жұмыс істейді. Баптау — бірнеше минут, тікелей Oyan-ның басты бетінен.',
      tags: ['сенбейсің', 'соңына дейін қара', '7-бөлім', 'тағы бір видео', 'апта топ-5', 'жоқ, олай емес'],
    },
    // Сцена «таймер»: телефондағы бес минут.
    timer: {
      caps: [
        { title: 'Лента орнына бес минут.', sub: 'Хабарламаны бассаң — таймер бірден жүреді.' },
        {
          title: 'Марафон емес. Бір шағын қадам.',
          sub: 'Қаласаң — жалғастырасың. Қаламасаң — осының өзі жеткілікті.',
        },
        { title: 'Күн есептелді.', sub: 'Бір іс жеткілікті — күн тәртіпке қосылады. Көп керек емес. Күн сайын керек.' },
      ],
      back: 'Артқа',
      habit: 'Оқу',
      hint: 'Жай ғана баста — кез келген сәтте тоқтай аласың',
      pause: 'Кідірту',
      done: 'Дайын',
      counted: 'Күн есептелді',
      // Тәртіп: 30 күннің ішінде есептелген күндер — қосымшадағыдай.
      discipline: 'Тәртіп: 30 күннің {n} күні',
    },
    // Сцена «апта қорытындысы»: сториске арналған карточка. Карточкадағы
    // жазулар қосымшадағымен бірдей (startupApp, src/i18n.js → week).
    week: {
      eyebrow: 'Апта қорытындысы',
      caps: [
        {
          title: 'Жексенбіде — апта тәртібі.',
          sub: 'Oyan аптаңды бір карточкаға жинайды: неше күн есептелді және неше рет іс лентаны жеңді.',
        },
        {
          title: 'Бір рет бассаң — сториске кетеді.',
          sub: 'Сурет сторис пішімінде дайын. Әдет атаулары — тек өзің қоссаң ғана.',
        },
        {
          title: 'Достарың көреді. Өз аптасын бастайды.',
          sub: 'Карточкада Oyan мекенжайы тұр. Келесі осындай апта солардікі болуы мүмкін.',
        },
      ],
      card: {
        title: 'Менің аптам',
        range: '9–15 қараша',
        // Басты жол — апта тәртібі, қосымшадағы карточкадағыдай.
        discTitle: 'Апта тәртібі',
        discValue: '7 күннің {n} күні',
        stats: [
          { value: 9, label: 'рет лентаның орнына істі таңдадым' },
          { value: 64, label: 'минут скроллдың орнына іс' },
        ],
        tagline: 'лентаға жабысып қалуға қарсы қосымша',
        site: 'oyan-app.netlify.app',
      },
      story: { you: 'Сенің сторисің', now: 'қазір' },
      reactions: ['Бұл қандай қосымша?', 'Мен де бастаймын 🔥', 'Сілтемесін жіберші'],
      fans: [4, 6],
    },
    // Сцена «ішінде не бар»: мүмкіндіктер карточкалары.
    reel: {
      eyebrow: 'Ішінде не бар',
      title: 'Шағын қадаммен жүруге керегіңнің бәрі',
      cards: [
        {
          title: 'Әдеттер',
          text: 'Бір рет басып бастайсың, таймер мен серия бар. Бүгін орындасаң — күн есептеледі.',
        },
        {
          title: 'Күні бар тапсырмалар',
          text: 'Істі керек күнге жаз — Oyan дәл сол күні еске салады, оған дейін мазаламайды.',
        },
        {
          title: 'Қадамдық мақсаттар',
          text: 'Үлкен мақсат мерзімі бар қадамдарға бөлінеді. Қаншасы қалғаны көрініп тұрады.',
        },
        {
          title: 'Рефлексия',
          text: 'Кешке жарты минут: көңіл күй, не кедергі болды, күн туралы бір-екі сөз.',
        },
        {
          title: 'Достармен челлендж',
          text: 'Бәріне бір әдет: бүгін кім белгіленгенін көресің. Бірге тәртіп ұзағырақ сақталады.',
        },
        {
          title: '30 күндегі тәртіп',
          text: 'Кемінде бір іс жасалған күн есептеледі. Бір бос күн — қалыпты, бастысы — қатарынан екеуі болмасын.',
        },
      ],
      ui: {
        habits: ['💪 Жаттығу', '📚 Оқу', '📘 Ағылшын'],
        habitsDone: '3/3 орындалды',
        today: 'Бүгін',
        task1: 'Банкке қоңырау шалу',
        planned: 'Жоспарланған',
        task2: 'Сақтандыруды ұзарту',
        task2Date: 'жм, 3 қаз · 09:00',
        toastTitle: 'Бүгін осыны істейтін күн 📌',
        goal: '🎯 Он кітап оқу',
        goalStep: '10 қадамның 6-шысы',
        goalSteps: ['«Атомдық әдеттер»', '«Абай жолы», 1-том', '«Ойлау: жылдам және баяу»'],
        mood: 'Күнің қалай өтті?',
        obstacles: ['Күш болмады', 'Телефонға алаңдадым', 'Уақыт болмады'],
        pair: '«Жүгіру» челленджі',
        you: 'Сен',
        friend: 'Досың',
        nudge: 'Түрткі салу 👋',
        discLabel: '30 күндегі тәртіп',
      },
    },
    ai: {
      eyebrow: 'Жеке AI-тәлімгер',
      title1: 'Ол сені біледі',
      title2: 'және алға шақырады',
      chips: ['💪 Жаттығу — орындалды', '📈 Тәртіп: 30 күннің 21-і', '😮‍💨 Кеше күш болмады', '🎯 Мақсат: 10 кітап'],
      msg: 'Жаттығу жасалды — күн есептелді. 30 күннің 21 күні: маховик айнала бастады. Көңіл күй барда оқуға бес минут табыла ма?',
      btnPrimary: '5 минут бастау →',
      btnGhost: 'Қазір емес — кешке еске сал',
      note: 'Негізінде — Anthropic компаниясының Claude моделі. Жылы, нақты, қысымсыз сөйлейді. Деректер тек сенің келісіміңмен жіберіледі.',
    },
    finale: {
      odo1: 'Осы жерге жету үшін ≈ {m} м айналдырдың.',
      odo2: 'Енді айналдыру емес, істеу керек.',
      trust: 'Тегін · Жарнамасыз · iPhone үшін',
      odoLabel: 'айналдырылды',
      meter: 'м',
    },
    cta: {
      title: 'Ояну уақыты',
      sub: 'Тәртіп — күн сайынғы кішкентай іс. Алғашқы шаршы — бүгін.',
      appStore: 'Жақында App Store-да',
      appStoreReady: 'App Store-дан жүктеу',
      googlePlay: 'Жақында Google Play-де',
      googlePlayReady: 'Google Play-ден жүктеу',
    },
    footer: {
      privacy: 'Құпиялылық саясаты',
      note: 'өміріңді шағын қадаммен өзгерт',
    },
    join: {
      title: 'Сені шақырды',
      sub: 'Oyan-дағы жұптық әдетке қосыл — бір-біріңнің прогресіңді күн сайын көресіңдер.',
      codeLabel: 'Шақыру коды',
      open: 'Oyan-да ашу',
      copy: 'Кодты көшіру',
      copied: 'Код көшірілді',
      stepsTitle: 'Қосымша жоқ па немесе түйме жұмыс істемеді ме?',
      step1Link: 'Oyan-ды орнатып',
      step1Rest: ', аккаунтқа кір.',
      step2: '«Әдеттер» қойындысын аш.',
      step3: '«Жұптық әдеттер» бөлімінің төменінде «Досымның коды бар» дегенді бас.',
      step4: 'Кодты қой:',
      home: '← Басты бетке',
    },
    challengeInvite: {
      title: 'Сені Oyan-дағы челленджге шақырды',
      sub: 'Бір әдетті бірге жасаймыз: кім бүгін белгіленгенін күн сайын көресің.',
      codeLabel: 'Челлендж коды',
      stepsTitle: 'Қосымша жоқ па немесе түйме жұмыс істемеді ме?',
      step1Link: 'Oyan-ды орнатып',
      step1Rest: ', аккаунтқа кір.',
      step2: '«Әдеттер» → «Челлендждер» қойындысын аш.',
      step3: '«Менде код бар» дегенді бас.',
    },
    reset: {
      doneTitle: 'Құпия сөз жаңартылды',
      doneSub: 'Oyan қосымшасына оралып, жаңа құпия сөзбен кіріңіз.',
      checkTitle: 'Құпия сөзді қалпына келтіру',
      checking: 'Сілтемені тексеріп жатырмыз…',
      newTitle: 'Жаңа құпия сөз',
      newSub: 'Кіру үшін жаңа құпия сөз ойлап табыңыз.',
      phNew: 'Жаңа құпия сөз',
      phRepeat: 'Құпия сөзді қайталаңыз',
      saving: 'Сақталуда…',
      save: 'Құпия сөзді сақтау',
      linkInvalid: 'Сілтеме жарамсыз немесе ескірген. Қосымшадан жаңасын сұраңыз.',
      tooShort: 'Құпия сөз кемінде 6 таңбадан тұруы керек.',
      mismatch: 'Құпия сөздер сәйкес келмейді.',
      failed: 'Құпия сөзді жаңарту мүмкін болмады',
    },
  },

  ru: {
    meta: {
      title: 'Oyan — проснись и начни',
      description:
        'Oyan — трекер дисциплины и привычек, который перехватывает ленту и возвращает тебе пять минут. Дисциплина за 30 дней, привычки, цели, рефлексия, личный AI-наставник, челленджи с друзьями и итоги недели карточкой для сторис.',
    },
    nav: {
      week: 'Итоги недели',
      features: 'Возможности',
      ai: 'AI-наставник',
      get: 'Скачать',
    },
    hero: {
      line1: 'Проснись.',
      line2: 'Начни.',
      line3: 'Меняйся.',
      sub: 'Дисциплина — не сила воли, а маленькое дело каждый день. Oyan перехватывает ленту и превращает пять минут в засчитанный день.',
      scroll: 'листай — ты это умеешь',
      newTag: 'Новое',
      newText: 'Дисциплина недели — в сторис',
    },
    // Сцена «лента»: Instagram «на минутку» и баннер, который его перехватывает.
    feed: {
      cap1: 'Только на минутку.',
      clockLabel: 'в ленте',
      cap2: 'И вечер закончился.',
      bannerNow: 'сейчас',
      // Как в приложении: wake.opened.
      bannerTitle: 'Тянет в Instagram?',
      bannerBody: 'Может, сначала «Чтение»? Всего 5 минут.',
      cap3: 'Oyan ловит этот момент.',
      cap3Sub: 'Без блокировок и запретов. Просто вовремя заданный вопрос.',
      fine: 'Работает на iPhone через «Команды». Настройка — пара минут, прямо с главного экрана Oyan.',
      tags: ['ты не поверишь', 'смотреть до конца', 'часть 7', 'ещё одно видео', 'топ-5 недели', 'а вот и нет'],
    },
    // Сцена «таймер»: пять минут в телефоне.
    timer: {
      caps: [
        { title: 'Пять минут вместо ленты.', sub: 'Тап по баннеру — и таймер уже идёт.' },
        {
          title: 'Не марафон. Один маленький шаг.',
          sub: 'Хочешь — продолжишь. Нет — этого уже достаточно.',
        },
        { title: 'День засчитан.', sub: 'Одного дела хватит — и день идёт в дисциплину. Не нужно много. Нужно каждый день.' },
      ],
      back: 'Назад',
      habit: 'Чтение',
      hint: 'Просто начни — можешь остановиться в любой момент',
      pause: 'Пауза',
      done: 'Готово',
      counted: 'День засчитан',
      // Дисциплина: засчитанные дни за 30 дней — как в приложении.
      discipline: 'Дисциплина: {n} из 30 дней',
    },
    // Сцена «итоги недели»: карточка для сторис. Надписи на карточке — те же,
    // что в приложении (startupApp, src/i18n.js → week).
    week: {
      eyebrow: 'Итоги недели',
      caps: [
        {
          title: 'В воскресенье — дисциплина недели.',
          sub: 'Oyan собирает неделю в одну карточку: сколько дней засчитано и сколько раз дело победило ленту.',
        },
        {
          title: 'Один тап — и она в сторис.',
          sub: 'Картинка уже в формате сторис. Названия привычек — только если включишь сам.',
        },
        {
          title: 'Друзья видят. И начинают свою.',
          sub: 'На карточке — адрес Oyan. Следующая такая неделя может быть их.',
        },
      ],
      card: {
        title: 'Моя неделя',
        range: '9–15 ноября',
        // Главная строка — дисциплина недели, как на карточке в приложении.
        discTitle: 'Дисциплина недели',
        discValue: '{n} из 7 дней',
        stats: [
          { value: 9, label: 'раз дело победило ленту' },
          { value: 64, label: 'минуты дела вместо скролла' },
        ],
        tagline: 'приложение против залипания в ленте',
        site: 'oyan-app.netlify.app',
      },
      story: { you: 'Твоя история', now: 'сейчас' },
      reactions: ['Что за приложение?', 'Хочу так же 🔥', 'Скинь ссылку'],
      fans: [4, 6],
    },
    // Сцена «что внутри»: карточки возможностей.
    reel: {
      eyebrow: 'Что внутри',
      title: 'Всё, чтобы идти маленькими шагами',
      cards: [
        {
          title: 'Привычки',
          text: 'Старт в один тап, таймер и серии. Сделано сегодня — день засчитан.',
        },
        {
          title: 'Задачи с датой',
          text: 'Запиши дело на нужный день — Oyan напомнит именно тогда, а до этого не тронет.',
        },
        {
          title: 'Цели по шагам',
          text: 'Большая цель делится на шаги с дедлайном. Видно, сколько осталось.',
        },
        {
          title: 'Рефлексия',
          text: 'Полминуты вечером: настроение, что мешало, пара слов о дне.',
        },
        {
          title: 'Челленджи с друзьями',
          text: 'Одна привычка на всех: видно, кто уже отметился сегодня. Вдвоём дисциплина держится дольше.',
        },
        {
          title: 'Дисциплина за 30 дней',
          text: 'Засчитан день, в котором сделано хоть одно дело. Один пустой день — нормально, главное — не два подряд.',
        },
      ],
      ui: {
        habits: ['💪 Разминка', '📚 Чтение', '📘 Английский'],
        habitsDone: '3 из 3 выполнено',
        today: 'Сегодня',
        task1: 'Позвонить в банк',
        planned: 'Запланировано',
        task2: 'Продлить страховку',
        task2Date: 'пт, 3 окт · 09:00',
        toastTitle: 'Сегодня день для этого 📌',
        goal: '🎯 Прочитать 10 книг',
        goalStep: 'Шаг 6 из 10',
        goalSteps: ['«Атомные привычки»', '«Путь Абая», том 1', '«Думай медленно… решай быстро»'],
        mood: 'Как прошёл день?',
        obstacles: ['Не было сил', 'Телефон отвлёк', 'Не было времени'],
        pair: 'Челлендж «Бег»',
        you: 'Ты',
        friend: 'Друг',
        nudge: 'Подтолкнуть 👋',
        discLabel: 'дисциплина за 30 дней',
      },
    },
    ai: {
      eyebrow: 'Личный AI-наставник',
      title1: 'Он знает тебя',
      title2: 'и зовёт вперёд',
      chips: ['💪 Разминка — сделано', '📈 Дисциплина: 21 из 30', '😮‍💨 Вчера не было сил', '🎯 Цель: 10 книг'],
      msg: 'Разминка сделана — день уже засчитан. 21 из 30 дней: маховик раскручивается. Пять минут чтения, пока настрой рядом?',
      btnPrimary: 'Начать 5 минут →',
      btnGhost: 'Не сейчас — напомни вечером',
      note: 'В основе — Claude от Anthropic. Говорит тепло, по делу и без давления. Данные уходят в AI только с твоего согласия.',
    },
    finale: {
      odo1: 'Пролистано ≈ {m} м, чтобы дойти сюда.',
      odo2: 'Дальше — не листать, а делать.',
      trust: 'Бесплатно · Без рекламы · Для iPhone',
      odoLabel: 'пролистано',
      meter: 'м',
    },
    cta: {
      title: 'Пора просыпаться',
      sub: 'Дисциплина — это маленькое дело каждый день. Первая клетка — сегодня.',
      appStore: 'Скоро в App Store',
      appStoreReady: 'Скачать в App Store',
      googlePlay: 'Скоро в Google Play',
      googlePlayReady: 'Скачать в Google Play',
    },
    footer: {
      privacy: 'Политика конфиденциальности',
      note: 'меняй жизнь маленькими шагами',
    },
    join: {
      title: 'Тебя пригласили',
      sub: 'Присоединяйся к парной привычке в Oyan — вы будете видеть прогресс друг друга каждый день.',
      codeLabel: 'Код приглашения',
      open: 'Открыть в Oyan',
      copy: 'Скопировать код',
      copied: 'Код скопирован',
      stepsTitle: 'Нет приложения или кнопка не сработала?',
      step1Link: 'Установи Oyan',
      step1Rest: ' и войди.',
      step2: 'Открой вкладку «Привычки».',
      step3: 'Внизу секции «Парные привычки» нажми «У меня есть код от друга».',
      step4: 'Вставь код',
      home: '← На главную',
    },
    challengeInvite: {
      title: 'Тебя пригласили в челлендж в Oyan',
      sub: 'Делаем одну привычку вместе: каждый день видно, кто уже отметился.',
      codeLabel: 'Код челленджа',
      stepsTitle: 'Нет приложения или кнопка не сработала?',
      step1Link: 'Установи Oyan',
      step1Rest: ' и войди.',
      step2: 'Открой «Привычки» → вкладку «Челленджи».',
      step3: 'Нажми «У меня есть код».',
    },
    reset: {
      doneTitle: 'Пароль обновлён',
      doneSub: 'Вернитесь в приложение Oyan и войдите с новым паролем.',
      checkTitle: 'Восстановление пароля',
      checking: 'Проверяем ссылку…',
      newTitle: 'Новый пароль',
      newSub: 'Придумайте новый пароль для входа.',
      phNew: 'Новый пароль',
      phRepeat: 'Повторите пароль',
      saving: 'Сохранение…',
      save: 'Сохранить пароль',
      linkInvalid: 'Ссылка недействительна или устарела. Запросите новую в приложении.',
      tooShort: 'Пароль должен быть не короче 6 символов.',
      mismatch: 'Пароли не совпадают.',
      failed: 'Не удалось обновить пароль',
    },
  },
  // Английский — для тех, кто пришёл не из Казахстана и не из России: по
  // карточке недели из чужой сторис или по приглашению в парную привычку.
  en: {
    meta: {
      title: 'Oyan — wake up and start',
      description:
        'Oyan is a discipline and habit tracker that catches you reaching for the feed and gives you back five minutes. 30-day discipline, habits, goals, reflection, a personal AI coach, challenges with friends, and a weekly recap card for your Stories.',
    },
    nav: {
      week: 'Weekly recap',
      features: 'Features',
      ai: 'AI coach',
      get: 'Download',
    },
    hero: {
      line1: 'Wake up.',
      line2: 'Start.',
      line3: 'Grow.',
      sub: 'Discipline isn’t willpower. It’s one small thing every day. Oyan catches you reaching for the feed and turns five minutes into a day that counts.',
      scroll: 'scroll — you’re good at it',
      newTag: 'New',
      newText: 'Your week’s discipline, ready for Stories',
    },
    // Сцена «лента».
    feed: {
      cap1: 'Just a quick look.',
      clockLabel: 'in the feed',
      cap2: 'And the evening’s gone.',
      bannerNow: 'now',
      bannerTitle: 'You opened Instagram',
      bannerBody: 'Maybe “Reading” first? Just 5 minutes.',
      cap3: 'Oyan catches that moment.',
      cap3Sub: 'No blocking, no bans. Just the right question at the right time.',
      fine: 'Works on iPhone through Shortcuts. Setup takes a couple of minutes, right from Oyan’s home screen.',
      tags: ['you won’t believe', 'watch till the end', 'part 7', 'one more video', 'top 5 this week', 'wait for it'],
    },
    // Сцена «таймер».
    timer: {
      caps: [
        { title: 'Five minutes instead of the feed.', sub: 'Tap the banner — and the timer is already running.' },
        {
          title: 'Not a marathon. One small step.',
          sub: 'Want to keep going? Go on. If not — that’s already enough.',
        },
        { title: 'The day counts.', sub: 'One small thing is enough to count the day toward your discipline. Not a lot — just every day.' },
      ],
      back: 'Back',
      habit: 'Reading',
      hint: 'Just start — you can stop anytime',
      pause: 'Pause',
      done: 'Done',
      counted: 'Day counted',
      // Discipline: days that counted out of the last 30, as in the app.
      discipline: 'Discipline: {n} of 30 days',
    },
    // Сцена «итоги недели»: надписи на карточке — как в приложении.
    week: {
      eyebrow: 'Weekly recap',
      caps: [
        {
          title: 'On Sunday — your week’s discipline.',
          sub: 'Oyan sums up your week in one card: how many days counted and how many times you chose doing over scrolling.',
        },
        {
          title: 'One tap — and it’s in your Stories.',
          sub: 'The image is already Stories-sized. Habit names show only if you turn them on.',
        },
        {
          title: 'Friends see it. And start their own.',
          sub: 'The card carries Oyan’s address. The next week like this could be theirs.',
        },
      ],
      card: {
        title: 'My week',
        range: 'November 9–15',
        discTitle: 'Discipline this week',
        discValue: '{n} of 7 days',
        stats: [
          { value: 9, label: 'times I chose doing over scrolling' },
          { value: 64, label: 'minutes of doing instead of scrolling' },
        ],
        tagline: 'the app against doomscrolling',
        site: 'oyan-app.netlify.app',
      },
      story: { you: 'Your story', now: 'now' },
      reactions: ['What app is this?', 'I want this too 🔥', 'Send me the link'],
      fans: [4, 6],
    },
    // Сцена «что внутри».
    reel: {
      eyebrow: 'What’s inside',
      title: 'Everything you need to move in small steps',
      cards: [
        {
          title: 'Habits',
          text: 'One-tap start, a timer and streaks. Done today — the day counts.',
        },
        {
          title: 'Tasks with a date',
          text: 'Put a task on the right day — Oyan reminds you then, and not a moment before.',
        },
        {
          title: 'Goals in steps',
          text: 'A big goal splits into steps with deadlines. You always see what’s left.',
        },
        {
          title: 'Reflection',
          text: 'Thirty seconds in the evening: your mood, what got in the way, a few words about the day.',
        },
        {
          title: 'Challenges with friends',
          text: 'One habit for everyone: you see who has checked in today. Discipline lasts longer together.',
        },
        {
          title: '30-day discipline',
          text: 'A day counts if you did at least one small thing. One empty day is fine — the point is not two in a row.',
        },
      ],
      ui: {
        habits: ['💪 Warm-up', '📚 Reading', '📘 Spanish'],
        habitsDone: '3 of 3 done',
        today: 'Today',
        task1: 'Call the bank',
        planned: 'Planned',
        task2: 'Renew insurance',
        task2Date: 'Fri, Oct 3 · 9:00 AM',
        toastTitle: 'Today’s the day for this 📌',
        goal: '🎯 Read 10 books',
        goalStep: 'Step 6 of 10',
        goalSteps: ['“Atomic Habits”', '“Deep Work”', '“Thinking, Fast and Slow”'],
        mood: 'How was your day?',
        obstacles: ['No energy', 'Distracted by my phone', 'No time'],
        pair: '“Running” challenge',
        you: 'You',
        friend: 'Friend',
        nudge: 'Nudge 👋',
        discLabel: 'discipline, last 30 days',
      },
    },
    ai: {
      eyebrow: 'Personal AI coach',
      title1: 'It knows you',
      title2: 'and moves you forward',
      chips: ['💪 Warm-up — done', '📈 Discipline: 21 of 30', '😮‍💨 No energy yesterday', '🎯 Goal: 10 books'],
      msg: 'Warm-up done — the day already counts. 21 of 30 days: the flywheel is spinning up. Five minutes of reading while the mood is here?',
      btnPrimary: 'Start 5 minutes →',
      btnGhost: 'Not now — remind me tonight',
      note: 'Powered by Claude from Anthropic. Warm, to the point, no pressure. Your data goes to the AI only with your consent.',
    },
    finale: {
      odo1: 'You scrolled ≈ {m} ft to get here.',
      odo2: 'From here on — less scrolling, more doing.',
      trust: 'Free · No ads · For iPhone',
      odoLabel: 'scrolled',
      meter: 'ft',
    },
    cta: {
      title: 'Time to wake up',
      sub: 'Discipline is one small thing every day. The first square is today.',
      appStore: 'Coming soon to the App Store',
      appStoreReady: 'Download on the App Store',
      googlePlay: 'Coming soon to Google Play',
      googlePlayReady: 'Get it on Google Play',
    },
    footer: {
      privacy: 'Privacy policy',
      note: 'change your life in small steps',
    },
    join: {
      title: 'You’re invited',
      sub: 'Join a shared habit in Oyan — you’ll see each other’s progress every day.',
      codeLabel: 'Invite code',
      open: 'Open in Oyan',
      copy: 'Copy code',
      copied: 'Code copied',
      stepsTitle: 'Don’t have the app, or the button didn’t work?',
      step1Link: 'Install Oyan',
      step1Rest: ' and log in.',
      step2: 'Open the Habits tab.',
      step3: 'At the bottom of the Shared habits section, tap “I have a code from a friend”.',
      step4: 'Paste the code',
      home: '← Back to home',
    },
    challengeInvite: {
      title: 'You’re invited to a challenge in Oyan',
      sub: 'One habit, done together: every day you see who has already checked in.',
      codeLabel: 'Challenge code',
      stepsTitle: 'Don’t have the app, or the button didn’t work?',
      step1Link: 'Install Oyan',
      step1Rest: ' and log in.',
      step2: 'Open Habits → the Challenges tab.',
      step3: 'Tap “I have a code”.',
    },
    reset: {
      doneTitle: 'Password updated',
      doneSub: 'Go back to the Oyan app and log in with your new password.',
      checkTitle: 'Reset password',
      checking: 'Checking the link…',
      newTitle: 'New password',
      newSub: 'Come up with a new password to log in.',
      phNew: 'New password',
      phRepeat: 'Repeat password',
      saving: 'Saving…',
      save: 'Save password',
      linkInvalid: 'This link is invalid or has expired. Request a new one in the app.',
      tooShort: 'The password must be at least 6 characters.',
      mismatch: 'Passwords don’t match.',
      failed: 'Couldn’t update the password',
    },
  },
}

function detect() {
  let saved = null
  try {
    saved = localStorage.getItem(STORAGE_KEY)
  } catch {
    // приватный режим — просто игнорируем хранилище
  }
  if (saved && messages[saved]) return saved
  // Язык браузера: казахский и русский — как есть; там, где по-русски обычно
  // понимают лучше, чем по-английски (Беларусь, Центральная Азия), — русский;
  // остальным — английский. Так же выбирает язык приложение.
  const lang = (navigator.languages?.[0] || navigator.language || '').toLowerCase().split(/[-_]/)[0]
  if (lang === 'kk') return 'kk'
  if (['ru', 'be', 'ky', 'tg', 'uz', 'tk'].includes(lang)) return 'ru'
  return 'en'
}

export const locale = ref(detect())

// Достаём значение по пути вида 'hero.sub'. Если ключа нет — возвращаем сам
// путь, чтобы пропажа строки была видна, а не превращалась в пустоту.
export function t(path) {
  const dict = messages[locale.value] || messages.ru
  const val = path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), dict)
  return val === undefined ? path : val
}

export function applyDocumentLocale() {
  document.documentElement.lang = locale.value
  document.title = t('meta.title')
  const desc = document.querySelector('meta[name="description"]')
  if (desc) desc.setAttribute('content', t('meta.description'))
}

export function setLocale(code) {
  if (!messages[code]) return
  locale.value = code
  try {
    localStorage.setItem(STORAGE_KEY, code)
  } catch {
    // не критично, просто не запомним выбор
  }
  applyDocumentLocale()
}
