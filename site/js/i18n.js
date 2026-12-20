// Eduzeer: language switch (O'zbek / Русский).
// The page is written in Uzbek. When Russian is chosen, every text on the page,
// including text that scripts add later, is swapped using the dictionary below.
"use strict";
const LANG_KEY = "eduzeer.lang";
let LANG = (() => { try { return localStorage.getItem(LANG_KEY) === "ru" ? "ru" : "uz"; } catch (e) { return "uz"; } })();
// picks the right language from data objects like {uz: "...", ru: "..."}
const loc = o => (o && typeof o === "object") ? (o[LANG] || o.uz) : o;

const RU = {
  // ---------- header and navigation ----------
  "Demo versiya": "Демо-версия", "Kirish": "Войти", "Parol": "Пароль", "Tizimdan chiqish": "Выйти", "Panel": "Панель",
  "Ustoz": "Учитель", "O'quvchi": "Ученик", "Bo'limlar": "Разделы", "Asosiy qismga o'tish": "Перейти к содержанию",
  "Bosh sahifa": "Главная", "Amaliy ish": "Практическая работа", "Yillik reja": "Годовой план", "Sinf paneli": "Панель класса",
  "Mening natijalarim": "Мои результаты", "Alining BSB'si": "БСБ Али", "Uy vazifasi": "Домашнее задание",
  "Ota-onamga hisobot": "Отчёт родителям", "Ota-onaga hisobot": "Отчёт родителям", "Xarita": "Карта", "Yordamchi": "Помощник",

  // ---------- home: hero ----------
  "Ali 12 ta savolni topdi. Bizni qolgan 8 tasi qiziqtiradi": "Али решил 12 заданий. Нас интересуют остальные 8",
  "O'quvchi daftarda yoki telefonda ishlaydi. Eduzeer ishni tekshiradi, xato qayerdan boshlanganini topadi va buni o'quvchiga, ustozga va ota-onaga tushunarli qilib ko'rsatadi. Hammasi ustozning o'z yillik rejasi asosida.":
    "Ученик работает в тетради или в телефоне. Eduzeer проверяет работу, находит, где началась ошибка, и понятно показывает это ученику, учителю и родителям. Всё по годовому плану самого учителя.",
  "Alining BSB'sini ko'rish": "Посмотреть БСБ Али", "Daftarni tekshirib ko'rish": "Проверить тетрадь",
  "1-varaq: BSB, 7-sinf matematika": "Лист 1: БСБ, математика 7 класс", "2-varaq: Alining javoblari, 7B": "Лист 2: ответы Али, 7B",
  "8 ta xato,": "8 ошибок,", "bitta sabab: kasrlar": "одна причина: дроби",

  // ---------- home: problem ----------
  "Bo'shliqlar odatda juda kech bilinadi": "Пробелы обычно замечают слишком поздно",
  "o'quvchigacha bitta sinfda (qonuniy chegara), maktablarning 73,1 foizi bir smenadan ko'p ishlaydi (2023/24). Ustoz har bir daftardagi xatoning sababini qidirishga ulgurmaydi.":
    "учеников в одном классе (законный предел), 73,1% школ работают больше чем в одну смену (2023/24). Учитель не успевает искать причину ошибки в каждой тетради.",
  "PISA 2025 da O'zbekiston tabiiy fanlar bo'yicha 48-o'rinda (438 ball, OECD o'rtachasi 482). O'sish katta, lekin hali o'rtachadan pastmiz.":
    "В PISA 2025 Узбекистан на 48-м месте по естественным наукам (438 баллов, среднее по ОЭСР 482). Рост большой, но мы пока ниже среднего.",
  "~20 ball": "~20 баллов",
  "PISA 2025: matn yozish yoki xulosa kabi uy vazifalarini AI bilan bajaradigan o'quvchilar tabiiy fanlarda o'rtacha shuncha past natija ko'rsatadi (taxminan bir o'quv yili). Ustozga buni ko'ra oladigan vosita kerak.":
    "PISA 2025: ученики, которые делают домашние задания вроде сочинений или конспектов с помощью ИИ, в среднем на столько ниже по естественным наукам (примерно один учебный год). Учителю нужен инструмент, который это видит.",
  "Manbalar:": "Источники:", "Manba:": "Источник:",
  "The Diplomat, 2024": "The Diplomat, 2024", "(sinf hajmi, smenalar);": "(размер классов, смены);",
  "Maktabgacha va maktab ta'limi vazirligi, 08.09.2026": "Министерство дошкольного и школьного образования, 08.09.2026",
  "va": "и", "(PISA 2025 natijasi);": "(результат PISA 2025);", "(AI va natija). OECD eslatmasi: O'zbekistonda PISA namuna standartlari to'liq bajarilmagan,": "(ИИ и результаты). Примечание ОЭСР: стандарты выборки PISA в Узбекистане выполнены не полностью,",
  "mamlakat bo'yicha izoh": "примечание по стране",

  // ---------- home: how it works ----------
  "Qanday ishlaydi": "Как это работает",
  "Ustoz yillik ish rejasini bir marta kiritadi. Shundan keyin Eduzeer faqat o'tilgan mavzular bilan ishlaydi. 7-sinf o'quvchisidan 8-sinf mavzusini hech kim so'ramaydi.":
    "Учитель один раз вводит годовой план. После этого Eduzeer работает только с пройденными темами. Никто не спросит с семиклассника тему 8 класса.",
  "O'qituvchi": "Учитель", "Yillik ish rejasini kiritadi": "Вводит годовой план", "Vazifani qo'lda (rasm) yoki elektron yuboradi": "Отправляет задание от руки (фото) или в электронном виде",
  "Natijani ko'rib chiqadi va tasdiqlaydi": "Проверяет и подтверждает результат", "O'quvchi va ota-ona": "Ученик и родители",
  "Xatosini, izohni va o'sishini ko'radi": "Видят ошибки, комментарии и рост", "Maktab va vazirlik": "Школа и министерство",
  "Qaysi hududda qaysi mavzu og'irligini ko'radi": "Видят, какая тема трудна в каком регионе", "ustozning rejasi bo'yicha": "по плану учителя",
  "Xatolarni tekshirish": "Проверка ошибок", "Plagiat va o'xshashlik": "Плагиат и сходство", "AI yozganmi?": "Написал ИИ?",
  "Xato ildizi": "Корень ошибки", "O'sish tarixi": "История роста", "Yordamchi ustoz": "Учитель-помощник",

  // ---------- home: try it ----------
  "O'zingiz sinab ko'ring": "Попробуйте сами",
  "Daftarni rasmga oling va qaysi qatorda adashganini ko'ring": "Сфотографируйте тетрадь и посмотрите, в какой строке ошибка",
  "12 ta to'g'ri javobdan ko'ra 8 ta xato ko'proq gapiradi": "8 ошибок говорят больше, чем 12 верных ответов",
  "Ko'chirilganmi, AI yozganmi, shuni tekshiradi": "Проверяет, списано ли и не написал ли ИИ",
  "Vazifalar faqat o'tilgan mavzulardan": "Задания только по пройденным темам", "Ustoz paneli": "Панель учителя",
  "Sinfda kim nimada qiynalayotgani": "Кому в классе что даётся трудно", "O'z xatolari va o'sishi": "Свои ошибки и рост",
  "Ota-ona": "Родители", "Har hafta Telegram'da qisqa xabar": "Каждую неделю короткое сообщение в Telegram",
  "Sinfdan butun respublikagacha": "От класса до всей республики", "O'quvchiga, ustozga va vazirlikka": "Ученику, учителю и министерству",

  // ---------- home: why it matters ----------
  "Bu nega muhim": "Почему это важно",
  "ustozlar qishloq maktablarida ishlaydi (2025), tajribali va sertifikatli ustozlar esa ko'proq Toshkent va viloyat markazlarida. Qishloqdagi ustoz ham xuddi shunday tahlilni oladi.":
    "учителей работают в сельских школах (2025), а опытные и сертифицированные учителя чаще в Ташкенте и областных центрах. Сельский учитель получает такой же анализ.",
  "daromadini xususiy maktabdagi oilalar ta'limga sarflaydi (davlat maktabidagi oilalar 13,2%). Davlat maktabida ustoz va oila hech narsa to'lamaydi: xarajat davlat bilan kelishuv asosida qoplanadi.":
    "дохода семьи частных школ тратят на образование (семьи государственных школ 13,2%). В государственной школе учитель и семья ничего не платят: расходы покрываются по договорённости с государством.",
  "4 va 7-sinfda diagnostika, 9-sinfda asosiy davlat imtihoni, 11-sinfda yagona davlat imtihoni: o'quv yili oxirida Navoiy va Toshkent viloyatlarida sinov. Bo'shliqni imtihongacha, iloji boricha 5-sinfdayoq topish kerak.":
    "Диагностика в 4 и 7 классах, основной госэкзамен в 9 классе, единый госэкзамен в 11 классе: пилот в конце учебного года в Навоийской и Ташкентской областях. Пробел нужно найти до экзамена, лучше уже в 5 классе.",
  "6,87 mln": "6,87 млн",
  "o'quvchi, 577,7 ming ustoz, 11 118 maktab (2025/26). Bitta mavzudagi bo'shliq minglab sinfda takrorlanadi.":
    "учеников, 577,7 тыс. учителей, 11 118 школ (2025/26). Пробел в одной теме повторяется в тысячах классов.",
  "stat.uz (SIAT), qishloqdagi ustozlar ulushi": "stat.uz (SIAT), доля сельских учителей", "Research Square, 2026": "Research Square, 2026",
  "(tajribali ustozlar qayerda);": "(где работают опытные учителя);", "Khayitova va boshq., Ekonomichnyi chasopys-XXI, 2025": "Хайитова и др., Ekonomichnyi chasopys-XXI, 2025",
  "(oila xarajatlari);": "(расходы семей);", "Prezident farmoni PF-265, 10.12.2026 (UzDaily)": "Указ Президента ПФ-265, 10.12.2026 (UzDaily)",
  "(imtihonlar);": "(экзамены);", "Milliy statistika qo'mitasi, press-reliz 31.03.2026": "Национальный комитет по статистике, пресс-релиз 31.03.2026",
  "(maktab, o'quvchi, ustoz soni).": "(число школ, учеников, учителей).",

  // ---------- business ----------
  "Biznes tomoni": "Бизнес-модель", "Raqobatchilar, narxlar va keyingi qadamlarimiz": "Конкуренты, цены и наши следующие шаги",
  "Daftarni hali hech kim tekshirmayapti": "Тетради пока никто не проверяет", "Raqobatchi": "Конкурент", "Nima qiladi": "Что делает", "Eduzeer farqi": "Отличие Eduzeer",
  "Universal AI yordamchi; O'zbekiston bilan hamkorlik": "Универсальный ИИ-помощник; сотрудничество с Узбекистаном",
  "Umumiy chatbot: milliy dastur, daftar va sinf ma'lumotlari bilan ishlamaydi": "Общий чат-бот: не работает с национальной программой, тетрадями и данными класса",
  "AI orqali ingliz tili; Oliy ta'lim vazirligi bilan memorandum (2026)": "Английский язык с ИИ; меморандум с Минвузом (2026)",
  "Asosan ingliz tili; biz maktab fanlari, o'zbek tilida": "В основном английский; мы — школьные предметы на узбекском",
  "AI matematika; UNICEF bilan pilot": "Математика с ИИ; пилот с UNICEF", "Raqamli mashqlar; biz qo'lyozma va sinflararo bo'shliq": "Цифровые упражнения; мы — рукописные работы и пробелы между классами",
  "SAT/ACT imtihoniga AI bilan tayyorlov, shaxsiy reja": "Подготовка к SAT/ACT с ИИ, личный план",
  "O'quvchiga yo'naltirilgan; biz o'qituvchi, ota-ona va maktab ham": "Ориентирован на ученика; мы — ещё и учитель, родители и школа",
  "Elektron jurnal va kundalik; davlat-xususiy sheriklik loyihasi, ilovalari Kundalik MChJ nomida": "Электронный журнал и дневник; проект ГЧП, приложения от ООО Kundalik",
  "Raqib emas, integratsiya hamkori. Davlat bilan ishlash yo'lini ham ko'rsatib bergan": "Не конкурент, а партнёр по интеграции. Он же показал, как работать с государством",
  "ChatGPT Edu (UzDaily, 26.10.2025)": "ChatGPT Edu (UzDaily, 26.10.2025)", "Efekta (daryo.uz, 28.06.2026)": "Efekta (daryo.uz, 28.06.2026)",
  "Makon AI (Digital Business, 12.10.2026)": "Makon AI (Digital Business, 12.10.2026)",
  "Bir o'quvchi uchun darslikdan arzon": "На одного ученика дешевле учебника",
  "Boshlang'ich": "Базовый", "Standart": "Стандарт", "Professional": "Профессиональный", "Davlat maktabi": "Государственная школа",
  "oyiga · 30 o'quvchigacha": "в месяц · до 30 учеников", "oyiga · 40 o'quvchigacha": "в месяц · до 40 учеников", "oyiga · 60 o'quvchigacha": "в месяц · до 60 учеников",
  "so'm / o'quvchi / oy": "сум / ученик / месяц", "Kelishuv asosida": "По договорённости", "vazirlik yoki hokimlik bilan shartnoma": "договор с министерством или хокимиятом",
  "Bozor:": "Рынок:", "Start:": "Старт:",
  "551 xususiy maktab, 157 471 o'quvchi (bir yilda +40%). Hammasi Eduzeer'dan foydalansa, yiliga taxminan 6 mlrd so'm.": "551 частная школа, 157 471 ученик (+40% за год). Если все будут пользоваться Eduzeer — около 6 млрд сумов в год.",
  "Sirdaryo, 17 xususiy maktab, 4 249 o'quvchi.": "Сырдарья, 17 частных школ, 4 249 учеников.",
  "Milliy statistika qo'mitasi, 31.03.2026": "Национальный комитет по статистике, 31.03.2026", "(xususiy maktablar soni);": "(число частных школ);",
  "stat.uz (SIAT), nodavlat maktab o'quvchilari": "stat.uz (SIAT), ученики негосударственных школ",
  "(157 471 va Sirdaryo 4 249; 2024/25 da 112 093). Bizning hisob: 157 471 o'quvchi × ~4 300 so'm × 9 oy ≈ 6 mlrd so'm; dollarda taxminan $3–4 / o'quvchi / yil.":
    "(157 471 и Сырдарья 4 249; в 2024/25 — 112 093). Наш расчёт: 157 471 ученик × ~4 300 сумов × 9 месяцев ≈ 6 млрд сумов; в долларах примерно $3–4 на ученика в год.",
  "Davlat maktablari bilan qanday ishlaymiz": "Как мы работаем с государственными школами",
  "Davlat maktabida xarajatni ustoz yoki ota-ona emas, davlat bilan tuzilgan shartnoma qoplaydi. Bu yo'lni eMaktab allaqachon bosib o'tgan: u davlat-xususiy sheriklik loyihasi, narxini esa DXSh agentligi va vazirlik birga belgilagan. Biz ham shu tartibda, lekin oilalardan obuna olmasdan ishlaymiz.":
    "В государственной школе расходы покрывает не учитель и не родители, а договор с государством. eMaktab уже прошёл этот путь: это проект государственно-частного партнёрства, а цену вместе установили Агентство по ГЧП и министерство. Мы работаем так же, но без подписки для семей.",
  "Bepul sinov": "Бесплатный пилот",
  "Gulistondagi 3 ta maktab, bir chorak. Boshida va oxirida BSB o'tkazib, bo'shliqlar qanchaga kamayganini o'lchaymiz. Bu bosqich davlatga hech narsa turmaydi.":
    "3 школы в Гулистане, одна четверть. Проводим БСБ в начале и в конце и измеряем, насколько уменьшились пробелы. Государству этот этап ничего не стоит.",
  "Viloyat bilan memorandum": "Меморандум с областью",
  "Natija bo'lsa, viloyat maktabgacha va maktab ta'limi boshqarmasi yoki hokimlik bilan kelishamiz. To'lov o'quvchi boshiga yillik litsenziya sifatida, mahalliy byudjet yoki grant hisobidan.":
    "Если есть результат, договариваемся с областным управлением образования или хокимиятом. Оплата — годовая лицензия на ученика, из местного бюджета или гранта.",
  "DXSh shartnomasi": "Договор ГЧП",
  "Respublika miqyosida vazirlik va Davlat-xususiy sheriklikni rivojlantirish agentligi bilan, eMaktab kabi. Narx davlat bilan kelishiladi, eMaktab bilan integratsiya shartnomaga kiradi.":
    "На уровне республики — с министерством и Агентством по развитию ГЧП, как eMaktab. Цена согласуется с государством, интеграция с eMaktab входит в договор.",
  "Yangi imtihonlar bilan ulanish": "Связь с новыми экзаменами",
  "2027/28 dan 4 va 7-sinf diagnostikasi boshlanadi. Natijalarini maktab, tuman va viloyat kesimida tahlil qilib berish alohida xizmat bo'ladi.":
    "С 2027/28 начинается диагностика в 4 и 7 классах. Анализ её результатов по школам, районам и областям станет отдельной услугой.",
  "Hisob-kitob (taxminiy)": "Расчёт (примерный)", "Bitta viloyatda sinov ortidan": "Одна область после пилота",
  "50 000 o'quvchi × 10 000 so'm": "50 000 учеников × 10 000 сумов", "≈ 500 mln so'm / yil": "≈ 500 млн сумов / год",
  "Respublikaning 10 foizi": "10% республики", "687 000 o'quvchi × 8 000 so'm": "687 000 учеников × 8 000 сумов", "≈ 5,5 mlrd so'm / yil": "≈ 5,5 млрд сумов / год",
  "Taqqoslash uchun": "Для сравнения", "eMaktab Web obunasi o'quvchiga yiliga 7 000 so'm turadi (2024), uni oila to'laydi": "Подписка eMaktab Web стоит 7 000 сумов на ученика в год (2024), её оплачивает семья",
  "Narxlar bizning taklifimiz, davlat bilan kelishilmagan. 687 000 = 6,87 mln o'quvchining 10 foizi.": "Цены — наше предложение, с государством не согласованы. 687 000 = 10% от 6,87 млн учеников.",
  "Davlatga beradigan va'dalarimiz": "Наши обязательства перед государством",
  "Oila va o'quvchidan hech qanday majburiy to'lov olinmaydi.": "С семьи и ученика не берётся никаких обязательных платежей.",
  "Davlat bosqichida o'quvchilar ma'lumotlari O'zbekistondagi serverlarda saqlanadi.": "На государственном этапе данные учеников хранятся на серверах в Узбекистане.",
  "Har bir maktab va tuman uchun natija hisoboti; maktablar reytingi tuzilmaydi.": "Отчёт о результатах для каждой школы и района; рейтинг школ не составляется.",
  "Pul faqat o'lchangan natija bo'lsa so'raladi: sinov tugamaguncha shartnoma yo'q.": "Деньги просим только за измеренный результат: до конца пилота договора нет.",
  "dgov.uz: eMaktab DXSh loyihasi sifatida": "dgov.uz: eMaktab как проект ГЧП", "yuz.uz: narxni DXSh agentligi va vazirlik belgilagan": "yuz.uz: цену установили Агентство ГЧП и министерство",
  "spot.uz, 2024: eMaktab obuna narxlari": "spot.uz, 2024: цены подписки eMaktab", "PF-265 farmoni (UzDaily)": "Указ ПФ-265 (UzDaily)", "eMaktab (dgov.uz)": "eMaktab (dgov.uz)",
  "Imtihonlar boshlanguncha tayyor bo'lamiz": "Будем готовы до начала экзаменов", "Hozir": "Сейчас",
  "Demo tayyor: test, ustoz va o'quvchi paneli, xarita": "Демо готово: тест, панели учителя и ученика, карта",
  "Yan–fev 2027": "Янв–фев 2027", "Daftar va elektron vazifani tekshirish, Telegram bot": "Проверка тетрадей и электронных заданий, Telegram-бот",
  "Mar–apr 2027": "Мар–апр 2027", "Gulistondagi 3 maktabda sinov, natijani o'lchaymiz": "Пилот в 3 школах Гулистана, измеряем результат",
  "6 oy": "6 месяцев", "500 o'qituvchi, 3 000 o'quvchi, Sirdaryo": "500 учителей, 3 000 учеников, Сырдарья",
  "1 yil": "1 год", "1 500 o'qituvchi, 10 000+ o'quvchi, 5 viloyat": "1 500 учителей, 10 000+ учеников, 5 областей",
  "1,5–2 yil": "1,5–2 года", "Butun O'zbekiston: 50 000+ o'quvchi": "Весь Узбекистан: 50 000+ учеников",
  "Bizga nima kerak:": "Что нам нужно:",
  "Guliston va Sirdaryoda sinov uchun 3 ta maktab, ta'lim va biznes bo'yicha maslahatchi, server xarajatlari uchun grant, eMaktab jamoasi bilan tanishuv.":
    "3 школы для пилота в Гулистане и Сырдарье, наставник по образованию и бизнесу, грант на серверы, знакомство с командой eMaktab.",

  // ---------- footer ----------
  "Eduzeer": "Eduzeer", "hakaton uchun qilingan demo. O'quvchi, sinf va hudud natijalari o'ylab topilgan, haqiqiy statistika manbalari esa har bir bo'limda yozilgan.":
    "— демо для хакатона. Результаты учеников, классов и регионов придуманы, а источники реальной статистики указаны в каждом разделе.",
  "Kodi GitHub'da": "Код на GitHub",
  "AI xarajati: bir o'quvchiga oyiga ≈ 240 so'm": "Расходы на ИИ: ≈ 240 сумов на ученика в месяц",
  "Bu tarif narxining taxminan 6 foizi. Hisob: oyiga 8 ta daftar tekshiruvi va AI yordamchiga 20 ta savol. Yozilgan javoblarni tekshirish bepul, uni AI'siz tekshiruvimiz qiladi.": "Это около 6% цены тарифа. Расчёт: 8 проверок тетради и 20 вопросов ИИ-помощнику в месяц. Проверка введённых ответов бесплатна — её делает наша проверка без ИИ.",
  "Model": "Модель", "Bir o'quvchiga oyiga": "На ученика в месяц", "Tarif narxidan ulushi": "Доля от цены тарифа", "Bitta daftar tekshiruvi": "Одна проверка тетради",
  "(biz ishlatamiz)": "(используем мы)", "≈ 118% — zarar": "≈ 118% — убыток",
  "Bizning hisob: bitta tekshiruv ≈ 2 700 kirish va 1 200 chiqish tokeni, bitta savol ≈ 3 750 va 500 token; 1 $ = 12 168 so'm (Markaziy bank, 18.12.2026). Narxlar:": "Наш расчёт: одна проверка ≈ 2 700 входных и 1 200 выходных токенов, один вопрос ≈ 3 750 и 500; 1 $ = 12 168 сумов (ЦБ, 18.12.2026). Цены:",
  "(dekabr 2026). Bepul tariflar ishlatilmaydi: bolalarning daftar rasmlari model o'qitishga ketmasligi kerak.": "(декабрь 2026). Бесплатные тарифы не используем: фото детских тетрадей не должны идти на обучение моделей.",
   "Saytning yangi versiyasi chiqdi.": "Вышла новая версия сайта.", "Yangilash": "Обновить", "Server holati": "Состояние сервера",

  // ---------- sign in / password ----------
  "Tizimga kirish": "Вход в систему", "Login": "Логин", "Bekor qilish": "Отмена", "Demo hisoblar (7B sinf):": "Демо-аккаунты (класс 7B):",
  "Ustoz: ustoz / ustoz2027": "Учитель: ustoz / ustoz2027", "O'quvchi: ali / ali2027": "Ученик: ali / ali2027",
  "Parolni o'zgartirish": "Сменить пароль", "Eski parol": "Старый пароль", "Yangi parol (kamida 8 ta belgi)": "Новый пароль (минимум 8 символов)",
  "Yangi parolni takrorlang": "Повторите новый пароль", "Saqlash": "Сохранить",
  "Server javob bermadi": "Сервер не ответил", "Kirish faqat sayt serverda ochilganda ishlaydi (netlify dev yoki onlayn).": "Вход работает, только когда сайт открыт через сервер (netlify dev или онлайн).",

  // ---------- BSB page ----------
  "12 emas, 8 muhim": "Важны не 12, а 8", "Hamma ikki varoqdan olsin, bugun BSB yozamiz": "Возьмите по два листа, сегодня пишем БСБ",
  "Ali 20 savoldan 12 tasini topdi. Odatda baho qo'yamiz-u, shu bilan tugaydi. Eduzeer esa qolgan 8 ta xatoga qaraydi. Xohlasangiz, o'zingiz ham yechib ko'ring.":
    "Али решил 12 из 20 заданий. Обычно ставим оценку, и на этом всё. А Eduzeer смотрит на остальные 8 ошибок. Если хотите, решите сами.",
  "Alining varaqasi": "Лист Али", "O'zim yechaman": "Решу сам", "Javoblar varaqasini yuklash": "Загрузить лист ответов",
  "1-varaq: 20 ta savol, hammasi o'tilgan mavzulardan": "Лист 1: 20 заданий, все по пройденным темам", "BSB, 7-sinf matematika, 2-chorak": "БСБ, математика 7 класс, 2-я четверть",
  "Tekshirish va tahlil": "Проверить и разобрать", "8 ta xatoni tahlil qilish": "Разобрать 8 ошибок", "Xato yo'q!": "Ошибок нет!", "Barcha javoblar to'g'ri.": "Все ответы верны.",
  "Xato qayerdan boshlangan": "Откуда началась ошибка", "Ali yolg'iz emas": "Али не один", "Keyin nima qilamiz": "Что делаем дальше",
  "Bu foizlar demo uchun o'ylab topilgan. Haqiqiy BSB natijalari ochiq e'lon qilinmaydi.": "Эти проценты придуманы для демо. Настоящие результаты БСБ публично не публикуются.",
  "\"Kasrlarni qo'shish\" ko'nikmasi yetishmaydigan 7-sinf o'quvchilari ulushi": "Доля семиклассников, которым не хватает навыка «Сложение дробей»",
  "Guliston shahri": "г. Гулистан", "BSB javoblar varaqasining rasmi": "Фото листа ответов БСБ", "JPG yoki PNG rasm": "Фото JPG или PNG",
  "\"Namuna\" tugmasi Alining varaqasini ko'rsatadi.": "Кнопка «Образец» показывает лист Али.", "Namuna: Alining varaqasi": "Образец: лист Али",
  "Ildizni aniqlashtirish uchun": "Чтобы уточнить корень,", "moslashuvchan diagnostikadan o'ting.": "пройдите адаптивную диагностику.",
  "Ali: 10 daqiqalik kasr mashqi (AI ustoz) · O'qituvchi: shu bo'shliqli": "Али: 10-минутное упражнение на дроби (ИИ-учитель) · Учитель: группа из",
  "Amallar tartibi": "Порядок действий", "Butun sonlar ustida amallar (takror)": "Действия с целыми числами (повторение)", "Kasrlar bilan amallar (takror)": "Действия с дробями (повторение)",
  "Avval bo'lish va ko'paytirish: 8 + 12 = 20. Ali chapdan o'ngga ketma-ket hisoblagan.": "Сначала деление и умножение: 8 + 12 = 20. Али считал слева направо подряд.",
  "Avval bo'lish: −12 : 3 = −4, keyin −4 − 2 = −6. Ali ishorada adashgan.": "Сначала деление: −12 : 3 = −4, затем −4 − 2 = −6. Али ошибся в знаке.",
  "5/6 = 10/12, 1/4 = 3/12, ayirma 7/12. Ali suratlar va maxrajlarni alohida ayirgan.": "5/6 = 10/12, 1/4 = 3/12, разность 7/12. Али вычитал числители и знаменатели по отдельности.",
  "Maxrajlar har xil: 1/4 = 3/12, 2/3 = 8/12, yig'indi 11/12. Ali surat va maxrajlarni alohida qo'shgan (1+2)/(4+3).": "Знаменатели разные: 1/4 = 3/12, 2/3 = 8/12, сумма 11/12. Али сложил числители и знаменатели отдельно (1+2)/(4+3).",
  "Sonlar o'qida −7 dan 4 qadam o'ngga: −3. Ali ishorani tashlab yuborgan.": "На числовой прямой от −7 на 4 шага вправо: −3. Али потерял знак.",
  "x = 3/10 + 2/5 = 3/10 + 4/10 = 7/10. Ali suratlarni ayirgan.": "x = 3/10 + 2/5 = 3/10 + 4/10 = 7/10. Али вычел числители.",
  "x = 8 : (2/3) = 8 · 3/2 = 12. Ali bo'lish o'rniga ko'paytirgan.": "x = 8 : (2/3) = 8 · 3/2 = 12. Али умножил вместо деления.",
  "x/2 = 5/6 − 1/3 = 5/6 − 2/6 = 3/6 = 1/2, demak x = 1. Ali kasrlarni umumiy maxrajga keltirmagan.": "x/2 = 5/6 − 1/3 = 5/6 − 2/6 = 3/6 = 1/2, значит x = 1. Али не привёл дроби к общему знаменателю.",
  "80 ning 25% i = ?": "25% от 80 = ?", "2 : 3 nisbat, jami 25 ta. Bo'laklar?": "Отношение 2 : 3, всего 25. Сколько в каждой части?",
  "a = −2 bo'lsa, 3a + 7 = ?": "Если a = −2, то 3a + 7 = ?", "Tomoni 7 sm kvadrat perimetri": "Периметр квадрата со стороной 7 см",
  "(8 xatoning 5 tasi). Bu 5–6-sinf mavzusi, hozirgi algebrani shu qiyinlashtirmoqda.": "(5 из 8 ошибок). Это тема 5–6 класса, именно она мешает нынешней алгебре.",

  // ---------- practical work ----------
  "Amaliy ish natijalari": "Результаты практической работы", "Ustoz paneli, 7B sinf, Gulistondagi 14-maktab": "Панель учителя, класс 7B, школа №14 Гулистана",
  "Amaliy ishni rasmga oling, qolganini Eduzeer qiladi": "Сфотографируйте практическую работу, остальное сделает Eduzeer",
  "AI har bir misolda xato qaysi qatorda ekanini topadi, sababini tushuntiradi va to'g'ri yechim uchun yo'nalish beradi. Javobni darhol aytmaydi: avval o'zingiz harakat qilasiz.":
    "ИИ находит, в какой строке каждого примера ошибка, объясняет причину и подсказывает путь к решению. Ответ сразу не говорит: сначала попробуете сами.",
  "O'quvchilar yuborgan ishlar, har bir misoldagi xato va sinf bo'yicha umumiy manzara. Tasdiqlang, izoh yozing va to'liq yechimlarni kerak bo'lganda oching.":
    "Работы учеников, ошибка в каждом примере и общая картина по классу. Подтверждайте, пишите комментарии и открывайте полные решения, когда нужно.",
  "O'quvchi ishini rasmga olish": "Сфотографировать работу ученика", "Daftarni rasmga olish": "Сфотографировать тетрадь",
  "Telefonda kamera ochiladi, kompyuterda rasm tanlaysiz": "На телефоне откроется камера, на компьютере выберите фото",
  "Tekshirish": "Проверить", "AI tekshirmoqda…": "ИИ проверяет…", "AI bilan tekshirish": "Проверить с ИИ",
  "Rasmni yuklang. Avtomatik tekshiruv ishlamasa, o'ngda har bir misolni ✓ yoki ✗ qilib belgilang. Izoh va maslahatni Eduzeer o'zi yozadi.":
    "Загрузите фото. Если автопроверка не работает, отметьте каждый пример справа ✓ или ✗. Комментарии и советы Eduzeer напишет сам.",
  "Rasm aniq chiqsin: daftar to'liq ko'rinsin, soya tushmasin. \"Namuna\" tugmasi Alining ishini ko'rsatadi.": "Фото должно быть чётким: тетрадь видна полностью, без тени. Кнопка «Образец» показывает работу Али.",
  "Namuna: Alining ishi": "Образец: работа Али", "Ishimni yuborish": "Отправить работу",
  "Tez belgilash": "Быстрая отметка", "Saqlash va o'quvchiga yuborish": "Сохранить и отправить ученику",
  "Topshiriq:": "Задание:", "7-sinf algebra amaliy ishi (12-hafta)": "Практическая работа по алгебре, 7 класс (12-я неделя)", "7-sinf algebra amaliy ishi": "Практическая работа по алгебре, 7 класс",
  "Rejadagi joriy hafta:": "Текущая неделя по плану:", ". Izohlarda faqat o'tilgan mavzular ishlatiladi.": ". В комментариях используются только пройденные темы.",
  "Yillik rejani o'zgartirish": "Изменить годовой план", "Kelgan ishlar": "Поступившие работы", "eMaktab uchun yuklab olish (Excel)": "Скачать для eMaktab (Excel)",
  "Ota-onalarga hisobot (Telegram)": "Отчёт родителям (Telegram)", "Telegram botni ulash": "Подключить Telegram-бота",
  "Tasdiqlangan": "Подтверждено", "Tasdiqlangan ✓": "Подтверждено ✓", "Kutilmoqda": "Ожидает", "Tasdiqlash": "Подтвердить",
  "Sinf bo'yicha eng ko'p xato": "Самые частые ошибки в классе", "Ertangi razminka:": "Разминка на завтра:",
  "2-misol · Qavsni ochish xatosi": "Пример 2 · Ошибка при раскрытии скобок", "4-misol · Qavs oldidagi minus": "Пример 4 · Минус перед скобкой", "6-misol · Kasrlarni qo'shish xatosi": "Пример 6 · Ошибка при сложении дробей",
  "To'liq yechimni o'quvchiga ochish": "Открыть ученику полное решение", "O'qituvchi izohi (o'quvchi ko'radi)": "Комментарий учителя (ученик увидит)",
  "Masalan: Kasrlarni qo'shishni takrorlang.": "Например: повторите сложение дробей.", "Yaxshi! Darajalarni takrorlang.": "Хорошо! Повторите степени.",
  "Nimani takrorlash kerak:": "Что повторить:", "Xato shu qatorda:": "Ошибка в этой строке:", "Nima uchun xato:": "Почему это ошибка:",
  "To'g'ri yechim uchun yo'nalish:": "Подсказка к решению:", "Ildiz:": "Корень:", "To'liq yechim (faqat o'qituvchiga ko'rinadi):": "Полное решение (видит только учитель):",
  "To'liq yechim:": "Полное решение:", "To'g'ri": "Верно", "Natija": "Результат", "Natija shu yerda chiqadi.": "Результат появится здесь.",
  "Ishingizni yuborganingizdan keyin har bir misol bo'yicha izoh shu yerda chiqadi.": "После отправки работы здесь появятся комментарии по каждому примеру.",
  "O'qituvchi tasdiqladi": "Учитель подтвердил", "O'qituvchi ko'rib chiqmoqda": "Учитель проверяет", "O'qituvchi izohi:": "Комментарий учителя:",
  "To'liq yechimlar ochildi": "Полные решения открыты", "To'liq yechimni ustoz keyinroq ochadi. Avval maslahatga qarab o'zingiz urinib ko'ring.": "Полное решение учитель откроет позже. Сначала попробуйте сами по подсказке.",
  "AI ustoz bilan xatolar ustida ishlash": "Разобрать ошибки с ИИ-учителем", "Yuborilgan ish rasmi": "Фото отправленной работы", "Yoki javoblarni yozing": "Или впишите ответы",
  "Javoblarni tekshirish": "Проверить ответы", "(internet va AI kerak emas)": "(интернет и ИИ не нужны)", "1-misol javobi": "Ответ к примеру 1",
  "Javob": "Ответ", "Tekshirib bo'lmadi": "Не удалось проверить", "Amaliy ish. Ali, 7B": "Практическая работа. Али, 7B",
  // practical work tasks and topics
  "O'xshash hadlarni ixchamlash": "Приведение подобных слагаемых", "Bir noma'lumli chiziqli tenglama": "Линейное уравнение с одной переменной",
  "Birhadlar": "Одночлены", "Ko'phadlarni qo'shish va ayirish": "Сложение и вычитание многочленов", "Ko'phadni birhadga ko'paytirish": "Умножение многочлена на одночлен",
  "Kasrlar bilan amallar": "Действия с дробями", "Natural ko'rsatkichli daraja": "Степень с натуральным показателем", "Daraja ko'rsatkichi xatosi": "Ошибка в показателе степени",
  "Bir xil asosli darajalarni ko'paytirganda ko'rsatkichlar qo'shiladi: a²·a = a³, b·b² = b³.": "При умножении степеней с одинаковым основанием показатели складываются: a²·a = a³, b·b² = b³.",
  "Avval sonlarni ko'paytiring, keyin a larni va b larni alohida: ko'rsatkichlarni qo'shishni unutmang.": "Сначала перемножьте числа, затем отдельно a и b: не забудьте сложить показатели.",
  "Ishora xatosi": "Ошибка в знаке", "−2x ning minus ishorasi tushib qolgan: 5x − 2x = 3x bo'ladi.": "Потерян минус у −2x: 5x − 2x = 3x.",
  "Har bir hadni ishorasi bilan birga ko'chiring, keyin x larni alohida, y larni alohida qo'shing.": "Переписывайте каждое слагаемое вместе со знаком, затем отдельно складывайте x и отдельно y.",
  "Qavs oldida minus bo'lsa, qavs ichidagi har bir hadning ishorasi o'zgaradi: +4x → −4x, −1 → +1.": "Если перед скобкой минус, знак каждого слагаемого в скобке меняется: +4x → −4x, −1 → +1.",
  "Ikkinchi qavsni ochishda har bir hadning ishorasini teskarisiga o'zgartiring, so'ng o'xshash hadlarni ixchamlang.": "Раскрывая вторую скобку, поменяйте знак каждого слагаемого, затем приведите подобные.",
  "(−2x)·(−4) musbat bo'ladi: minusni minusga ko'paytirsak plyus.": "(−2x)·(−4) — положительное: минус на минус даёт плюс.",
  "−2x ni har bir hadga alohida ko'paytiring va ishoralarni tekshiring.": "Умножьте −2x на каждое слагаемое отдельно и проверьте знаки.",
  "Kasrlarni qo'shish xatosi": "Ошибка при сложении дробей",
  "Kasrlarni qo'shganda suratlar va maxrajlar alohida qo'shilmaydi. Avval umumiy maxrajga keltiriladi: x/3 = 2x/6.": "При сложении дробей числители и знаменатели не складываются отдельно. Сначала приводим к общему знаменателю: x/3 = 2x/6.",
  "x/3 ni maxraji 6 bo'lgan kasrga keltiring, keyin suratlarni qo'shing va tenglamani yeching.": "Приведите x/3 к знаменателю 6, затем сложите числители и решите уравнение.",
  "Kasrlarni qo'shish (6-sinf) ← Kasr tushunchasi (5-sinf)": "Сложение дробей (6 класс) ← Понятие дроби (5 класс)",
  "6 misoldan 2 tasi to'g'ri. Eng muhim sabab: kasrlar va qavsni ochishda ishoralar. Kasrlarni qo'shishni takrorlash kerak (6-sinf mavzusi).": "Верно 2 из 6. Главная причина: дроби и знаки при раскрытии скобок. Нужно повторить сложение дробей (тема 6 класса).",
  "Hisoblashda xato": "Ошибка в вычислениях", "Usul to'g'ri tanlangan, lekin hisoblashda xato bor.": "Способ выбран верно, но в вычислениях ошибка.",
  "Yechim oxirigacha yetkazilmagan yoki javob yozilmagan.": "Решение не доведено до конца или ответ не записан.",
  "Javob yozilmagan": "Ответ не записан", "Bu misolga javob yozilmagan.": "К этому примеру не записан ответ.", "Javob noto'g'ri": "Ответ неверный",
  "Javobingiz to'g'ri javobga teng chiqmadi. Yechimni bosqichma-bosqich qayta tekshirib chiqing.": "Ваш ответ не совпал с верным. Проверьте решение шаг за шагом.",
  "O'qib bo'lmadi": "Не удалось прочитать",

  // ---------- homework check ----------
  "Vazifa tekshiruvi": "Проверка задания", "Daftarda yoki telefonda: farqi yo'q": "В тетради или в телефоне — неважно",
  "Daftar rasmini yuklang yoki matnni qo'ying. Eduzeer javoblarni o'qiydi, xatolarni guruhlaydi, sinfdoshlarnikidan ko'chirilmaganini va AI yozmaganini tekshiradi. Oxirgi so'z baribir ustozda.":
    "Загрузите фото тетради или вставьте текст. Eduzeer читает ответы, группирует ошибки, проверяет, не списано ли у одноклассников и не написал ли ИИ. Последнее слово всё равно за учителем.",
  "Rejim": "Режим", "Rasm (qo'lyozma)": "Фото (рукопись)", "Elektron matn": "Электронный текст", "O'quvchi ishi": "Работа ученика",
  "O'quvchi matni": "Текст ученика", "Namuna matn": "Образец текста", "Ona tili · insho: \"Mening sevimli faslim\"": "Родной язык · сочинение: «Моё любимое время года»",
  "Insho matnini shu yerga kiriting…": "Вставьте сюда текст сочинения…",
  "Matn sinfdagi yana 6 ta insho bilan solishtiriladi. \"AI yozganmi\" degan baho taxminiy, shuning uchun qarorni ustoz qiladi.": "Текст сравнивается ещё с 6 сочинениями класса. Оценка «написал ли ИИ» примерная, поэтому решение принимает учитель.",
  "O'qituvchi sifatida tasdiqlash": "Подтвердить как учитель", "Baho saqlandi. Keyinchalik u eMaktab'ga o'zi tushadi.": "Оценка сохранена. Позже она сама попадёт в eMaktab.",
  "Eduzeer taklif qiladi, qarorni ustoz qiladi.": "Eduzeer предлагает, решение принимает учитель.", "Yakuniy qaror o'qituvchida.": "Окончательное решение за учителем.",
  "AI tekshiruvi hozir ishlamadi, lekin o'xshashlik natijasi tayyor.": "Проверка ИИ сейчас не сработала, но результат по сходству готов.",

  // ---------- annual plan ----------
  "Yillik ish reja, 7-sinf algebra": "Годовой план, алгебра 7 класс", "Joriy hafta:": "Текущая неделя:",
  "Qaysi haftada ekaningizni belgilang. Vazifalar faqat o'tilgan mavzulardan tuziladi, hali o'tilmaganlari tegilmaydi.": "Отметьте, на какой вы неделе. Задания составляются только из пройденных тем, непройденные не затрагиваются.",
  "o'tildi": "пройдено", "hali o'tilmagan": "ещё не пройдено", "Shu hafta uchun uy vazifasi": "Домашнее задание на эту неделю",
  "5 ta topshiriq tuzish": "Составить 5 заданий", "AI bilan 5 ta topshiriq tuzish": "Составить 5 заданий с ИИ",
  "Hamma misollar ustozning rejasida o'tilgan mavzulardan.": "Все примеры по темам, пройденным по плану учителя.",
  "Namuna topshiriqlar (AI mavjud emas). Avtomatik rejimda har safar yangi topshiriqlar tuziladi.": "Образцы заданий (ИИ недоступен). В автоматическом режиме каждый раз составляются новые задания.",
  "Javob kelmadi, shuning uchun namuna topshiriqlar ko'rsatildi.": "Ответ не пришёл, поэтому показаны образцы заданий.",
  "1-chorak takrori": "Повторение 1-й четверти", "Ko'phadlar": "Многочлены", "Ko'phadni ko'phadga ko'paytirish": "Умножение многочлена на многочлен",
  "Qisqa ko'paytirish formulalari": "Формулы сокращённого умножения", "Funksiya tushunchasi": "Понятие функции", "Chiziqli funksiya va grafigi": "Линейная функция и её график",
  "Tenglama yordamida masala yechish": "Решение задач с помощью уравнений", "Algebraik ifodalar": "Алгебраические выражения",
  "(3a²b) · (−2ab³) ko'paytmani toping": "Найдите произведение (3a²b) · (−2ab³)", "2x(3x − 4) ni ko'phad shakliga keltiring": "Представьте 2x(3x − 4) в виде многочлена",

  // ---------- class panel ----------
  "Ertangi darsni shundan boshlang": "Начните завтрашний урок с этого", "Kim bilan nima ustida ishlash kerak": "С кем над чем работать",
  "AI bilan mashq tuzish": "Составить упражнения с ИИ", "O'zlashtirish": "Успеваемость", "Asosiy bo'shliq": "Главный пробел", "Yo'q": "Нет",
  "Qaysi mavzu ko'pchilikka qiyin": "Какая тема трудна для большинства", "Past": "Низко", "Yaxshi": "Хорошо",
  "balldan past bo'lsa, bo'shliq deb hisoblanadi": "баллов и ниже считается пробелом",

  // ---------- student ----------
  "Mening xatolarim va o'sishim": "Мои ошибки и рост", "Ali, 7B sinf": "Али, 7B класс", "BSB'dagi xatolarim": "Мои ошибки в БСБ",
  "Kasrlar bo'yicha o'sish": "Рост по дробям", "Har haftalik natija, foizda. Eduzeer 3-haftadan boshlab ishlatilgan (demo ma'lumot).": "Результат по неделям, в процентах. Eduzeer используется с 3-й недели (демо-данные).",
  "Qayerda qolib ketganimni topish": "Найти, где я отстал", "7-sinf tenglamasidan boshlaymiz. Xato bo'lsa, bir qadam orqaga, oldingi mavzuga qaytamiz.": "Начнём с уравнения 7 класса. Если ошибка — шаг назад, к предыдущей теме.",
  "Ko'nikmalar xaritasi": "Карта навыков", "Yordamchi bilan tushunib olish": "Разобраться с помощником", "Asosiy bo'shliq topildi": "Главный пробел найден",
  "Bo'shliq topilmadi!": "Пробелов не найдено!", "O'sish grafigi": "График роста", "Yaxshilanmoqda": "Улучшается",

  // ---------- parent ----------
  "Faqat baho emas: farzandingiz nimada qiynalayotgani va uyda 10 daqiqada qanday yordam bera olishingiz.": "Не только оценка: в чём ребёнку трудно и как помочь дома за 10 минут.",
  "Haftalik Telegram hisobot": "Еженедельный отчёт в Telegram", "Telegram hisobot namunasi": "Образец отчёта в Telegram", "Eduzeer · Ali (7B)": "Eduzeer · Али (7B)",
  "Assalomu alaykum! Alining bu haftalik hisoboti.": "Здравствуйте! Еженедельный отчёт Али.", "Davomat: 5/5 kun.": "Посещаемость: 5/5 дней.", "BSB (matematika): 12/20.": "БСБ (математика): 12/20.",
  "Asosiy sabab:": "Главная причина:", "kasrlar": "дроби", "Yaxshi tomoni: kasrlar bo'yicha natija 3 haftada 40% dan 71% ga o'sdi.": "Хорошая новость: результат по дробям за 3 недели вырос с 40% до 71%.",
  "Uyda 10 daqiqa:": "10 минут дома:",
  "bir dona nonni 4 bo'lakka, ikkinchisini 3 bo'lakka bo'ling. Alidan so'rang: \"1/4 va 2/3 ni qo'shsak, qancha bo'ladi?\" To'g'ri javob: 11/12.": "разрежьте одну лепёшку на 4 части, другую на 3. Спросите Али: «Сколько будет, если сложить 1/4 и 2/3?» Верный ответ: 11/12.",
  "0:42 · ovozli xabar": "0:42 · голосовое сообщение", "Keyinchalik: o'zbekcha ovozli xabar": "Позже: голосовое сообщение на узбекском",
  "Hisobotda nima bor": "Что в отчёте", "Hafta qanday o'tgani: davomat, o'sish, eng qiyin mavzu": "Как прошла неделя: посещаемость, рост, самая трудная тема",
  "Matematikadan uzoq ota-onaga ham tushunarli tushuntirish": "Объяснение, понятное и далёким от математики родителям", "Uyda birga qilsa bo'ladigan 10 daqiqalik bitta mashq": "Одно 10-минутное упражнение, которое можно сделать дома вместе",
  "Ota-onani Telegram'ga ulash": "Подключить родителей к Telegram", "Ulash havolasini olish": "Получить ссылку для подключения", "Telegram'da ochish": "Открыть в Telegram",
  "Ustoz botni bir marta ulashi kerak (Amaliy ish sahifasida \"Telegram botni ulash\").": "Учитель должен один раз подключить бота (на странице «Практическая работа» — «Подключить Telegram-бота»).",
  "Telegram bot hali sozlanmagan. Hozircha chapda namuna ko'rsatilgan.": "Telegram-бот ещё не настроен. Пока слева показан образец.",
  "Hali hech bir ota-ona botga ulanmagan.": "Пока ни один родитель не подключился к боту.",

  // ---------- map ----------
  "Bo'shliqlar xaritasi": "Карта пробелов",
  "Rasmiy statistikadagi maktab, o'quvchi va o'qituvchi soni bilan o'zlashtirish bo'shlig'ini bir joyda ko'ring. Hududni bosing yoki rangni \"Ochiq ma'lumot\" bo'yicha almashtiring.":
    "Смотрите в одном месте число школ, учеников и учителей из официальной статистики и пробелы в успеваемости. Нажмите на регион или переключите цвет на «Открытые данные».",
  "Xarita rangi:": "Цвет карты:", "Barcha ko'nikmalar": "Все навыки", "Ochiq ma'lumot": "Открытые данные", "Ochiq ma'lumot: stat.uz": "Открытые данные: stat.uz",
  "1 o'qituvchiga o'quvchi": "Учеников на 1 учителя", "1 maktabga o'quvchi": "Учеников на 1 школу", "O'quvchilar soni": "Число учеников", "Xususiy maktablar ulushi": "Доля частных школ",
  "Xarita sxematik. Maktab, o'quvchi va o'qituvchi soni haqiqiy ochiq ma'lumot (stat.uz, 2025/2026). Bo'shliq foizlari demo: 60 balldan past olgan o'quvchilar ulushi.":
    "Карта схематичная. Число школ, учеников и учителей — реальные открытые данные (stat.uz, 2025/2026). Проценты пробелов — демо: доля учеников с результатом ниже 60 баллов.",
  "o'quvchi": "учеников", "o'qituvchi": "учителей", "Manba: Milliy statistika qo'mitasi": "Источник: Национальный комитет по статистике",
  "stat.uz, 31.03.2026 (2025/2026 o'quv yili boshiga)": "stat.uz, 31.03.2026 (на начало 2025/2026 учебного года)",
  "Bo'shliq, 2024–2026": "Пробел, 2024–2026", "(demo)": "(демо)", "Ko'nikmalar bo'yicha": "По навыкам", "AI tahlilchidan so'rash": "Спросить ИИ-аналитика",
  "Hududlar": "Регионы",

  // ---------- assistants ----------
  "O'quvchiga, ustozga va vazirlikka bittadan yordamchi": "По помощнику для ученика, учителя и министерства",
  "O'quvchi uchun": "Для ученика", "Ustoz uchun": "Для учителя", "Vazirlik uchun": "Для министерства", "Maktab va vazirlik uchun": "Для школы и министерства", "Ota-ona uchun": "Для родителей",
  "Tushunmagan mavzuni sabr bilan qaytadan tushuntiradi.": "Терпеливо заново объясняет непонятую тему.", "7B sinfi, BSB natijasi va yillik rejani yaxshi biladi.": "Хорошо знает класс 7B, результаты БСБ и годовой план.",
  "Hududlarni solishtiradi va nima qilish kerakligini aytadi.": "Сравнивает регионы и подсказывает, что делать.",
  "Yangi suhbat": "Новый разговор", "Savolingizni yozing": "Напишите вопрос", "Yuborish": "Отправить", "Xabar": "Сообщение",
  "Alining BSB xatolari bo'yicha kasrlarni tushuntiring": "Объясните дроби по ошибкам Али в БСБ",
  "BSB natijasi bo'yicha sinf qaysi mavzuda zaif? Grafik ko'rsating.": "В какой теме класс слаб по результатам БСБ? Покажите график.",
  "Alining ota-onasiga xabar loyihasini yozing": "Напишите черновик сообщения родителям Али", "Yillikk rejaga mos 5 ta uy vazifasi tuzing": "Составьте 5 домашних заданий по годовому плану",
  "Yillik rejaga mos 5 ta uy vazifasi tuzing": "Составьте 5 домашних заданий по годовому плану",
  "Qaysi hududlarda bo'shliq eng katta? Grafikda solishtiring.": "В каких регионах пробел больше всего? Сравните на графике.",
  "Nega Jizzax belgilangan? Nima qilish kerak?": "Почему отмечен Джизак? Что делать?",
  "BSB'da kasrlar bo'yicha 5 ta xato qildim. Kasrlarni qo'shishni bosqichma-bosqich tushuntiring.": "В БСБ я сделал 5 ошибок в дробях. Объясните сложение дробей шаг за шагом.",
  "Loyiha, yuborilmagan. Tekshirib, o'zingiz yuboring.": "Черновик, не отправлен. Проверьте и отправьте сами.",
  "Javob tayyorlab bo'lmadi. Savolni qisqaroq qilib qayta yozing.": "Не удалось подготовить ответ. Напишите вопрос короче.",
  "Yordamchi hozir ishlamayapti. Birozdan keyin qayta urinib ko'ring.": "Помощник сейчас не работает. Попробуйте чуть позже.",
  "Hozir so'rov ko'p. Birozdan keyin yana urinib ko'ring.": "Сейчас много запросов. Попробуйте чуть позже.",
  "Agent javob bera olmadi. Birozdan keyin qayta urinib ko'ring.": "Агент не смог ответить. Попробуйте чуть позже.",

  // ---------- status messages ----------
  "Rasm tayyor. \"AI bilan tekshirish\" tugmasini bosing.": "Фото готово. Нажмите «Проверить с ИИ».",
  "Rasm tayyor. AI bilan tekshiring yoki o'ngda o'zingiz belgilang.": "Фото готово. Проверьте с ИИ или отметьте справа сами.",
  "Rasm tayyor. O'ngda har bir misolni belgilang va saqlang.": "Фото готово. Отметьте справа каждый пример и сохраните.",
  "Rasm o'qilmoqda (10–30 soniya)…": "Читаем фото (10–30 секунд)…", "Rasm o'qilmoqda va har bir misol tekshirilmoqda (10–30 soniya)…": "Читаем фото и проверяем каждый пример (10–30 секунд)…",
  "Hozir so'rov ko'p. Bir daqiqadan keyin yana urinib ko'ring.": "Сейчас много запросов. Попробуйте через минуту.",
  "Rasmni avtomatik tekshirib bo'lmadi. O'ngda har bir misolni o'zingiz belgilang.": "Не удалось проверить фото автоматически. Отметьте каждый пример справа сами.",
  "Tayyor. Natija o'qituvchi paneliga ham yuborildi.": "Готово. Результат отправлен и на панель учителя.",
  "Avtomatik tekshiruv hozir ishlamayapti, shuning uchun Alining namunasi ko'rsatildi.": "Автопроверка сейчас не работает, поэтому показан образец Али.",
  "Avtomatik tekshiruv hozir ishlamayapti. Ustoz ishni o'z panelida qo'lda belgilashi mumkin.": "Автопроверка сейчас не работает. Учитель может отметить работу вручную на своей панели.",
  "Tekshiruv javob bermadi, shuning uchun namuna ko'rsatildi.": "Проверка не ответила, поэтому показан образец.",
  "Rasmni tekshirib bo'lmadi. Yorug' joyda, to'g'ridan aniqroq rasm oling.": "Не удалось проверить фото. Сфотографируйте при хорошем свете, прямо и чётче.",
  "Javoblar tekshirildi. Bu tekshiruv AI'siz, shu sahifaning o'zida ishlaydi.": "Ответы проверены. Эта проверка работает без ИИ, прямо на странице.",
};

const RU_REGION = { "Andijon": "Андижан", "Buxoro": "Бухара", "Farg'ona": "Фергана", "Jizzax": "Джизак", "Namangan": "Наманган", "Navoiy": "Навои", "Qashqadaryo": "Кашкадарья", "Qoraqalpog'iston": "Каракалпакстан", "Samarqand": "Самарканд", "Sirdaryo": "Сырдарья", "Surxondaryo": "Сурхандарья", "Toshkent": "Ташкент", "Xorazm": "Хорезм", "Toshkent shahri": "г. Ташкент", "Toshkent viloyati": "Ташкентская обл." };
Object.assign(RU, RU_REGION, {
  "10 daqiqalik kasr mashqi (AI ustoz) ·": "10-минутное упражнение на дроби (ИИ-учитель) ·", "Ali:": "Али:", "O'qituvchi:": "Учитель:", "Ota-ona:": "Родители:",
  "Telegram hisobot": "Отчёт в Telegram", "O'zlashtirilgan": "Усвоено", "Xato": "Ошибка", "· To'g'ri:": "· Верно:", "Kasrli tenglamalar": "Уравнения с дробями",
  "Sirdaryo viloyati": "Сырдарьинская обл.", "7B sinfi (Ali)": "Класс 7B (Али)", "Eduzeer ustozning rejasiga qarab ishlaydi": "Eduzeer работает по плану учителя",
});
// skill and region names from the data file
(window.EDUZEER_DATA && window.EDUZEER_DATA.skills || []).forEach(s => { if (s.name && s.name.ru) RU[s.name.uz] = s.name.ru; });
(window.EDUZEER_DATA && window.EDUZEER_DATA.regions || []).forEach(r => { if (r.name && r.name.ru) RU[r.name.uz] = r.name.ru; });
const RU_VERB = { "Ixchamlang": "Упростите", "Yeching": "Решите", "Ko'paytiring": "Умножьте", "Soddalashtiring": "Упростите" };

// text with numbers or names inside
const RU_RULES = [
  [/^(\d+)-hafta$/, (m, n) => `${n}-я неделя`],
  [/^(\d+)-hafta \((.+)\)$/, (m, n, x) => `${n}-я неделя (${tr(x)})`],
  [/^(\d+)-hafta: (.+)$/, (m, n, x) => `${n}-я неделя: ${tr(x)}`],
  [/^(.+) · (\d+)-hafta$/, (m, x, n) => `${tr(x)} · ${n}-я неделя`],
  [/^(.+) \((\d+)-hafta\)(\.?)$/, (m, x, n, d) => `${tr(x)} (${n}-я неделя)${d}`],
  [/^(\d+)-misol (javobi|to'g'ri|xato|xato turi)$/, (m, n, k) => `Пример ${n}: ` + ({ "javobi": "ответ", "to'g'ri": "верно", "xato": "ошибка", "xato turi": "тип ошибки" })[k]],
  [/^(\d+)-misol · (.+)$/, (m, n, x) => `Пример ${n} · ${tr(x)}`],
  [/^(\d+)-savol · Tekshirilmoqda:$/, (m, n) => `Вопрос ${n} · Проверяем:`],
  [/^(\d\d?:\d\d), namuna$/, (m, t) => `${t}, образец`],
  [/^((?:\d+\. )?)(Ixchamlang|Yeching|Ko'paytiring|Soddalashtiring): (.+)$/, (m, p, v, x) => `${p}${RU_VERB[v]}: ${x}`],
  [/^Javob: (.+)$/, (m, x) => `Ответ: ${x}`],
  [/^≈ ([\d\s]+) so'm$/, (m, n) => `≈ ${n} сумов`],
  [/^([\d\s]+) so'm$/, (m, n) => `${n} сум`],
  [/^(\d+)-sinf$/, (m, n) => `${n} класс`],
  [/^(\d+)-savol$/, (m, n) => `Вопрос ${n}`],
  [/^([\d, ]+)-savollar$/, (m, n) => `Вопросы ${n}`],
  [/^([A-D]\)) (.+) va (.+)$/, (m, l, a, b) => `${l} ${a} и ${b}`],
  [/^shu bo'shliqli (\d+) o'quvchidan guruh ·$/, (m, n) => `группа из ${n} учеников с этим пробелом ·`],
  [/^(.+) (\d+(?:[.,]\d+)?%)$/, (m, x, p) => tr(x) !== x ? `${tr(x)} ${p}` : undefined],
  [/^(.+): (\d+)$/, (m, x, n) => tr(x) !== x ? `${tr(x)}: ${n}` : undefined],
  [/^(\d+) ta xatoni tahlil qilish$/, (m, n) => `Разобрать ошибки: ${n}`],
  [/^(\d+) ta xatodan (\d+) tasining sababi bitta: (.+)\.$/, (m, a, b, x) => `У ${b} из ${a} ошибок одна причина: ${tr(x)}.`],
  [/^Barakalla! (\d+) ta misolning hammasi to'g'ri\.$/, (m, n) => `Молодец! Все примеры (${n}) решены верно.`],
  [/^(\d+) (?:ta )?misoldan (\d+) tasi to'g'ri\.(?: (?:Takrorlash kerak|Takrorlab oling|Eng muhim sabab): (.+?)\.)?( \(O'qituvchi belgiladi\))?$/,
    (m, a, b, x, t) => `Верно ${b} из ${a}.` + (x ? ` Нужно повторить: ${x.split("; ").map(tr).join("; ")}.` : "") + (t ? " (отметил учитель)" : "")],
  [/^7B sinfida (\d+) nafar o'quvchining asosiy bo'shlig'i bitta: (.+)$/, (m, n, x) => `В 7B у ${n} учеников один главный пробел: ${tr(x)}`],
  [/^Kechagi BSB tahlili: sinfning (\d+)% kasrlarni qo'shishda xato qildi\. (.+)$/, (m, n) => `Вчерашний разбор БСБ: ${n}% класса ошиблись в сложении дробей. Начните урок с 5-минутного упражнения: 1/4 + 2/3, 5/6 − 1/4, 2/5 + 3/10 (приведение к общему знаменателю).`],
  [/^"(.+)" guruhi uchun osondan qiyinga 6 ta topshiriq tuzing, javoblari bilan\.$/, (m, x) => `Составьте для группы «${tr(x)}» 6 заданий от простого к сложному, с ответами.`],
  [/^AI faqat o'tilgan (\d+) ta mavzudan foydalanadi\. Qolgan (\d+) ta mavzu ishlatilmaydi\.$/, (m, a, b) => `ИИ использует только пройденные темы (${a}). Остальные темы (${b}) не используются.`],
  [/^Hisobot (\d+) ta ota-onaga yuborildi\.$/, (m, n) => `Отчёт отправлен родителям: ${n}.`],
  [/^Telegram bot ulandi: @(.+)\.$/, (m, b) => `Telegram-бот подключён: @${b}.`],
  [/^Havolani ota-onangizga yuboring\. U @(\S+) botida Start'ni bossa, hisobotlar unga keladi\. Havola 24 soat va bir marta ishlaydi\.$/, (m, b) => `Отправьте ссылку родителям. Когда они нажмут Start в боте @${b}, отчёты начнут приходить им. Ссылка действует 24 часа и один раз.`],
  [/^Bot: @(\S+)\. Havolani olish uchun o'quvchi sifatida tizimga kiring\.$/, (m, b) => `Бот: @${b}. Чтобы получить ссылку, войдите как ученик.`],
  [/^(.+): natija bazaga saqlandi\. O'quvchi o'z hisobiga kirsa, uni ko'radi\.$/, (m, x) => `${x}: результат сохранён в базе. Ученик увидит его, когда войдёт в свой аккаунт.`],
  [/^(.+): natija saqlandi( va O'quvchi panelida ko'rinadi)?\. Pastda tekshiring, tasdiqlang yoki izoh yozing\.$/, (m, x, p) => `${x}: результат сохранён${p ? " и виден на панели ученика" : ""}. Ниже проверьте, подтвердите или напишите комментарий.`],
  [/^(\d+) ta o'quvchi natijasi yuklab olindi( \(hozircha namuna ishlar\))?\. Faylni Excel'da ochib, baholarni eMaktab jurnaliga ko'chiring\.$/, (m, n, s) => `Скачаны результаты учеников: ${n}${s ? " (пока образцы работ)" : ""}. Откройте файл в Excel и перенесите оценки в журнал eMaktab.`],
  [/^Avval barcha misollarni belgilang: (.+)-misol\.$/, (m, x) => `Сначала отметьте все примеры: ${x}.`],
  [/^Serverga saqlanmadi \((.+)\)\. Natija shu brauzerda (saqlandi|ko'rsatildi)\.$/, (m, e, k) => `Не сохранено на сервере (${e}). Результат ${k === "saqlandi" ? "сохранён" : "показан"} в этом браузере.`],
  [/^O'zgarish saqlanmadi: (.+)$/, (m, e) => `Изменение не сохранено: ${e}`],
  [/^Nimani takrorlash kerak: (.+)\.$/, (m, x) => `Что повторить: ${tr(x)}.`],
  [/^O'qituvchi izohi: (.+)$/, (m, x) => `Комментарий учителя: ${tr(x)}`],
  [/^(.+): tekshiruv$/, (m, x) => `${x}: проверка`],
  [/^(.+) — 5 daqiqalik takrorlash\.$/, (m, x) => `${tr(x)} — 5-минутное повторение.`],
  [/^AI yozgan bo'lishi ehtimoli \(taxminiy\): (\d+)%(.*)$/, (m, n, r) => `Вероятность, что написал ИИ (примерно): ${n}%${r}`],
  [/^O'quvchiga fikr-mulohaza(.*)$/, (m, r) => `Отзыв ученику${r}`],
  [/^Amaliy ishda xato qildim: (.+)\. Javobni aytmasdan, bosqichma-bosqich yo'nalish bering\.$/, (m, x) => `Я ошибся в практической работе: ${x}. Не говорите ответ, подскажите шаг за шагом.`],
  [/^(.+) hududini tahlil qiling: eng katta bo'shliqlar, dinamika va vazirlik nima qilishi kerak\.$/, (m, x) => `Проанализируйте регион ${tr(x)}: самые большие пробелы, динамика и что делать министерству.`],
  [/^maktab \((\d+) ta xususiy\)$/, (m, n) => `школ (${n} частных)`],
  [/^o'quvchi 1 o'qituvchiga \(respublikada (.+)\)$/, (m, x) => `учеников на 1 учителя (по республике ${x})`],
  [/^Har bir qadamni qayta tekshiring: ishoralar va arifmetik amallarga e'tibor bering \((.+)\)\.$/, (m, x) => `Проверьте каждый шаг заново: обратите внимание на знаки и арифметику (${tr(x)}).`],
  [/^Qaysi qadamda to'xtaganingizni toping va "(.+)" mavzusi qoidasini eslang\.$/, (m, x) => `Найдите, на каком шаге вы остановились, и вспомните правило темы «${tr(x)}».`],
  // a list of topics separated by "; "
  [/^(.+; .+?)(\.?)$/, (m, x, d) => { const parts = x.split("; "), out = parts.map(p => tr(p)); return out.some((v, i) => v !== parts[i]) ? out.join("; ") + d : undefined; }],
  [/^Xato shu qatorda: (.+)$/, (m, x) => `Ошибка в этой строке: ${x}`],
  [/^Nima uchun xato: (.+)$/, (m, x) => `Почему это ошибка: ${tr(x)}`],
  [/^To'g'ri yechim uchun yo'nalish: (.+)$/, (m, x) => `Подсказка к решению: ${tr(x)}`],
];

function tr(s) {
  if (LANG !== "ru" || typeof s !== "string") return s;
  const k = s.replace(/\s+/g, " ").trim();
  if (!k) return s;
  let v = RU[k];
  if (v === undefined) for (const [re, f] of RU_RULES) { const m = k.match(re); if (m) { v = f(...m); if (v !== undefined) break; } }
  if (v === undefined) return s;
  return s.match(/^\s*/)[0] + v + s.match(/\s*$/)[0];
}

/* ---------- swap the text on the page ---------- */
const I18N_ATTRS = ["placeholder", "aria-label", "title", "alt", "label"];
const I18N_DONE = new WeakMap();
function i18nText(n) {
  const p = n.parentNode;
  if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName) || (p.closest && p.closest("[data-noi18n]"))) return;
  const cur = n.nodeValue;
  if (I18N_DONE.get(n) === cur) return;
  const t = tr(cur);
  if (t !== cur) { I18N_DONE.set(n, t); n.nodeValue = t; }
}
function i18nAttrs(el) {
  for (const a of I18N_ATTRS) {
    const v = el.getAttribute && el.getAttribute(a);
    if (!v || el.getAttribute("data-ru-" + a) === v) continue;
    const t = tr(v);
    if (t !== v) { el.setAttribute("data-ru-" + a, t); el.setAttribute(a, t); }
  }
}
function i18nTree(root) {
  if (LANG !== "ru" || !root) return;
  if (root.nodeType === 3) return i18nText(root);
  if (root.nodeType !== 1) return;
  i18nAttrs(root);
  root.querySelectorAll("*").forEach(i18nAttrs);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) i18nText(n);
}
function setLang(l) {
  try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
  location.reload(); // simplest way to rebuild every screen in the new language
}
(function startI18n() {
  // language menu: the button shows the current language, the menu offers both
  const btn = document.getElementById("langBtn"), menu = document.getElementById("langMenu"), cur = document.getElementById("langCur");
  if (btn && menu) {
    if (cur) cur.textContent = LANG === "ru" ? "Русский" : "O'zbekcha";
    const short = document.getElementById("langShort"); if (short) short.textContent = LANG.toUpperCase();
    btn.setAttribute("aria-label", LANG === "ru" ? "Язык" : "Til");
    const items = [...menu.querySelectorAll("[data-lang]")];
    items.forEach(b => { b.setAttribute("aria-checked", b.dataset.lang === LANG); b.onclick = () => { if (b.dataset.lang === LANG) close(); else setLang(b.dataset.lang); }; });
    const open = () => { menu.hidden = false; btn.setAttribute("aria-expanded", "true"); (items.find(b => b.dataset.lang === LANG) || items[0]).focus(); };
    function close(focusBtn) { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); if (focusBtn) btn.focus(); }
    btn.onclick = () => menu.hidden ? open() : close();
    document.addEventListener("click", e => { if (!menu.hidden && !e.target.closest(".langsw")) close(); });
    menu.addEventListener("keydown", e => {
      const i = items.indexOf(document.activeElement);
      if (e.key === "Escape") close(true);
      else if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); items[(i + (e.key === "ArrowDown" ? 1 : items.length - 1)) % items.length].focus(); }
    });
  }
  document.documentElement.lang = LANG;
  if (LANG === "ru") {
    i18nTree(document.body);
    if (window.MutationObserver) new MutationObserver(ms => {
      for (const m of ms) {
        if (m.type === "childList") m.addedNodes.forEach(i18nTree);
        else if (m.type === "characterData") i18nText(m.target);
        else if (m.type === "attributes") i18nAttrs(m.target);
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: I18N_ATTRS });
  }
  document.documentElement.classList.remove("ru-wait");
})();
