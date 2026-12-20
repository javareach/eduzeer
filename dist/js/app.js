"use strict";
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __objRest = (source, exclude) => {
  var target = {};
  for (var prop in source)
    if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
      target[prop] = source[prop];
  if (source != null && __getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(source)) {
      if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
        target[prop] = source[prop];
    }
  return target;
};
var _a, _b, _c, _d, _e;
const LANG_KEY = "eduzeer.lang";
let LANG = (() => {
  try {
    return localStorage.getItem(LANG_KEY) === "ru" ? "ru" : "uz";
  } catch (e) {
    return "uz";
  }
})();
const loc = (o) => o && typeof o === "object" ? o[LANG] || o.uz : o;
const RU = {
  // ---------- header and navigation ----------
  "Demo versiya": "Демо-версия",
  "Kirish": "Войти",
  "Parol": "Пароль",
  "Tizimdan chiqish": "Выйти",
  "Panel": "Панель",
  "Ustoz": "Учитель",
  "O'quvchi": "Ученик",
  "Bo'limlar": "Разделы",
  "Asosiy qismga o'tish": "Перейти к содержанию",
  "Bosh sahifa": "Главная",
  "Amaliy ish": "Практическая работа",
  "Yillik reja": "Годовой план",
  "Sinf paneli": "Панель класса",
  "Mening natijalarim": "Мои результаты",
  "Alining BSB'si": "БСБ Али",
  "Uy vazifasi": "Домашнее задание",
  "Ota-onamga hisobot": "Отчёт родителям",
  "Ota-onaga hisobot": "Отчёт родителям",
  "Xarita": "Карта",
  "Yordamchi": "Помощник",
  // ---------- home: hero ----------
  "Ali 12 ta savolni topdi. Bizni qolgan 8 tasi qiziqtiradi": "Али решил 12 заданий. Нас интересуют остальные 8",
  "O'quvchi daftarda yoki telefonda ishlaydi. Eduzeer ishni tekshiradi, xato qayerdan boshlanganini topadi va buni o'quvchiga, ustozga va ota-onaga tushunarli qilib ko'rsatadi. Hammasi ustozning o'z yillik rejasi asosida.": "Ученик работает в тетради или в телефоне. Eduzeer проверяет работу, находит, где началась ошибка, и понятно показывает это ученику, учителю и родителям. Всё по годовому плану самого учителя.",
  "Alining BSB'sini ko'rish": "Посмотреть БСБ Али",
  "Daftarni tekshirib ko'rish": "Проверить тетрадь",
  "1-varaq: BSB, 7-sinf matematika": "Лист 1: БСБ, математика 7 класс",
  "2-varaq: Alining javoblari, 7B": "Лист 2: ответы Али, 7B",
  "8 ta xato,": "8 ошибок,",
  "bitta sabab: kasrlar": "одна причина: дроби",
  // ---------- home: problem ----------
  "Bo'shliqlar odatda juda kech bilinadi": "Пробелы обычно замечают слишком поздно",
  "o'quvchigacha bitta sinfda (qonuniy chegara), maktablarning 73,1 foizi bir smenadan ko'p ishlaydi (2023/24). Ustoz har bir daftardagi xatoning sababini qidirishga ulgurmaydi.": "учеников в одном классе (законный предел), 73,1% школ работают больше чем в одну смену (2023/24). Учитель не успевает искать причину ошибки в каждой тетради.",
  "PISA 2025 da O'zbekiston tabiiy fanlar bo'yicha 48-o'rinda (438 ball, OECD o'rtachasi 482). O'sish katta, lekin hali o'rtachadan pastmiz.": "В PISA 2025 Узбекистан на 48-м месте по естественным наукам (438 баллов, среднее по ОЭСР 482). Рост большой, но мы пока ниже среднего.",
  "~20 ball": "~20 баллов",
  "PISA 2025: matn yozish yoki xulosa kabi uy vazifalarini AI bilan bajaradigan o'quvchilar tabiiy fanlarda o'rtacha shuncha past natija ko'rsatadi (taxminan bir o'quv yili). Ustozga buni ko'ra oladigan vosita kerak.": "PISA 2025: ученики, которые делают домашние задания вроде сочинений или конспектов с помощью ИИ, в среднем на столько ниже по естественным наукам (примерно один учебный год). Учителю нужен инструмент, который это видит.",
  "Manbalar:": "Источники:",
  "Manba:": "Источник:",
  "The Diplomat, 2024": "The Diplomat, 2024",
  "(sinf hajmi, smenalar);": "(размер классов, смены);",
  "Maktabgacha va maktab ta'limi vazirligi, 08.09.2026": "Министерство дошкольного и школьного образования, 08.09.2026",
  "va": "и",
  "(PISA 2025 natijasi);": "(результат PISA 2025);",
  "(AI va natija). OECD eslatmasi: O'zbekistonda PISA namuna standartlari to'liq bajarilmagan,": "(ИИ и результаты). Примечание ОЭСР: стандарты выборки PISA в Узбекистане выполнены не полностью,",
  "mamlakat bo'yicha izoh": "примечание по стране",
  // ---------- home: how it works ----------
  "Qanday ishlaydi": "Как это работает",
  "Ustoz yillik ish rejasini bir marta kiritadi. Shundan keyin Eduzeer faqat o'tilgan mavzular bilan ishlaydi. 7-sinf o'quvchisidan 8-sinf mavzusini hech kim so'ramaydi.": "Учитель один раз вводит годовой план. После этого Eduzeer работает только с пройденными темами. Никто не спросит с семиклассника тему 8 класса.",
  "O'qituvchi": "Учитель",
  "Yillik ish rejasini kiritadi": "Вводит годовой план",
  "Vazifani qo'lda (rasm) yoki elektron yuboradi": "Отправляет задание от руки (фото) или в электронном виде",
  "Natijani ko'rib chiqadi va tasdiqlaydi": "Проверяет и подтверждает результат",
  "O'quvchi va ota-ona": "Ученик и родители",
  "Xatosini, izohni va o'sishini ko'radi": "Видят ошибки, комментарии и рост",
  "Maktab va vazirlik": "Школа и министерство",
  "Qaysi hududda qaysi mavzu og'irligini ko'radi": "Видят, какая тема трудна в каком регионе",
  "ustozning rejasi bo'yicha": "по плану учителя",
  "Xatolarni tekshirish": "Проверка ошибок",
  "Plagiat va o'xshashlik": "Плагиат и сходство",
  "AI yozganmi?": "Написал ИИ?",
  "Xato ildizi": "Корень ошибки",
  "O'sish tarixi": "История роста",
  "Yordamchi ustoz": "Учитель-помощник",
  // ---------- home: try it ----------
  "O'zingiz sinab ko'ring": "Попробуйте сами",
  "Daftarni rasmga oling va qaysi qatorda adashganini ko'ring": "Сфотографируйте тетрадь и посмотрите, в какой строке ошибка",
  "12 ta to'g'ri javobdan ko'ra 8 ta xato ko'proq gapiradi": "8 ошибок говорят больше, чем 12 верных ответов",
  "Ko'chirilganmi, AI yozganmi, shuni tekshiradi": "Проверяет, списано ли и не написал ли ИИ",
  "Vazifalar faqat o'tilgan mavzulardan": "Задания только по пройденным темам",
  "Ustoz paneli": "Панель учителя",
  "Sinfda kim nimada qiynalayotgani": "Кому в классе что даётся трудно",
  "O'z xatolari va o'sishi": "Свои ошибки и рост",
  "Ota-ona": "Родители",
  "Har hafta Telegram'da qisqa xabar": "Каждую неделю короткое сообщение в Telegram",
  "Sinfdan butun respublikagacha": "От класса до всей республики",
  "O'quvchiga, ustozga va vazirlikka": "Ученику, учителю и министерству",
  // ---------- home: why it matters ----------
  "Bu nega muhim": "Почему это важно",
  "ustozlar qishloq maktablarida ishlaydi (2025), tajribali va sertifikatli ustozlar esa ko'proq Toshkent va viloyat markazlarida. Qishloqdagi ustoz ham xuddi shunday tahlilni oladi.": "учителей работают в сельских школах (2025), а опытные и сертифицированные учителя чаще в Ташкенте и областных центрах. Сельский учитель получает такой же анализ.",
  "daromadini xususiy maktabdagi oilalar ta'limga sarflaydi (davlat maktabidagi oilalar 13,2%). Davlat maktabida ustoz va oila hech narsa to'lamaydi: xarajat davlat bilan kelishuv asosida qoplanadi.": "дохода семьи частных школ тратят на образование (семьи государственных школ 13,2%). В государственной школе учитель и семья ничего не платят: расходы покрываются по договорённости с государством.",
  "4 va 7-sinfda diagnostika, 9-sinfda asosiy davlat imtihoni, 11-sinfda yagona davlat imtihoni: o'quv yili oxirida Navoiy va Toshkent viloyatlarida sinov. Bo'shliqni imtihongacha, iloji boricha 5-sinfdayoq topish kerak.": "Диагностика в 4 и 7 классах, основной госэкзамен в 9 классе, единый госэкзамен в 11 классе: пилот в конце учебного года в Навоийской и Ташкентской областях. Пробел нужно найти до экзамена, лучше уже в 5 классе.",
  "6,87 mln": "6,87 млн",
  "o'quvchi, 577,7 ming ustoz, 11 118 maktab (2025/26). Bitta mavzudagi bo'shliq minglab sinfda takrorlanadi.": "учеников, 577,7 тыс. учителей, 11 118 школ (2025/26). Пробел в одной теме повторяется в тысячах классов.",
  "stat.uz (SIAT), qishloqdagi ustozlar ulushi": "stat.uz (SIAT), доля сельских учителей",
  "Research Square, 2026": "Research Square, 2026",
  "(tajribali ustozlar qayerda);": "(где работают опытные учителя);",
  "Khayitova va boshq., Ekonomichnyi chasopys-XXI, 2025": "Хайитова и др., Ekonomichnyi chasopys-XXI, 2025",
  "(oila xarajatlari);": "(расходы семей);",
  "Prezident farmoni PF-265, 10.12.2026 (UzDaily)": "Указ Президента ПФ-265, 10.12.2026 (UzDaily)",
  "(imtihonlar);": "(экзамены);",
  "Milliy statistika qo'mitasi, press-reliz 31.03.2026": "Национальный комитет по статистике, пресс-релиз 31.03.2026",
  "(maktab, o'quvchi, ustoz soni).": "(число школ, учеников, учителей).",
  // ---------- business ----------
  "Biznes tomoni": "Бизнес-модель",
  "Raqobatchilar, narxlar va keyingi qadamlarimiz": "Конкуренты, цены и наши следующие шаги",
  "Daftarni hali hech kim tekshirmayapti": "Тетради пока никто не проверяет",
  "Raqobatchi": "Конкурент",
  "Nima qiladi": "Что делает",
  "Eduzeer farqi": "Отличие Eduzeer",
  "Universal AI yordamchi; O'zbekiston bilan hamkorlik": "Универсальный ИИ-помощник; сотрудничество с Узбекистаном",
  "Umumiy chatbot: milliy dastur, daftar va sinf ma'lumotlari bilan ishlamaydi": "Общий чат-бот: не работает с национальной программой, тетрадями и данными класса",
  "AI orqali ingliz tili; Oliy ta'lim vazirligi bilan memorandum (2026)": "Английский язык с ИИ; меморандум с Минвузом (2026)",
  "Asosan ingliz tili; biz maktab fanlari, o'zbek tilida": "В основном английский; мы — школьные предметы на узбекском",
  "AI matematika; UNICEF bilan pilot": "Математика с ИИ; пилот с UNICEF",
  "Raqamli mashqlar; biz qo'lyozma va sinflararo bo'shliq": "Цифровые упражнения; мы — рукописные работы и пробелы между классами",
  "SAT/ACT imtihoniga AI bilan tayyorlov, shaxsiy reja": "Подготовка к SAT/ACT с ИИ, личный план",
  "O'quvchiga yo'naltirilgan; biz o'qituvchi, ota-ona va maktab ham": "Ориентирован на ученика; мы — ещё и учитель, родители и школа",
  "Elektron jurnal va kundalik; davlat-xususiy sheriklik loyihasi, ilovalari Kundalik MChJ nomida": "Электронный журнал и дневник; проект ГЧП, приложения от ООО Kundalik",
  "Raqib emas, integratsiya hamkori. Davlat bilan ishlash yo'lini ham ko'rsatib bergan": "Не конкурент, а партнёр по интеграции. Он же показал, как работать с государством",
  "ChatGPT Edu (UzDaily, 26.10.2025)": "ChatGPT Edu (UzDaily, 26.10.2025)",
  "Efekta (daryo.uz, 28.06.2026)": "Efekta (daryo.uz, 28.06.2026)",
  "Makon AI (Digital Business, 12.10.2026)": "Makon AI (Digital Business, 12.10.2026)",
  "Bir o'quvchi uchun darslikdan arzon": "На одного ученика дешевле учебника",
  "Boshlang'ich": "Базовый",
  "Standart": "Стандарт",
  "Professional": "Профессиональный",
  "Davlat maktabi": "Государственная школа",
  "oyiga · 30 o'quvchigacha": "в месяц · до 30 учеников",
  "oyiga · 40 o'quvchigacha": "в месяц · до 40 учеников",
  "oyiga · 60 o'quvchigacha": "в месяц · до 60 учеников",
  "so'm / o'quvchi / oy": "сум / ученик / месяц",
  "Kelishuv asosida": "По договорённости",
  "vazirlik yoki hokimlik bilan shartnoma": "договор с министерством или хокимиятом",
  "Bozor:": "Рынок:",
  "Start:": "Старт:",
  "551 xususiy maktab, 157 471 o'quvchi (bir yilda +40%). Hammasi Eduzeer'dan foydalansa, yiliga taxminan 6 mlrd so'm.": "551 частная школа, 157 471 ученик (+40% за год). Если все будут пользоваться Eduzeer — около 6 млрд сумов в год.",
  "Sirdaryo, 17 xususiy maktab, 4 249 o'quvchi.": "Сырдарья, 17 частных школ, 4 249 учеников.",
  "Milliy statistika qo'mitasi, 31.03.2026": "Национальный комитет по статистике, 31.03.2026",
  "(xususiy maktablar soni);": "(число частных школ);",
  "stat.uz (SIAT), nodavlat maktab o'quvchilari": "stat.uz (SIAT), ученики негосударственных школ",
  "(157 471 va Sirdaryo 4 249; 2024/25 da 112 093). Bizning hisob: 157 471 o'quvchi × ~4 300 so'm × 9 oy ≈ 6 mlrd so'm; dollarda taxminan $3–4 / o'quvchi / yil.": "(157 471 и Сырдарья 4 249; в 2024/25 — 112 093). Наш расчёт: 157 471 ученик × ~4 300 сумов × 9 месяцев ≈ 6 млрд сумов; в долларах примерно $3–4 на ученика в год.",
  "Davlat maktablari bilan qanday ishlaymiz": "Как мы работаем с государственными школами",
  "Davlat maktabida xarajatni ustoz yoki ota-ona emas, davlat bilan tuzilgan shartnoma qoplaydi. Bu yo'lni eMaktab allaqachon bosib o'tgan: u davlat-xususiy sheriklik loyihasi, narxini esa DXSh agentligi va vazirlik birga belgilagan. Biz ham shu tartibda, lekin oilalardan obuna olmasdan ishlaymiz.": "В государственной школе расходы покрывает не учитель и не родители, а договор с государством. eMaktab уже прошёл этот путь: это проект государственно-частного партнёрства, а цену вместе установили Агентство по ГЧП и министерство. Мы работаем так же, но без подписки для семей.",
  "Bepul sinov": "Бесплатный пилот",
  "Gulistondagi 3 ta maktab, bir chorak. Boshida va oxirida BSB o'tkazib, bo'shliqlar qanchaga kamayganini o'lchaymiz. Bu bosqich davlatga hech narsa turmaydi.": "3 школы в Гулистане, одна четверть. Проводим БСБ в начале и в конце и измеряем, насколько уменьшились пробелы. Государству этот этап ничего не стоит.",
  "Viloyat bilan memorandum": "Меморандум с областью",
  "Natija bo'lsa, viloyat maktabgacha va maktab ta'limi boshqarmasi yoki hokimlik bilan kelishamiz. To'lov o'quvchi boshiga yillik litsenziya sifatida, mahalliy byudjet yoki grant hisobidan.": "Если есть результат, договариваемся с областным управлением образования или хокимиятом. Оплата — годовая лицензия на ученика, из местного бюджета или гранта.",
  "DXSh shartnomasi": "Договор ГЧП",
  "Respublika miqyosida vazirlik va Davlat-xususiy sheriklikni rivojlantirish agentligi bilan, eMaktab kabi. Narx davlat bilan kelishiladi, eMaktab bilan integratsiya shartnomaga kiradi.": "На уровне республики — с министерством и Агентством по развитию ГЧП, как eMaktab. Цена согласуется с государством, интеграция с eMaktab входит в договор.",
  "Yangi imtihonlar bilan ulanish": "Связь с новыми экзаменами",
  "2027/28 dan 4 va 7-sinf diagnostikasi boshlanadi. Natijalarini maktab, tuman va viloyat kesimida tahlil qilib berish alohida xizmat bo'ladi.": "С 2027/28 начинается диагностика в 4 и 7 классах. Анализ её результатов по школам, районам и областям станет отдельной услугой.",
  "Hisob-kitob (taxminiy)": "Расчёт (примерный)",
  "Bitta viloyatda sinov ortidan": "Одна область после пилота",
  "50 000 o'quvchi × 10 000 so'm": "50 000 учеников × 10 000 сумов",
  "≈ 500 mln so'm / yil": "≈ 500 млн сумов / год",
  "Respublikaning 10 foizi": "10% республики",
  "687 000 o'quvchi × 8 000 so'm": "687 000 учеников × 8 000 сумов",
  "≈ 5,5 mlrd so'm / yil": "≈ 5,5 млрд сумов / год",
  "Taqqoslash uchun": "Для сравнения",
  "eMaktab Web obunasi o'quvchiga yiliga 7 000 so'm turadi (2024), uni oila to'laydi": "Подписка eMaktab Web стоит 7 000 сумов на ученика в год (2024), её оплачивает семья",
  "Narxlar bizning taklifimiz, davlat bilan kelishilmagan. 687 000 = 6,87 mln o'quvchining 10 foizi.": "Цены — наше предложение, с государством не согласованы. 687 000 = 10% от 6,87 млн учеников.",
  "Davlatga beradigan va'dalarimiz": "Наши обязательства перед государством",
  "Oila va o'quvchidan hech qanday majburiy to'lov olinmaydi.": "С семьи и ученика не берётся никаких обязательных платежей.",
  "Davlat bosqichida o'quvchilar ma'lumotlari O'zbekistondagi serverlarda saqlanadi.": "На государственном этапе данные учеников хранятся на серверах в Узбекистане.",
  "Har bir maktab va tuman uchun natija hisoboti; maktablar reytingi tuzilmaydi.": "Отчёт о результатах для каждой школы и района; рейтинг школ не составляется.",
  "Pul faqat o'lchangan natija bo'lsa so'raladi: sinov tugamaguncha shartnoma yo'q.": "Деньги просим только за измеренный результат: до конца пилота договора нет.",
  "dgov.uz: eMaktab DXSh loyihasi sifatida": "dgov.uz: eMaktab как проект ГЧП",
  "yuz.uz: narxni DXSh agentligi va vazirlik belgilagan": "yuz.uz: цену установили Агентство ГЧП и министерство",
  "spot.uz, 2024: eMaktab obuna narxlari": "spot.uz, 2024: цены подписки eMaktab",
  "PF-265 farmoni (UzDaily)": "Указ ПФ-265 (UzDaily)",
  "eMaktab (dgov.uz)": "eMaktab (dgov.uz)",
  "Imtihonlar boshlanguncha tayyor bo'lamiz": "Будем готовы до начала экзаменов",
  "Hozir": "Сейчас",
  "Demo tayyor: test, ustoz va o'quvchi paneli, xarita": "Демо готово: тест, панели учителя и ученика, карта",
  "Yan–fev 2027": "Янв–фев 2027",
  "Daftar va elektron vazifani tekshirish, Telegram bot": "Проверка тетрадей и электронных заданий, Telegram-бот",
  "Mar–apr 2027": "Мар–апр 2027",
  "Gulistondagi 3 maktabda sinov, natijani o'lchaymiz": "Пилот в 3 школах Гулистана, измеряем результат",
  "6 oy": "6 месяцев",
  "500 o'qituvchi, 3 000 o'quvchi, Sirdaryo": "500 учителей, 3 000 учеников, Сырдарья",
  "1 yil": "1 год",
  "1 500 o'qituvchi, 10 000+ o'quvchi, 5 viloyat": "1 500 учителей, 10 000+ учеников, 5 областей",
  "1,5–2 yil": "1,5–2 года",
  "Butun O'zbekiston: 50 000+ o'quvchi": "Весь Узбекистан: 50 000+ учеников",
  "Bizga nima kerak:": "Что нам нужно:",
  "Guliston va Sirdaryoda sinov uchun 3 ta maktab, ta'lim va biznes bo'yicha maslahatchi, server xarajatlari uchun grant, eMaktab jamoasi bilan tanishuv.": "3 школы для пилота в Гулистане и Сырдарье, наставник по образованию и бизнесу, грант на серверы, знакомство с командой eMaktab.",
  // ---------- footer ----------
  "Eduzeer": "Eduzeer",
  "hakaton uchun qilingan demo. O'quvchi, sinf va hudud natijalari o'ylab topilgan, haqiqiy statistika manbalari esa har bir bo'limda yozilgan.": "— демо для хакатона. Результаты учеников, классов и регионов придуманы, а источники реальной статистики указаны в каждом разделе.",
  "Kodi GitHub'da": "Код на GitHub",
  "AI xarajati: bir o'quvchiga oyiga ≈ 240 so'm": "Расходы на ИИ: ≈ 240 сумов на ученика в месяц",
  "Bu tarif narxining taxminan 6 foizi. Hisob: oyiga 8 ta daftar tekshiruvi va AI yordamchiga 20 ta savol. Yozilgan javoblarni tekshirish bepul, uni AI'siz tekshiruvimiz qiladi.": "Это около 6% цены тарифа. Расчёт: 8 проверок тетради и 20 вопросов ИИ-помощнику в месяц. Проверка введённых ответов бесплатна — её делает наша проверка без ИИ.",
  "Model": "Модель",
  "Bir o'quvchiga oyiga": "На ученика в месяц",
  "Tarif narxidan ulushi": "Доля от цены тарифа",
  "Bitta daftar tekshiruvi": "Одна проверка тетради",
  "(biz ishlatamiz)": "(используем мы)",
  "≈ 118% — zarar": "≈ 118% — убыток",
  "Bizning hisob: bitta tekshiruv ≈ 2 700 kirish va 1 200 chiqish tokeni, bitta savol ≈ 3 750 va 500 token; 1 $ = 12 168 so'm (Markaziy bank, 18.12.2026). Narxlar:": "Наш расчёт: одна проверка ≈ 2 700 входных и 1 200 выходных токенов, один вопрос ≈ 3 750 и 500; 1 $ = 12 168 сумов (ЦБ, 18.12.2026). Цены:",
  "(dekabr 2026). Bepul tariflar ishlatilmaydi: bolalarning daftar rasmlari model o'qitishga ketmasligi kerak.": "(декабрь 2026). Бесплатные тарифы не используем: фото детских тетрадей не должны идти на обучение моделей.",
  "Saytning yangi versiyasi chiqdi.": "Вышла новая версия сайта.",
  "Yangilash": "Обновить",
  "Server holati": "Состояние сервера",
  // ---------- sign in / password ----------
  "Tizimga kirish": "Вход в систему",
  "Login": "Логин",
  "Bekor qilish": "Отмена",
  "Demo hisoblar (7B sinf):": "Демо-аккаунты (класс 7B):",
  "Ustoz: ustoz / ustoz2027": "Учитель: ustoz / ustoz2027",
  "O'quvchi: ali / ali2027": "Ученик: ali / ali2027",
  "Parolni o'zgartirish": "Сменить пароль",
  "Eski parol": "Старый пароль",
  "Yangi parol (kamida 8 ta belgi)": "Новый пароль (минимум 8 символов)",
  "Yangi parolni takrorlang": "Повторите новый пароль",
  "Saqlash": "Сохранить",
  "Server javob bermadi": "Сервер не ответил",
  "Kirish faqat sayt serverda ochilganda ishlaydi (netlify dev yoki onlayn).": "Вход работает, только когда сайт открыт через сервер (netlify dev или онлайн).",
  // ---------- BSB page ----------
  "12 emas, 8 muhim": "Важны не 12, а 8",
  "Hamma ikki varoqdan olsin, bugun BSB yozamiz": "Возьмите по два листа, сегодня пишем БСБ",
  "Ali 20 savoldan 12 tasini topdi. Odatda baho qo'yamiz-u, shu bilan tugaydi. Eduzeer esa qolgan 8 ta xatoga qaraydi. Xohlasangiz, o'zingiz ham yechib ko'ring.": "Али решил 12 из 20 заданий. Обычно ставим оценку, и на этом всё. А Eduzeer смотрит на остальные 8 ошибок. Если хотите, решите сами.",
  "Alining varaqasi": "Лист Али",
  "O'zim yechaman": "Решу сам",
  "Javoblar varaqasini yuklash": "Загрузить лист ответов",
  "1-varaq: 20 ta savol, hammasi o'tilgan mavzulardan": "Лист 1: 20 заданий, все по пройденным темам",
  "BSB, 7-sinf matematika, 2-chorak": "БСБ, математика 7 класс, 2-я четверть",
  "Tekshirish va tahlil": "Проверить и разобрать",
  "8 ta xatoni tahlil qilish": "Разобрать 8 ошибок",
  "Xato yo'q!": "Ошибок нет!",
  "Barcha javoblar to'g'ri.": "Все ответы верны.",
  "Xato qayerdan boshlangan": "Откуда началась ошибка",
  "Ali yolg'iz emas": "Али не один",
  "Keyin nima qilamiz": "Что делаем дальше",
  "Bu foizlar demo uchun o'ylab topilgan. Haqiqiy BSB natijalari ochiq e'lon qilinmaydi.": "Эти проценты придуманы для демо. Настоящие результаты БСБ публично не публикуются.",
  "\"Kasrlarni qo'shish\" ko'nikmasi yetishmaydigan 7-sinf o'quvchilari ulushi": "Доля семиклассников, которым не хватает навыка «Сложение дробей»",
  "Guliston shahri": "г. Гулистан",
  "BSB javoblar varaqasining rasmi": "Фото листа ответов БСБ",
  "JPG yoki PNG rasm": "Фото JPG или PNG",
  '"Namuna" tugmasi Alining varaqasini ko\'rsatadi.': "Кнопка «Образец» показывает лист Али.",
  "Namuna: Alining varaqasi": "Образец: лист Али",
  "Ildizni aniqlashtirish uchun": "Чтобы уточнить корень,",
  "moslashuvchan diagnostikadan o'ting.": "пройдите адаптивную диагностику.",
  "Ali: 10 daqiqalik kasr mashqi (AI ustoz) · O'qituvchi: shu bo'shliqli": "Али: 10-минутное упражнение на дроби (ИИ-учитель) · Учитель: группа из",
  "Amallar tartibi": "Порядок действий",
  "Butun sonlar ustida amallar (takror)": "Действия с целыми числами (повторение)",
  "Kasrlar bilan amallar (takror)": "Действия с дробями (повторение)",
  "Avval bo'lish va ko'paytirish: 8 + 12 = 20. Ali chapdan o'ngga ketma-ket hisoblagan.": "Сначала деление и умножение: 8 + 12 = 20. Али считал слева направо подряд.",
  "Avval bo'lish: −12 : 3 = −4, keyin −4 − 2 = −6. Ali ishorada adashgan.": "Сначала деление: −12 : 3 = −4, затем −4 − 2 = −6. Али ошибся в знаке.",
  "5/6 = 10/12, 1/4 = 3/12, ayirma 7/12. Ali suratlar va maxrajlarni alohida ayirgan.": "5/6 = 10/12, 1/4 = 3/12, разность 7/12. Али вычитал числители и знаменатели по отдельности.",
  "Maxrajlar har xil: 1/4 = 3/12, 2/3 = 8/12, yig'indi 11/12. Ali surat va maxrajlarni alohida qo'shgan (1+2)/(4+3).": "Знаменатели разные: 1/4 = 3/12, 2/3 = 8/12, сумма 11/12. Али сложил числители и знаменатели отдельно (1+2)/(4+3).",
  "Sonlar o'qida −7 dan 4 qadam o'ngga: −3. Ali ishorani tashlab yuborgan.": "На числовой прямой от −7 на 4 шага вправо: −3. Али потерял знак.",
  "x = 3/10 + 2/5 = 3/10 + 4/10 = 7/10. Ali suratlarni ayirgan.": "x = 3/10 + 2/5 = 3/10 + 4/10 = 7/10. Али вычел числители.",
  "x = 8 : (2/3) = 8 · 3/2 = 12. Ali bo'lish o'rniga ko'paytirgan.": "x = 8 : (2/3) = 8 · 3/2 = 12. Али умножил вместо деления.",
  "x/2 = 5/6 − 1/3 = 5/6 − 2/6 = 3/6 = 1/2, demak x = 1. Ali kasrlarni umumiy maxrajga keltirmagan.": "x/2 = 5/6 − 1/3 = 5/6 − 2/6 = 3/6 = 1/2, значит x = 1. Али не привёл дроби к общему знаменателю.",
  "80 ning 25% i = ?": "25% от 80 = ?",
  "2 : 3 nisbat, jami 25 ta. Bo'laklar?": "Отношение 2 : 3, всего 25. Сколько в каждой части?",
  "a = −2 bo'lsa, 3a + 7 = ?": "Если a = −2, то 3a + 7 = ?",
  "Tomoni 7 sm kvadrat perimetri": "Периметр квадрата со стороной 7 см",
  "(8 xatoning 5 tasi). Bu 5–6-sinf mavzusi, hozirgi algebrani shu qiyinlashtirmoqda.": "(5 из 8 ошибок). Это тема 5–6 класса, именно она мешает нынешней алгебре.",
  // ---------- practical work ----------
  "Amaliy ish natijalari": "Результаты практической работы",
  "Ustoz paneli, 7B sinf, Gulistondagi 14-maktab": "Панель учителя, класс 7B, школа №14 Гулистана",
  "Amaliy ishni rasmga oling, qolganini Eduzeer qiladi": "Сфотографируйте практическую работу, остальное сделает Eduzeer",
  "AI har bir misolda xato qaysi qatorda ekanini topadi, sababini tushuntiradi va to'g'ri yechim uchun yo'nalish beradi. Javobni darhol aytmaydi: avval o'zingiz harakat qilasiz.": "ИИ находит, в какой строке каждого примера ошибка, объясняет причину и подсказывает путь к решению. Ответ сразу не говорит: сначала попробуете сами.",
  "O'quvchilar yuborgan ishlar, har bir misoldagi xato va sinf bo'yicha umumiy manzara. Tasdiqlang, izoh yozing va to'liq yechimlarni kerak bo'lganda oching.": "Работы учеников, ошибка в каждом примере и общая картина по классу. Подтверждайте, пишите комментарии и открывайте полные решения, когда нужно.",
  "O'quvchi ishini rasmga olish": "Сфотографировать работу ученика",
  "Daftarni rasmga olish": "Сфотографировать тетрадь",
  "Telefonda kamera ochiladi, kompyuterda rasm tanlaysiz": "На телефоне откроется камера, на компьютере выберите фото",
  "Tekshirish": "Проверить",
  "AI tekshirmoqda…": "ИИ проверяет…",
  "AI bilan tekshirish": "Проверить с ИИ",
  "Rasmni yuklang. Avtomatik tekshiruv ishlamasa, o'ngda har bir misolni ✓ yoki ✗ qilib belgilang. Izoh va maslahatni Eduzeer o'zi yozadi.": "Загрузите фото. Если автопроверка не работает, отметьте каждый пример справа ✓ или ✗. Комментарии и советы Eduzeer напишет сам.",
  "Rasm aniq chiqsin: daftar to'liq ko'rinsin, soya tushmasin. \"Namuna\" tugmasi Alining ishini ko'rsatadi.": "Фото должно быть чётким: тетрадь видна полностью, без тени. Кнопка «Образец» показывает работу Али.",
  "Namuna: Alining ishi": "Образец: работа Али",
  "Ishimni yuborish": "Отправить работу",
  "Tez belgilash": "Быстрая отметка",
  "Saqlash va o'quvchiga yuborish": "Сохранить и отправить ученику",
  "Topshiriq:": "Задание:",
  "7-sinf algebra amaliy ishi (12-hafta)": "Практическая работа по алгебре, 7 класс (12-я неделя)",
  "7-sinf algebra amaliy ishi": "Практическая работа по алгебре, 7 класс",
  "Rejadagi joriy hafta:": "Текущая неделя по плану:",
  ". Izohlarda faqat o'tilgan mavzular ishlatiladi.": ". В комментариях используются только пройденные темы.",
  "Yillik rejani o'zgartirish": "Изменить годовой план",
  "Kelgan ishlar": "Поступившие работы",
  "eMaktab uchun yuklab olish (Excel)": "Скачать для eMaktab (Excel)",
  "Ota-onalarga hisobot (Telegram)": "Отчёт родителям (Telegram)",
  "Telegram botni ulash": "Подключить Telegram-бота",
  "Tasdiqlangan": "Подтверждено",
  "Tasdiqlangan ✓": "Подтверждено ✓",
  "Kutilmoqda": "Ожидает",
  "Tasdiqlash": "Подтвердить",
  "Sinf bo'yicha eng ko'p xato": "Самые частые ошибки в классе",
  "Ertangi razminka:": "Разминка на завтра:",
  "2-misol · Qavsni ochish xatosi": "Пример 2 · Ошибка при раскрытии скобок",
  "4-misol · Qavs oldidagi minus": "Пример 4 · Минус перед скобкой",
  "6-misol · Kasrlarni qo'shish xatosi": "Пример 6 · Ошибка при сложении дробей",
  "To'liq yechimni o'quvchiga ochish": "Открыть ученику полное решение",
  "O'qituvchi izohi (o'quvchi ko'radi)": "Комментарий учителя (ученик увидит)",
  "Masalan: Kasrlarni qo'shishni takrorlang.": "Например: повторите сложение дробей.",
  "Yaxshi! Darajalarni takrorlang.": "Хорошо! Повторите степени.",
  "Nimani takrorlash kerak:": "Что повторить:",
  "Xato shu qatorda:": "Ошибка в этой строке:",
  "Nima uchun xato:": "Почему это ошибка:",
  "To'g'ri yechim uchun yo'nalish:": "Подсказка к решению:",
  "Ildiz:": "Корень:",
  "To'liq yechim (faqat o'qituvchiga ko'rinadi):": "Полное решение (видит только учитель):",
  "To'liq yechim:": "Полное решение:",
  "To'g'ri": "Верно",
  "Natija": "Результат",
  "Natija shu yerda chiqadi.": "Результат появится здесь.",
  "Ishingizni yuborganingizdan keyin har bir misol bo'yicha izoh shu yerda chiqadi.": "После отправки работы здесь появятся комментарии по каждому примеру.",
  "O'qituvchi tasdiqladi": "Учитель подтвердил",
  "O'qituvchi ko'rib chiqmoqda": "Учитель проверяет",
  "O'qituvchi izohi:": "Комментарий учителя:",
  "To'liq yechimlar ochildi": "Полные решения открыты",
  "To'liq yechimni ustoz keyinroq ochadi. Avval maslahatga qarab o'zingiz urinib ko'ring.": "Полное решение учитель откроет позже. Сначала попробуйте сами по подсказке.",
  "AI ustoz bilan xatolar ustida ishlash": "Разобрать ошибки с ИИ-учителем",
  "Yuborilgan ish rasmi": "Фото отправленной работы",
  "Yoki javoblarni yozing": "Или впишите ответы",
  "Javoblarni tekshirish": "Проверить ответы",
  "(internet va AI kerak emas)": "(интернет и ИИ не нужны)",
  "1-misol javobi": "Ответ к примеру 1",
  "Javob": "Ответ",
  "Tekshirib bo'lmadi": "Не удалось проверить",
  "Amaliy ish. Ali, 7B": "Практическая работа. Али, 7B",
  // practical work tasks and topics
  "O'xshash hadlarni ixchamlash": "Приведение подобных слагаемых",
  "Bir noma'lumli chiziqli tenglama": "Линейное уравнение с одной переменной",
  "Birhadlar": "Одночлены",
  "Ko'phadlarni qo'shish va ayirish": "Сложение и вычитание многочленов",
  "Ko'phadni birhadga ko'paytirish": "Умножение многочлена на одночлен",
  "Kasrlar bilan amallar": "Действия с дробями",
  "Natural ko'rsatkichli daraja": "Степень с натуральным показателем",
  "Daraja ko'rsatkichi xatosi": "Ошибка в показателе степени",
  "Bir xil asosli darajalarni ko'paytirganda ko'rsatkichlar qo'shiladi: a²·a = a³, b·b² = b³.": "При умножении степеней с одинаковым основанием показатели складываются: a²·a = a³, b·b² = b³.",
  "Avval sonlarni ko'paytiring, keyin a larni va b larni alohida: ko'rsatkichlarni qo'shishni unutmang.": "Сначала перемножьте числа, затем отдельно a и b: не забудьте сложить показатели.",
  "Ishora xatosi": "Ошибка в знаке",
  "−2x ning minus ishorasi tushib qolgan: 5x − 2x = 3x bo'ladi.": "Потерян минус у −2x: 5x − 2x = 3x.",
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
  "Hisoblashda xato": "Ошибка в вычислениях",
  "Usul to'g'ri tanlangan, lekin hisoblashda xato bor.": "Способ выбран верно, но в вычислениях ошибка.",
  "Yechim oxirigacha yetkazilmagan yoki javob yozilmagan.": "Решение не доведено до конца или ответ не записан.",
  "Javob yozilmagan": "Ответ не записан",
  "Bu misolga javob yozilmagan.": "К этому примеру не записан ответ.",
  "Javob noto'g'ri": "Ответ неверный",
  "Javobingiz to'g'ri javobga teng chiqmadi. Yechimni bosqichma-bosqich qayta tekshirib chiqing.": "Ваш ответ не совпал с верным. Проверьте решение шаг за шагом.",
  "O'qib bo'lmadi": "Не удалось прочитать",
  // ---------- homework check ----------
  "Vazifa tekshiruvi": "Проверка задания",
  "Daftarda yoki telefonda: farqi yo'q": "В тетради или в телефоне — неважно",
  "Daftar rasmini yuklang yoki matnni qo'ying. Eduzeer javoblarni o'qiydi, xatolarni guruhlaydi, sinfdoshlarnikidan ko'chirilmaganini va AI yozmaganini tekshiradi. Oxirgi so'z baribir ustozda.": "Загрузите фото тетради или вставьте текст. Eduzeer читает ответы, группирует ошибки, проверяет, не списано ли у одноклассников и не написал ли ИИ. Последнее слово всё равно за учителем.",
  "Rejim": "Режим",
  "Rasm (qo'lyozma)": "Фото (рукопись)",
  "Elektron matn": "Электронный текст",
  "O'quvchi ishi": "Работа ученика",
  "O'quvchi matni": "Текст ученика",
  "Namuna matn": "Образец текста",
  'Ona tili · insho: "Mening sevimli faslim"': "Родной язык · сочинение: «Моё любимое время года»",
  "Insho matnini shu yerga kiriting…": "Вставьте сюда текст сочинения…",
  'Matn sinfdagi yana 6 ta insho bilan solishtiriladi. "AI yozganmi" degan baho taxminiy, shuning uchun qarorni ustoz qiladi.': "Текст сравнивается ещё с 6 сочинениями класса. Оценка «написал ли ИИ» примерная, поэтому решение принимает учитель.",
  "O'qituvchi sifatida tasdiqlash": "Подтвердить как учитель",
  "Baho saqlandi. Keyinchalik u eMaktab'ga o'zi tushadi.": "Оценка сохранена. Позже она сама попадёт в eMaktab.",
  "Eduzeer taklif qiladi, qarorni ustoz qiladi.": "Eduzeer предлагает, решение принимает учитель.",
  "Yakuniy qaror o'qituvchida.": "Окончательное решение за учителем.",
  "AI tekshiruvi hozir ishlamadi, lekin o'xshashlik natijasi tayyor.": "Проверка ИИ сейчас не сработала, но результат по сходству готов.",
  // ---------- annual plan ----------
  "Yillik ish reja, 7-sinf algebra": "Годовой план, алгебра 7 класс",
  "Joriy hafta:": "Текущая неделя:",
  "Qaysi haftada ekaningizni belgilang. Vazifalar faqat o'tilgan mavzulardan tuziladi, hali o'tilmaganlari tegilmaydi.": "Отметьте, на какой вы неделе. Задания составляются только из пройденных тем, непройденные не затрагиваются.",
  "o'tildi": "пройдено",
  "hali o'tilmagan": "ещё не пройдено",
  "Shu hafta uchun uy vazifasi": "Домашнее задание на эту неделю",
  "5 ta topshiriq tuzish": "Составить 5 заданий",
  "AI bilan 5 ta topshiriq tuzish": "Составить 5 заданий с ИИ",
  "Hamma misollar ustozning rejasida o'tilgan mavzulardan.": "Все примеры по темам, пройденным по плану учителя.",
  "Namuna topshiriqlar (AI mavjud emas). Avtomatik rejimda har safar yangi topshiriqlar tuziladi.": "Образцы заданий (ИИ недоступен). В автоматическом режиме каждый раз составляются новые задания.",
  "Javob kelmadi, shuning uchun namuna topshiriqlar ko'rsatildi.": "Ответ не пришёл, поэтому показаны образцы заданий.",
  "1-chorak takrori": "Повторение 1-й четверти",
  "Ko'phadlar": "Многочлены",
  "Ko'phadni ko'phadga ko'paytirish": "Умножение многочлена на многочлен",
  "Qisqa ko'paytirish formulalari": "Формулы сокращённого умножения",
  "Funksiya tushunchasi": "Понятие функции",
  "Chiziqli funksiya va grafigi": "Линейная функция и её график",
  "Tenglama yordamida masala yechish": "Решение задач с помощью уравнений",
  "Algebraik ifodalar": "Алгебраические выражения",
  "(3a²b) · (−2ab³) ko'paytmani toping": "Найдите произведение (3a²b) · (−2ab³)",
  "2x(3x − 4) ni ko'phad shakliga keltiring": "Представьте 2x(3x − 4) в виде многочлена",
  // ---------- class panel ----------
  "Ertangi darsni shundan boshlang": "Начните завтрашний урок с этого",
  "Kim bilan nima ustida ishlash kerak": "С кем над чем работать",
  "AI bilan mashq tuzish": "Составить упражнения с ИИ",
  "O'zlashtirish": "Успеваемость",
  "Asosiy bo'shliq": "Главный пробел",
  "Yo'q": "Нет",
  "Qaysi mavzu ko'pchilikka qiyin": "Какая тема трудна для большинства",
  "Past": "Низко",
  "Yaxshi": "Хорошо",
  "balldan past bo'lsa, bo'shliq deb hisoblanadi": "баллов и ниже считается пробелом",
  // ---------- student ----------
  "Mening xatolarim va o'sishim": "Мои ошибки и рост",
  "Ali, 7B sinf": "Али, 7B класс",
  "BSB'dagi xatolarim": "Мои ошибки в БСБ",
  "Kasrlar bo'yicha o'sish": "Рост по дробям",
  "Har haftalik natija, foizda. Eduzeer 3-haftadan boshlab ishlatilgan (demo ma'lumot).": "Результат по неделям, в процентах. Eduzeer используется с 3-й недели (демо-данные).",
  "Qayerda qolib ketganimni topish": "Найти, где я отстал",
  "7-sinf tenglamasidan boshlaymiz. Xato bo'lsa, bir qadam orqaga, oldingi mavzuga qaytamiz.": "Начнём с уравнения 7 класса. Если ошибка — шаг назад, к предыдущей теме.",
  "Ko'nikmalar xaritasi": "Карта навыков",
  "Yordamchi bilan tushunib olish": "Разобраться с помощником",
  "Asosiy bo'shliq topildi": "Главный пробел найден",
  "Bo'shliq topilmadi!": "Пробелов не найдено!",
  "O'sish grafigi": "График роста",
  "Yaxshilanmoqda": "Улучшается",
  // ---------- parent ----------
  "Faqat baho emas: farzandingiz nimada qiynalayotgani va uyda 10 daqiqada qanday yordam bera olishingiz.": "Не только оценка: в чём ребёнку трудно и как помочь дома за 10 минут.",
  "Haftalik Telegram hisobot": "Еженедельный отчёт в Telegram",
  "Telegram hisobot namunasi": "Образец отчёта в Telegram",
  "Eduzeer · Ali (7B)": "Eduzeer · Али (7B)",
  "Assalomu alaykum! Alining bu haftalik hisoboti.": "Здравствуйте! Еженедельный отчёт Али.",
  "Davomat: 5/5 kun.": "Посещаемость: 5/5 дней.",
  "BSB (matematika): 12/20.": "БСБ (математика): 12/20.",
  "Asosiy sabab:": "Главная причина:",
  "kasrlar": "дроби",
  "Yaxshi tomoni: kasrlar bo'yicha natija 3 haftada 40% dan 71% ga o'sdi.": "Хорошая новость: результат по дробям за 3 недели вырос с 40% до 71%.",
  "Uyda 10 daqiqa:": "10 минут дома:",
  "bir dona nonni 4 bo'lakka, ikkinchisini 3 bo'lakka bo'ling. Alidan so'rang: \"1/4 va 2/3 ni qo'shsak, qancha bo'ladi?\" To'g'ri javob: 11/12.": "разрежьте одну лепёшку на 4 части, другую на 3. Спросите Али: «Сколько будет, если сложить 1/4 и 2/3?» Верный ответ: 11/12.",
  "0:42 · ovozli xabar": "0:42 · голосовое сообщение",
  "Keyinchalik: o'zbekcha ovozli xabar": "Позже: голосовое сообщение на узбекском",
  "Hisobotda nima bor": "Что в отчёте",
  "Hafta qanday o'tgani: davomat, o'sish, eng qiyin mavzu": "Как прошла неделя: посещаемость, рост, самая трудная тема",
  "Matematikadan uzoq ota-onaga ham tushunarli tushuntirish": "Объяснение, понятное и далёким от математики родителям",
  "Uyda birga qilsa bo'ladigan 10 daqiqalik bitta mashq": "Одно 10-минутное упражнение, которое можно сделать дома вместе",
  "Ota-onani Telegram'ga ulash": "Подключить родителей к Telegram",
  "Ulash havolasini olish": "Получить ссылку для подключения",
  "Telegram'da ochish": "Открыть в Telegram",
  'Ustoz botni bir marta ulashi kerak (Amaliy ish sahifasida "Telegram botni ulash").': "Учитель должен один раз подключить бота (на странице «Практическая работа» — «Подключить Telegram-бота»).",
  "Telegram bot hali sozlanmagan. Hozircha chapda namuna ko'rsatilgan.": "Telegram-бот ещё не настроен. Пока слева показан образец.",
  "Hali hech bir ota-ona botga ulanmagan.": "Пока ни один родитель не подключился к боту.",
  // ---------- map ----------
  "Bo'shliqlar xaritasi": "Карта пробелов",
  "Rasmiy statistikadagi maktab, o'quvchi va o'qituvchi soni bilan o'zlashtirish bo'shlig'ini bir joyda ko'ring. Hududni bosing yoki rangni \"Ochiq ma'lumot\" bo'yicha almashtiring.": "Смотрите в одном месте число школ, учеников и учителей из официальной статистики и пробелы в успеваемости. Нажмите на регион или переключите цвет на «Открытые данные».",
  "Xarita rangi:": "Цвет карты:",
  "Barcha ko'nikmalar": "Все навыки",
  "Ochiq ma'lumot": "Открытые данные",
  "Ochiq ma'lumot: stat.uz": "Открытые данные: stat.uz",
  "1 o'qituvchiga o'quvchi": "Учеников на 1 учителя",
  "1 maktabga o'quvchi": "Учеников на 1 школу",
  "O'quvchilar soni": "Число учеников",
  "Xususiy maktablar ulushi": "Доля частных школ",
  "Xarita sxematik. Maktab, o'quvchi va o'qituvchi soni haqiqiy ochiq ma'lumot (stat.uz, 2025/2026). Bo'shliq foizlari demo: 60 balldan past olgan o'quvchilar ulushi.": "Карта схематичная. Число школ, учеников и учителей — реальные открытые данные (stat.uz, 2025/2026). Проценты пробелов — демо: доля учеников с результатом ниже 60 баллов.",
  "o'quvchi": "учеников",
  "o'qituvchi": "учителей",
  "Manba: Milliy statistika qo'mitasi": "Источник: Национальный комитет по статистике",
  "stat.uz, 31.03.2026 (2025/2026 o'quv yili boshiga)": "stat.uz, 31.03.2026 (на начало 2025/2026 учебного года)",
  "Bo'shliq, 2024–2026": "Пробел, 2024–2026",
  "(demo)": "(демо)",
  "Ko'nikmalar bo'yicha": "По навыкам",
  "AI tahlilchidan so'rash": "Спросить ИИ-аналитика",
  "Hududlar": "Регионы",
  // ---------- assistants ----------
  "O'quvchiga, ustozga va vazirlikka bittadan yordamchi": "По помощнику для ученика, учителя и министерства",
  "O'quvchi uchun": "Для ученика",
  "Ustoz uchun": "Для учителя",
  "Vazirlik uchun": "Для министерства",
  "Maktab va vazirlik uchun": "Для школы и министерства",
  "Ota-ona uchun": "Для родителей",
  "Tushunmagan mavzuni sabr bilan qaytadan tushuntiradi.": "Терпеливо заново объясняет непонятую тему.",
  "7B sinfi, BSB natijasi va yillik rejani yaxshi biladi.": "Хорошо знает класс 7B, результаты БСБ и годовой план.",
  "Hududlarni solishtiradi va nima qilish kerakligini aytadi.": "Сравнивает регионы и подсказывает, что делать.",
  "Yangi suhbat": "Новый разговор",
  "Savolingizni yozing": "Напишите вопрос",
  "Yuborish": "Отправить",
  "Xabar": "Сообщение",
  "Alining BSB xatolari bo'yicha kasrlarni tushuntiring": "Объясните дроби по ошибкам Али в БСБ",
  "BSB natijasi bo'yicha sinf qaysi mavzuda zaif? Grafik ko'rsating.": "В какой теме класс слаб по результатам БСБ? Покажите график.",
  "Alining ota-onasiga xabar loyihasini yozing": "Напишите черновик сообщения родителям Али",
  "Yillikk rejaga mos 5 ta uy vazifasi tuzing": "Составьте 5 домашних заданий по годовому плану",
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
  'Rasm tayyor. "AI bilan tekshirish" tugmasini bosing.': "Фото готово. Нажмите «Проверить с ИИ».",
  "Rasm tayyor. AI bilan tekshiring yoki o'ngda o'zingiz belgilang.": "Фото готово. Проверьте с ИИ или отметьте справа сами.",
  "Rasm tayyor. O'ngda har bir misolni belgilang va saqlang.": "Фото готово. Отметьте справа каждый пример и сохраните.",
  "Rasm o'qilmoqda (10–30 soniya)…": "Читаем фото (10–30 секунд)…",
  "Rasm o'qilmoqda va har bir misol tekshirilmoqda (10–30 soniya)…": "Читаем фото и проверяем каждый пример (10–30 секунд)…",
  "Hozir so'rov ko'p. Bir daqiqadan keyin yana urinib ko'ring.": "Сейчас много запросов. Попробуйте через минуту.",
  "Rasmni avtomatik tekshirib bo'lmadi. O'ngda har bir misolni o'zingiz belgilang.": "Не удалось проверить фото автоматически. Отметьте каждый пример справа сами.",
  "Tayyor. Natija o'qituvchi paneliga ham yuborildi.": "Готово. Результат отправлен и на панель учителя.",
  "Avtomatik tekshiruv hozir ishlamayapti, shuning uchun Alining namunasi ko'rsatildi.": "Автопроверка сейчас не работает, поэтому показан образец Али.",
  "Avtomatik tekshiruv hozir ishlamayapti. Ustoz ishni o'z panelida qo'lda belgilashi mumkin.": "Автопроверка сейчас не работает. Учитель может отметить работу вручную на своей панели.",
  "Tekshiruv javob bermadi, shuning uchun namuna ko'rsatildi.": "Проверка не ответила, поэтому показан образец.",
  "Rasmni tekshirib bo'lmadi. Yorug' joyda, to'g'ridan aniqroq rasm oling.": "Не удалось проверить фото. Сфотографируйте при хорошем свете, прямо и чётче.",
  "Javoblar tekshirildi. Bu tekshiruv AI'siz, shu sahifaning o'zida ishlaydi.": "Ответы проверены. Эта проверка работает без ИИ, прямо на странице."
};
const RU_REGION = { "Andijon": "Андижан", "Buxoro": "Бухара", "Farg'ona": "Фергана", "Jizzax": "Джизак", "Namangan": "Наманган", "Navoiy": "Навои", "Qashqadaryo": "Кашкадарья", "Qoraqalpog'iston": "Каракалпакстан", "Samarqand": "Самарканд", "Sirdaryo": "Сырдарья", "Surxondaryo": "Сурхандарья", "Toshkent": "Ташкент", "Xorazm": "Хорезм", "Toshkent shahri": "г. Ташкент", "Toshkent viloyati": "Ташкентская обл." };
Object.assign(RU, RU_REGION, {
  "10 daqiqalik kasr mashqi (AI ustoz) ·": "10-минутное упражнение на дроби (ИИ-учитель) ·",
  "Ali:": "Али:",
  "O'qituvchi:": "Учитель:",
  "Ota-ona:": "Родители:",
  "Telegram hisobot": "Отчёт в Telegram",
  "O'zlashtirilgan": "Усвоено",
  "Xato": "Ошибка",
  "· To'g'ri:": "· Верно:",
  "Kasrli tenglamalar": "Уравнения с дробями",
  "Sirdaryo viloyati": "Сырдарьинская обл.",
  "7B sinfi (Ali)": "Класс 7B (Али)",
  "Eduzeer ustozning rejasiga qarab ishlaydi": "Eduzeer работает по плану учителя"
});
(window.EDUZEER_DATA && window.EDUZEER_DATA.skills || []).forEach((s) => {
  if (s.name && s.name.ru) RU[s.name.uz] = s.name.ru;
});
(window.EDUZEER_DATA && window.EDUZEER_DATA.regions || []).forEach((r) => {
  if (r.name && r.name.ru) RU[r.name.uz] = r.name.ru;
});
const RU_VERB = { "Ixchamlang": "Упростите", "Yeching": "Решите", "Ko'paytiring": "Умножьте", "Soddalashtiring": "Упростите" };
const RU_RULES = [
  [/^(\d+)-hafta$/, (m, n) => `${n}-я неделя`],
  [/^(\d+)-hafta \((.+)\)$/, (m, n, x) => `${n}-я неделя (${tr(x)})`],
  [/^(\d+)-hafta: (.+)$/, (m, n, x) => `${n}-я неделя: ${tr(x)}`],
  [/^(.+) · (\d+)-hafta$/, (m, x, n) => `${tr(x)} · ${n}-я неделя`],
  [/^(.+) \((\d+)-hafta\)(\.?)$/, (m, x, n, d) => `${tr(x)} (${n}-я неделя)${d}`],
  [/^(\d+)-misol (javobi|to'g'ri|xato|xato turi)$/, (m, n, k) => `Пример ${n}: ` + { "javobi": "ответ", "to'g'ri": "верно", "xato": "ошибка", "xato turi": "тип ошибки" }[k]],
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
  [/^(.+) (\d+(?:[.,]\d+)?%)$/, (m, x, p) => tr(x) !== x ? `${tr(x)} ${p}` : void 0],
  [/^(.+): (\d+)$/, (m, x, n) => tr(x) !== x ? `${tr(x)}: ${n}` : void 0],
  [/^(\d+) ta xatoni tahlil qilish$/, (m, n) => `Разобрать ошибки: ${n}`],
  [/^(\d+) ta xatodan (\d+) tasining sababi bitta: (.+)\.$/, (m, a, b, x) => `У ${b} из ${a} ошибок одна причина: ${tr(x)}.`],
  [/^Barakalla! (\d+) ta misolning hammasi to'g'ri\.$/, (m, n) => `Молодец! Все примеры (${n}) решены верно.`],
  [
    /^(\d+) (?:ta )?misoldan (\d+) tasi to'g'ri\.(?: (?:Takrorlash kerak|Takrorlab oling|Eng muhim sabab): (.+?)\.)?( \(O'qituvchi belgiladi\))?$/,
    (m, a, b, x, t) => `Верно ${b} из ${a}.` + (x ? ` Нужно повторить: ${x.split("; ").map(tr).join("; ")}.` : "") + (t ? " (отметил учитель)" : "")
  ],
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
  [/^(.+; .+?)(\.?)$/, (m, x, d) => {
    const parts = x.split("; "), out = parts.map((p) => tr(p));
    return out.some((v, i) => v !== parts[i]) ? out.join("; ") + d : void 0;
  }],
  [/^Xato shu qatorda: (.+)$/, (m, x) => `Ошибка в этой строке: ${x}`],
  [/^Nima uchun xato: (.+)$/, (m, x) => `Почему это ошибка: ${tr(x)}`],
  [/^To'g'ri yechim uchun yo'nalish: (.+)$/, (m, x) => `Подсказка к решению: ${tr(x)}`]
];
function tr(s) {
  if (LANG !== "ru" || typeof s !== "string") return s;
  const k = s.replace(/\s+/g, " ").trim();
  if (!k) return s;
  let v = RU[k];
  if (v === void 0) for (const [re, f] of RU_RULES) {
    const m = k.match(re);
    if (m) {
      v = f(...m);
      if (v !== void 0) break;
    }
  }
  if (v === void 0) return s;
  return s.match(/^\s*/)[0] + v + s.match(/\s*$/)[0];
}
const I18N_ATTRS = ["placeholder", "aria-label", "title", "alt", "label"];
const I18N_DONE = /* @__PURE__ */ new WeakMap();
function i18nText(n) {
  const p = n.parentNode;
  if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName) || p.closest && p.closest("[data-noi18n]")) return;
  const cur = n.nodeValue;
  if (I18N_DONE.get(n) === cur) return;
  const t = tr(cur);
  if (t !== cur) {
    I18N_DONE.set(n, t);
    n.nodeValue = t;
  }
}
function i18nAttrs(el) {
  for (const a of I18N_ATTRS) {
    const v = el.getAttribute && el.getAttribute(a);
    if (!v || el.getAttribute("data-ru-" + a) === v) continue;
    const t = tr(v);
    if (t !== v) {
      el.setAttribute("data-ru-" + a, t);
      el.setAttribute(a, t);
    }
  }
}
function i18nTree(root) {
  if (LANG !== "ru" || !root) return;
  if (root.nodeType === 3) return i18nText(root);
  if (root.nodeType !== 1) return;
  i18nAttrs(root);
  root.querySelectorAll("*").forEach(i18nAttrs);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n;
  while (n = w.nextNode()) i18nText(n);
}
function setLang(l) {
  try {
    localStorage.setItem(LANG_KEY, l);
  } catch (e) {
  }
  location.reload();
}
(function startI18n() {
  const btn = document.getElementById("langBtn"), menu = document.getElementById("langMenu"), cur = document.getElementById("langCur");
  if (btn && menu) {
    let close = function(focusBtn) {
      menu.hidden = true;
      btn.setAttribute("aria-expanded", "false");
      if (focusBtn) btn.focus();
    };
    if (cur) cur.textContent = LANG === "ru" ? "Русский" : "O'zbekcha";
    const short = document.getElementById("langShort");
    if (short) short.textContent = LANG.toUpperCase();
    btn.setAttribute("aria-label", LANG === "ru" ? "Язык" : "Til");
    const items = [...menu.querySelectorAll("[data-lang]")];
    items.forEach((b) => {
      b.setAttribute("aria-checked", b.dataset.lang === LANG);
      b.onclick = () => {
        if (b.dataset.lang === LANG) close();
        else setLang(b.dataset.lang);
      };
    });
    const open = () => {
      menu.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      (items.find((b) => b.dataset.lang === LANG) || items[0]).focus();
    };
    btn.onclick = () => menu.hidden ? open() : close();
    document.addEventListener("click", (e) => {
      if (!menu.hidden && !e.target.closest(".langsw")) close();
    });
    menu.addEventListener("keydown", (e) => {
      const i = items.indexOf(document.activeElement);
      if (e.key === "Escape") close(true);
      else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        items[(i + (e.key === "ArrowDown" ? 1 : items.length - 1)) % items.length].focus();
      }
    });
  }
  document.documentElement.lang = LANG;
  if (LANG === "ru") {
    i18nTree(document.body);
    if (window.MutationObserver) new MutationObserver((ms) => {
      for (const m of ms) {
        if (m.type === "childList") m.addedNodes.forEach(i18nTree);
        else if (m.type === "characterData") i18nText(m.target);
        else if (m.type === "attributes") i18nAttrs(m.target);
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: I18N_ATTRS });
  }
  document.documentElement.classList.remove("ru-wait");
})();
;
"use strict";
const D = window.EDUZEER_DATA;
const SK = {};
D.skills.forEach((s) => SK[s.id] = s);
const sn = (id) => SK[id] ? loc(SK[id].name) : id;
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s != null ? s : "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const L = "ABCD";
const BSB = [
  ["3x + 5 = 20,  x = ?", ["5", "15", "25/3", "8"], "A", "linear_equations", "teng"],
  ["2(x − 4) = 10,  x = ?", ["7", "9", "3", "14"], "B", "linear_equations", "teng"],
  ["x/2 + 1/3 = 5/6,  x = ?", ["1", "1/2", "2/3", "3/2"], "A", "fraction_ops", "kasr"],
  ["5a + 3a − 2a = ?", ["6a", "10a", "6", "4a"], "A", "expressions", "ifoda"],
  ["1/4 + 2/3 = ?", ["3/12", "11/12", "2/12", "3/7"], "B", "fraction_ops", "kasr"],
  ["−7 + 4 = ?", ["−3", "3", "−11", "11"], "A", "negative_numbers", "manfiy"],
  ["(−3) · (−4) = ?", ["12", "−12", "−7", "7"], "A", "negative_numbers", "manfiy"],
  ["80 ning 25% i = ?", ["25", "32", "20", "55"], "C", "percents", "foiz"],
  ["a = −2 bo'lsa, 3a + 7 = ?", ["13", "−1", "−13", "1"], "D", "expressions", "ifoda"],
  ["3/5 · 10 = ?", ["3/50", "6", "13/5", "2"], "B", "fraction_ops", "kasr"],
  ["x − 2/5 = 3/10,  x = ?", ["1/5", "1/10", "7/10", "5/15"], "C", "fraction_ops", "kasr"],
  ["−12 : 3 − 2 = ?", ["6", "−4", "−2", "−6"], "D", "negative_numbers", "manfiy"],
  ["Tomoni 7 sm kvadrat perimetri", ["28 sm", "49 sm", "14 sm", "21 sm"], "A", "mult_facts", "hisob"],
  ["0,6 + 0,25 = ?", ["0,31", "0,85", "0,625", "8,5"], "B", "decimals", "onli"],
  ["2 : 3 nisbat, jami 25 ta. Bo'laklar?", ["12 va 13", "5 va 20", "15 va 10", "10 va 15"], "D", "ratios", "nisbat"],
  ["(2/3) · x = 8,  x = ?", ["12", "6", "16/3", "24"], "A", "fraction_ops", "kasr"],
  ["4,5 · 2 = ?", ["9", "8,10", "90", "6,5"], "A", "decimals", "onli"],
  ["3x − 7 = 2x + 5,  x = ?", ["−2", "12", "2", "−12"], "B", "linear_equations", "teng"],
  ["5/6 − 1/4 = ?", ["4/10", "1/2", "7/12", "4/2"], "C", "fraction_ops", "kasr"],
  ["48 : 6 + 3 · 4 = ?", ["20", "44", "36", "14"], "A", "expressions", "tartib"]
].map(([q, o, k, skill, cat]) => ({ q, o, k, skill, cat }));
const ALI = "ABCADBACDBACABDCABDB";
const CAT = { kasr: ["Kasrlar", "var(--pinkbg)", "var(--pink)"], manfiy: ["Manfiy sonlar", "var(--ld3)", "var(--amber)"], tartib: ["Amallar tartibi", "var(--panel)", "var(--soft)"], teng: ["Tenglamalar", "var(--panel)", "var(--blue)"], ifoda: ["Algebraik ifodalar", "var(--panel)", "var(--blue)"], foiz: ["Foizlar", "var(--panel)", "var(--blue)"], hisob: ["Hisoblash", "var(--panel)", "var(--blue)"], onli: ["O'nli kasrlar", "var(--panel)", "var(--blue)"], nisbat: ["Nisbatlar", "var(--panel)", "var(--blue)"] };
const EXPLAIN = {
  3: "x/2 = 5/6 − 1/3 = 5/6 − 2/6 = 3/6 = 1/2, demak x = 1. Ali kasrlarni umumiy maxrajga keltirmagan.",
  5: "Maxrajlar har xil: 1/4 = 3/12, 2/3 = 8/12, yig'indi 11/12. Ali surat va maxrajlarni alohida qo'shgan (1+2)/(4+3).",
  6: "Sonlar o'qida −7 dan 4 qadam o'ngga: −3. Ali ishorani tashlab yuborgan.",
  11: "x = 3/10 + 2/5 = 3/10 + 4/10 = 7/10. Ali suratlarni ayirgan.",
  12: "Avval bo'lish: −12 : 3 = −4, keyin −4 − 2 = −6. Ali ishorada adashgan.",
  16: "x = 8 : (2/3) = 8 · 3/2 = 12. Ali bo'lish o'rniga ko'paytirgan.",
  19: "5/6 = 10/12, 1/4 = 3/12, ayirma 7/12. Ali suratlar va maxrajlarni alohida ayirgan.",
  20: "Avval bo'lish va ko'paytirish: 8 + 12 = 20. Ali chapdan o'ngga ketma-ket hisoblagan."
};
const PLAN = [
  ["Butun sonlar ustida amallar (takror)", "negative_numbers"],
  ["Kasrlar bilan amallar (takror)", "fraction_ops"],
  ["Algebraik ifodalar", "expressions"],
  ["O'xshash hadlarni ixchamlash", "expressions"],
  ["Bir noma'lumli chiziqli tenglama", "linear_equations"],
  ["Tenglama yordamida masala yechish", "linear_equations", "BSB-1"],
  ["Natural ko'rsatkichli daraja", "mult_facts"],
  ["Birhadlar", "expressions"],
  ["1-chorak takrori", "linear_equations", "ChSB-1"],
  ["Ko'phadlar", "expressions"],
  ["Ko'phadlarni qo'shish va ayirish", "expressions"],
  ["Ko'phadni birhadga ko'paytirish", "expressions", "BSB-2"],
  ["Ko'phadni ko'phadga ko'paytirish", "expressions"],
  ["Qisqa ko'paytirish formulalari", "expressions"],
  ["Funksiya tushunchasi", "linear_equations"],
  ["Chiziqli funksiya va grafigi", "linear_equations", "ChSB-2"]
];
const SAMPLE_TASKS = [
  { q: "Ixchamlang: 4x + 3y − x + 2y", a: "3x + 5y", t: "O'xshash hadlarni ixchamlash" },
  { q: "Yeching: 5x − 8 = 2x + 7", a: "x = 5", t: "Bir noma'lumli chiziqli tenglama" },
  { q: "(3a²b) · (−2ab³) ko'paytmani toping", a: "−6a³b⁴", t: "Birhadlar" },
  { q: "(2x² − 3x + 1) + (x² + 4x − 5) ni soddalashtiring", a: "3x² + x − 4", t: "Ko'phadlarni qo'shish va ayirish" },
  { q: "2x(3x − 4) ni ko'phad shakliga keltiring", a: "6x² − 8x", t: "Ko'phadni birhadga ko'paytirish" }
];
const CORPUS = [
  ["Madina", "Kuz mening sevimli faslim. Kuzda daraxtlar sariq va qizil rangga kiradi. Bog'larda olma va uzum pishadi. Havo salqin bo'ladi va yomg'ir tez-tez yog'adi. Men kuzda maktabga borishni yaxshi ko'raman."],
  ["Jasur", "Mening sevimli faslim yoz. Yozda ta'til bo'ladi va men qishloqqa buvimning oldiga boraman. U yerda daryoda cho'milamiz va tarvuz yeymiz. Kechqurun osmonda yulduzlar ko'p bo'ladi."],
  ["Zarina", "Bahor eng go'zal fasl. Bahorda tabiat uyg'onadi, daraxtlar gullaydi va qushlar qaytib keladi. Navro'z bayramida sumalak pishiramiz. Bahor menga yangi kuch beradi."],
  ["Bekzod", "Qish mening sevimli faslim. Qishda qor yog'adi va biz qorbo'ron o'ynaymiz. Yangi yil bayrami ham qishda bo'ladi. Uyda issiq choy ichib kitob o'qish yoqimli."],
  ["Dilnoza", "Men kuzni yaxshi ko'raman. Kuzda daraxtlar sariq va qizil rangga kiradi. Bog'larda olma va uzum pishadi. Havo salqin bo'ladi. Kuzda maktab boshlanadi va do'stlarimni ko'raman."],
  ["Sardor", "Yoz faslini sevaman, chunki yozda kunlar uzun bo'ladi. Do'stlarim bilan futbol o'ynayman va velosiped haydayman. Yozda mevalar juda ko'p bo'ladi."]
];
const SAMPLE_ESSAY = "Kuz mening sevimli faslim. Kuzda daraxtlar sariq va qizil rangga kiradi. Bog'larda olma va uzum pishadi. Havo salqin bo'ladi va yomg'ir yog'adi. Shuningdek, kuz insonga chuqur mulohaza qilish, o'tgan kunlarni qadrlash va kelajakka umid bilan qarash imkonini beradi.";
const desc = (id) => {
  const o = /* @__PURE__ */ new Set();
  for (const s of D.skills) if (s.prereq.includes(id)) {
    o.add(s.id);
    desc(s.id).forEach((x) => o.add(x));
  }
  return o;
};
const anc = (id) => {
  const o = /* @__PURE__ */ new Set();
  for (const p of SK[id].prereq) {
    o.add(p);
    anc(p).forEach((x) => o.add(x));
  }
  return o;
};
function rootCauses(m) {
  const f = new Set(Object.keys(m).filter((s) => m[s] < D.threshold));
  return [...f].filter((s) => !SK[s].prereq.some((p) => f.has(p))).sort((a, b) => [...desc(b)].filter((x) => f.has(x)).length - [...desc(a)].filter((x) => f.has(x)).length);
}
function implied(ans) {
  const o = /* @__PURE__ */ new Set();
  for (const s in ans) if (ans[s]) anc(s).forEach((x) => o.add(x));
  return o;
}
function nextSkill(ans, target = "linear_equations") {
  const imp = implied(ans);
  const visit = (s) => {
    if (imp.has(s) && !(s in ans)) return null;
    if (!(s in ans)) return s;
    if (ans[s]) return null;
    for (const p of SK[s].prereq) {
      const f = visit(p);
      if (f) return f;
    }
    return null;
  };
  return visit(target);
}
function diagnose(ans, target = "linear_equations") {
  const nx = nextSkill(ans, target), imp = implied(ans);
  const mastered = /* @__PURE__ */ new Set([...Object.keys(ans).filter((s) => ans[s]), ...imp]);
  const failed = Object.keys(ans).filter((s) => !ans[s]);
  const roots = failed.filter((s) => SK[s].prereq.every((p) => mastered.has(p))).sort((a, b) => desc(b).size - desc(a).size);
  return { done: !nx, next_skill: nx, root_causes: roots, failed, mastered: [...mastered] };
}
function classSummary(c) {
  const st = c.students, gap = {};
  for (const s of D.skills) gap[s.id] = Math.round(100 * st.filter((x) => x.mastery[s.id] < D.threshold).length / st.length);
  const groups = {}, per = [];
  for (const x of st) {
    const r = rootCauses(x.mastery);
    per.push({ id: x.id, name: x.name, root_causes: r, attendance: x.attendance });
    if (r.length) (groups[r[0]] = groups[r[0]] || []).push(x.name);
  }
  return { id: c.id, size: st.length, skill_gap_pct: gap, groups: Object.fromEntries(Object.entries(groups).sort((a, b) => b[1].length - a[1].length)), students: per };
}
function national() {
  const R = D.regions, tot = R.reduce((a, r) => a + r.students, 0), sg = {};
  for (const s of D.skills) sg[s.id] = +(R.reduce((a, r) => a + r.skills[s.id] * r.students, 0) / tot).toFixed(1);
  return { national_gap: +(R.reduce((a, r) => a + r.gap * r.students, 0) / tot).toFixed(1), students: tot, early_warnings: R.filter((r) => r.trend[2] > r.trend[0]).map((r) => ({ region_id: r.id, trend: r.trend })), skill_gap: sg, worst_regions: [...R].sort((a, b) => b.gap - a.gap).slice(0, 3).map((r) => r.id) };
}
const CLS = D.classes["7B"], CS = classSummary(CLS), ALI_ST = CLS.students[0];
const lerp = (a, b, k) => Math.round(a + (b - a) * k);
function heat(k) {
  k = Math.max(0, Math.min(1, k));
  const A = [143, 211, 255], M = [200, 163, 216], B = [255, 92, 138];
  const [p, q, kk] = k < 0.5 ? [A, M, k * 2] : [M, B, (k - 0.5) * 2];
  return `rgb(${lerp(p[0], q[0], kk)},${lerp(p[1], q[1], kk)},${lerp(p[2], q[2], kk)})`;
}
function masteryColor(v) {
  return v < D.threshold ? heat(1 - v / D.threshold * 0.5) : `rgb(${lerp(200, 127, (v - 60) / 40)},${lerp(230, 224, (v - 60) / 40)},${lerp(215, 176, (v - 60) / 40)})`;
}
let S = { tab: "home", bsbMode: "ali", mine: {}, analyzed: false, ck: "photo", photoAns: null, week: 12, tasks: null, region: "syrdarya", color: "all", answers: {}, role: "teacher", chats: { tutor: [], teacher: [], analyst: [] }, draft: "", essay: "", textRes: null, approved: false, panel: "student", subs: null, selSub: null };
let sampleFn = null, sampleState = "pending", busy = false, photoBlob = null;
const VIEWS = ["home", "work", "bsb", "check", "plan", "teacher", "student", "parent", "map", "agents"];
const VIEW_TITLES = { home: "Eduzeer", work: "Amaliy ish", bsb: "Alining BSB'si", check: "Uy vazifasi", plan: "Yillik reja", teacher: "Sinf paneli", student: "Mening natijalarim", parent: "Ota-onaga hisobot", map: "Xarita", agents: "Yordamchi" };
function route() {
  const h = (location.hash || "#home").slice(1), prev = S.tab;
  S.tab = VIEWS.includes(h) ? h : "home";
  if (prev !== S.tab) {
    scrollTo(0, 0);
    document.title = S.tab === "home" ? "Eduzeer" : tr(VIEW_TITLES[S.tab]) + " · Eduzeer";
  }
  document.querySelectorAll(".view").forEach((v) => v.classList.toggle("on", v.id === "v-" + S.tab));
  document.querySelectorAll("nav a").forEach((a) => {
    if (a.getAttribute("href") === "#" + S.tab) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}
function go(tab) {
  location.hash = tab;
  route();
  scrollTo(0, 0);
}
function toast(msg, kind) {
  const box = document.getElementById("toasts");
  if (!box || !msg) return;
  const t = document.createElement("div");
  t.className = "toast" + (kind === "err" ? " err" : "");
  t.textContent = msg;
  box.appendChild(t);
  while (box.children.length > 3) box.firstChild.remove();
  setTimeout(() => {
    t.classList.add("out");
    setTimeout(() => t.remove(), 300);
  }, kind === "err" ? 6e3 : 4e3);
}
;
"use strict";
const Checker = /* @__PURE__ */ (() => {
  function normalize(s) {
    return String(s || "").replace(/[−–—]/g, "-").replace(/[·×∙]/g, "*").replace(/÷|:/g, "/").replace(/²/g, "^2").replace(/³/g, "^3").replace(/(\d),(\d)/g, "$1.$2").replace(/\s+/g, "").toLowerCase();
  }
  function tokenize(s) {
    const out = [];
    for (let i = 0; i < s.length; ) {
      const c = s[i];
      if (/[0-9.]/.test(c)) {
        let j = i;
        while (j < s.length && /[0-9.]/.test(s[j])) j++;
        out.push({ t: "num", v: parseFloat(s.slice(i, j)) });
        i = j;
      } else if (/[a-z]/.test(c)) {
        out.push({ t: "var", v: c });
        i++;
      } else if ("+-*/^()".includes(c)) {
        out.push({ t: c });
        i++;
      } else throw new Error("bad char " + c);
    }
    const res = [];
    out.forEach((tok, k) => {
      const prev = res[res.length - 1];
      const ends = prev && (prev.t === "num" || prev.t === "var" || prev.t === ")");
      const starts = tok.t === "num" || tok.t === "var" || tok.t === "(";
      if (k > 0 && ends && starts) res.push({ t: "*" });
      res.push(tok);
    });
    return res;
  }
  function parse(s) {
    const toks = tokenize(s);
    let i = 0;
    const peek = () => toks[i], take = (t) => toks[i] && toks[i].t === t ? toks[i++] : null;
    function expr() {
      let f2 = term();
      for (; ; ) {
        if (take("+")) {
          const a = f2, b = term();
          f2 = (e) => a(e) + b(e);
        } else if (take("-")) {
          const a = f2, b = term();
          f2 = (e) => a(e) - b(e);
        } else return f2;
      }
    }
    function term() {
      let f2 = unary();
      for (; ; ) {
        if (take("*")) {
          const a = f2, b = unary();
          f2 = (e) => a(e) * b(e);
        } else if (take("/")) {
          const a = f2, b = unary();
          f2 = (e) => a(e) / b(e);
        } else return f2;
      }
    }
    function unary() {
      if (take("-")) {
        const a = unary();
        return (e) => -a(e);
      }
      if (take("+")) return unary();
      return power();
    }
    function power() {
      const base = atom();
      if (take("^")) {
        const ex = unary();
        return (e) => Math.pow(base(e), ex(e));
      }
      return base;
    }
    function atom() {
      const t = peek();
      if (!t) throw new Error("unexpected end");
      if (t.t === "num") {
        i++;
        return () => t.v;
      }
      if (t.t === "var") {
        i++;
        return (e) => e[t.v];
      }
      if (take("(")) {
        const f2 = expr();
        if (!take(")")) throw new Error("missing )");
        return f2;
      }
      throw new Error("unexpected " + t.t);
    }
    const f = expr();
    if (i !== toks.length) throw new Error("extra input");
    return f;
  }
  function valuePart(s) {
    const m = /^([a-z])=(.+)$/.exec(s);
    return m ? m[2] : s;
  }
  const POINTS = [{ x: 1.7, y: -2.3, a: 0.9, b: 1.3 }, { x: -0.6, y: 3.1, a: -1.4, b: 0.7 }, { x: 2.9, y: 0.4, a: 2.2, b: -1.9 }];
  function same(student, expected) {
    try {
      const s = valuePart(normalize(student)), e = valuePart(normalize(expected));
      if (!s) return false;
      const fs = parse(s), fe = parse(e);
      return POINTS.every((p) => {
        const a = fs(p), b = fe(p);
        return Number.isFinite(a) && Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b));
      });
    } catch (err) {
      return false;
    }
  }
  function checkAnswers(tasks, answers, known) {
    const problems = tasks.map((t) => {
      const typed = String(answers[t.n] || "").trim();
      const solution = known[t.n] && known[t.n].err.solution;
      if (typed && same(typed, t.a)) return { n: t.n, correct: true, student_answer: typed, error_step: null, error_type: null, explanation: null, hint: null, solution, prerequisite: null };
      const k = known[t.n] && known[t.n].err;
      if (!typed) return { n: t.n, correct: false, student_answer: null, error_step: null, error_type: "Javob yozilmagan", explanation: "Bu misolga javob yozilmagan.", hint: k ? k.hint : null, solution, prerequisite: null };
      if (k && same(typed, k.student_answer)) return { n: t.n, correct: false, student_answer: typed, error_step: k.error_step, error_type: k.error_type, explanation: k.explanation, hint: k.hint, solution, prerequisite: k.prerequisite };
      return { n: t.n, correct: false, student_answer: typed, error_step: typed, error_type: "Javob noto'g'ri", explanation: "Javobingiz to'g'ri javobga teng chiqmadi. Yechimni bosqichma-bosqich qayta tekshirib chiqing.", hint: k ? k.hint : null, solution, prerequisite: k ? k.prerequisite : null };
    });
    const ok = problems.filter((p) => p.correct).length;
    const pre = [...new Set(problems.map((p) => p.prerequisite).filter(Boolean))];
    const summary = ok === problems.length ? `Barakalla! ${problems.length} ta misolning hammasi to'g'ri.` : `${problems.length} ta misoldan ${ok} tasi to'g'ri.${pre.length ? " Takrorlab oling: " + pre.join("; ") + "." : ""}`;
    return { problems, summary };
  }
  return { normalize, same, checkAnswers };
})();
if (typeof module !== "undefined") module.exports = Checker;
;
"use strict";
const API = { user: null, available: /^https?:$/.test(location.protocol) };
const USER_KEY = "eduzeer.user";
function rememberUser() {
  try {
    if (API.user) localStorage.setItem(USER_KEY, JSON.stringify(API.user));
    else localStorage.removeItem(USER_KEY);
  } catch (e) {
  }
}
async function api(path, { method = "GET", body } = {}) {
  const r = await fetch("/api/" + path, {
    method,
    credentials: "same-origin",
    headers: { "content-type": "application/json" },
    body: body === void 0 ? void 0 : JSON.stringify(body)
  });
  const d = await r.json().catch(() => ({}));
  if (r.status === 401 && API.user && path !== "login" && path !== "password") {
    API.user = null;
    rememberUser();
    afterAuthChange();
  }
  if (!r.ok) {
    const e = new Error(d.error || "Server javob bermadi");
    e.status = r.status;
    throw e;
  }
  return d;
}
async function signIn(username, password) {
  const d = await api("login", { method: "POST", body: { username, password } });
  API.user = d.user;
  rememberUser();
  await afterAuthChange();
}
async function signOut() {
  try {
    await api("logout", { method: "POST" });
  } catch (e) {
  }
  API.user = null;
  rememberUser();
  S.subs = JSON.parse(JSON.stringify(SEED_SUBS));
  afterAuthChange();
}
const signedIn = (role) => !!API.user && (!role || API.user.role === role);
function toSub(item) {
  const d = new Date(item.createdAt);
  return {
    id: item.id,
    server: true,
    mine: !!API.user && item.owner === API.user.username,
    student: item.studentName,
    time: String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"),
    result: item.result,
    approved: item.approved,
    comment: item.comment,
    open: item.open,
    checkedBy: item.checkedBy,
    photo: item.hasPhoto ? "/api/photos/" + encodeURIComponent(item.id) : null
  };
}
async function syncSubs() {
  if (!API.user) return;
  try {
    const { items } = await api("submissions");
    const server = items.map(toSub);
    const demo = API.user.role === "teacher" ? (S.subs || []).filter((s) => s.demo) : [];
    S.subs = server.concat(demo.length ? demo : API.user.role === "teacher" ? JSON.parse(JSON.stringify(SEED_SUBS)) : []);
    const sel = S.subs.find((x) => x.id === S.selSub);
    if (server.length && (!sel || sel.demo)) S.selSub = server[0].id;
    renderWork();
  } catch (e) {
    console.warn("sync failed", e);
  }
}
async function saveSubmission(result, { studentName, checkedBy, proof, answers, photoBlob: photoBlob2 }) {
  const _a2 = result, { proof: _ignored } = _a2, plain = __objRest(_a2, ["proof"]);
  const photo = photoBlob2 ? { mime: photoBlob2.type || "image/jpeg", data: await blobToB64(photoBlob2) } : void 0;
  const { item } = await api("submissions", { method: "POST", body: { result: plain, studentName, checkedBy, proof, answers, photo } });
  await syncSubs();
  return item;
}
async function updateSubmission(id, fields) {
  try {
    await api("submissions/" + encodeURIComponent(id), { method: "PATCH", body: fields });
  } catch (e) {
    $("wtNote").textContent = "O'zgarish saqlanmadi: " + e.message;
  }
}
function renderAuth() {
  $("authBtn").hidden = !API.available;
  $("authBtn").textContent = API.user ? `${API.user.name} · Chiqish` : "Kirish";
  $("authBtn").setAttribute("aria-label", API.user ? "Tizimdan chiqish" : "Tizimga kirish");
  $("pwBtn").hidden = !API.user;
  document.querySelectorAll("[data-panel]").forEach((b) => {
    b.hidden = !!API.user && b.dataset.panel !== API.user.role;
  });
  $("sim").textContent = API.user ? API.user.role === "teacher" ? "Ustoz, 7B sinf" : "O'quvchi, 7B sinf" : "Demo versiya";
}
async function afterAuthChange() {
  renderAuth();
  if (typeof renderTelegram === "function") renderTelegram();
  if (API.user) {
    setPanel(API.user.role);
    await syncSubs();
  } else renderWork();
}
function openDlg(id, focusId) {
  const dlg = $(id);
  dlg.querySelector("form").reset();
  dlg.querySelector(".err").textContent = "";
  if (dlg.showModal) dlg.showModal();
  else dlg.setAttribute("open", "");
  $(focusId).focus();
}
function closeDlg(id) {
  const dlg = $(id);
  if (dlg.close) dlg.close();
  else dlg.removeAttribute("open");
}
async function initAuth() {
  try {
    API.user = JSON.parse(localStorage.getItem(USER_KEY) || "null");
  } catch (e) {
    API.user = null;
  }
  renderAuth();
  $("authBtn").onclick = () => {
    if (API.user) signOut();
    else openDlg("loginDlg", "loginUser");
  };
  $("pwBtn").onclick = () => openDlg("pwDlg", "pwOld");
  $("loginCancel").onclick = () => closeDlg("loginDlg");
  $("pwCancel").onclick = () => closeDlg("pwDlg");
  document.querySelectorAll("[data-demo]").forEach((b) => b.onclick = () => {
    const [u, p] = b.dataset.demo.split(":");
    $("loginUser").value = u;
    $("loginPass").value = p;
  });
  $("loginForm").onsubmit = async (e) => {
    e.preventDefault();
    const go2 = $("loginGo");
    go2.disabled = true;
    $("loginErr").textContent = "";
    try {
      await signIn($("loginUser").value, $("loginPass").value);
      closeDlg("loginDlg");
    } catch (err) {
      $("loginErr").textContent = err.status === 404 ? "Kirish faqat sayt serverda ochilganda ishlaydi (netlify dev yoki onlayn)." : err.message;
    }
    go2.disabled = false;
  };
  $("pwForm").onsubmit = async (e) => {
    e.preventDefault();
    if ($("pwNew").value !== $("pwNew2").value) {
      $("pwErr").textContent = "Yangi parollar bir xil emas";
      return;
    }
    try {
      await api("password", { method: "POST", body: { oldPassword: $("pwOld").value, newPassword: $("pwNew").value } });
      closeDlg("pwDlg");
      $("sim").textContent = "Parol o'zgartirildi";
    } catch (err) {
      $("pwErr").textContent = err.message;
    }
  };
  if (!API.available) return;
  try {
    const d = await (await fetch("/api/login")).json();
    $("demoBox").hidden = !d.demo;
  } catch (e) {
    $("demoBox").hidden = true;
  }
  try {
    const d = await api("me");
    API.user = d.user;
  } catch (e) {
    API.user = null;
  }
  rememberUser();
  await afterAuthChange();
}
;
"use strict";
const Export = /* @__PURE__ */ (() => {
  function gradeOf(correct, total) {
    const p = total ? 100 * correct / total : 0;
    return p >= 86 ? 5 : p >= 71 ? 4 : p >= 56 ? 3 : 2;
  }
  function cell(v) {
    let s = v == null ? "" : String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return /[";\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  const KIND = { ai: "AI", manual: "qo'lda", typed: "yozma javob" };
  function toCsv(subs, { topic = "", date = /* @__PURE__ */ new Date() } = {}) {
    const day = date.toISOString().slice(0, 10);
    const rows = [["O'quvchi", "Sana", "Mavzu", "To'g'ri", "Jami", "Baho (5 ballik)", "Qanday tekshirildi", "Ustoz tasdiqladi", "Ustoz izohi"]];
    subs.forEach((s) => {
      const ok = s.result.problems.filter((p) => p.correct).length, all = s.result.problems.length;
      rows.push([s.student, day, topic, ok, all, gradeOf(ok, all), KIND[s.checkedBy] || "", s.approved ? "ha" : "yo'q", s.comment || ""]);
    });
    return "\uFEFF" + rows.map((r) => r.map(cell).join(";")).join("\r\n") + "\r\n";
  }
  return { gradeOf, cell, toCsv };
})();
function downloadClassCsv() {
  const real = (S.subs || []).filter((s) => !s.demo);
  const list = real.length ? real : S.subs || [];
  const csv = Export.toCsv(list, { topic: WORK.title });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  a.download = `7B_amaliy_ish_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1e3);
  $("wtNote").textContent = `${list.length} ta o'quvchi natijasi yuklab olindi${real.length ? "" : " (hozircha namuna ishlar)"}. Faylni Excel'da ochib, baholarni eMaktab jurnaliga ko'chiring.`;
}
if (typeof module !== "undefined") module.exports = Export;
;
"use strict";
const TG = { enabled: false, bot: null };
async function loadTelegram() {
  if (!API.available) return renderTelegram();
  try {
    Object.assign(TG, await (await fetch("/api/telegram/status")).json());
  } catch (e) {
    TG.enabled = false;
  }
  renderTelegram();
}
function renderTelegram() {
  const student = signedIn("student"), teacher = signedIn("teacher");
  $("tgLinkBtn").hidden = !(TG.enabled && TG.bot && student);
  $("wtTgSend").hidden = !(TG.enabled && TG.bot && teacher);
  $("wtTgSetup").hidden = !(TG.enabled && !TG.bot && teacher);
  $("tgInfo").textContent = !TG.enabled ? "Telegram bot hali sozlanmagan. Hozircha chapda namuna ko'rsatilgan." : !TG.bot ? 'Ustoz botni bir marta ulashi kerak (Amaliy ish sahifasida "Telegram botni ulash").' : student ? `Havolani ota-onangizga yuboring. U @${TG.bot} botida Start'ni bossa, hisobotlar unga keladi. Havola 24 soat va bir marta ishlaydi.` : `Bot: @${TG.bot}. Havolani olish uchun o'quvchi sifatida tizimga kiring.`;
}
async function telegramLink() {
  try {
    const d = await api("telegram/link", { method: "POST", body: {} });
    $("tgOpen").href = d.url;
    $("tgOpen").hidden = false;
    $("tgInfo").textContent = `Havola tayyor (${d.hours} soat amal qiladi): ${d.url}`;
  } catch (e) {
    $("tgInfo").textContent = e.message;
  }
}
async function telegramSetup() {
  try {
    const d = await api("telegram/setup", { method: "POST", body: {} });
    TG.bot = d.bot;
    $("wtNote").textContent = `Telegram bot ulandi: @${d.bot}.`;
    renderTelegram();
  } catch (e) {
    $("wtNote").textContent = e.message;
  }
}
async function telegramSend() {
  try {
    const d = await api("telegram/send", { method: "POST", body: {} });
    $("wtNote").textContent = d.parents ? `Hisobot ${d.sent} ta ota-onaga yuborildi.` : "Hali hech bir ota-ona botga ulanmagan.";
  } catch (e) {
    $("wtNote").textContent = e.message;
  }
}
;
"use strict";
function renderHome() {
  $("heroQs").innerHTML = BSB.slice(0, 7).map((q, i) => `<div class="ln">${i + 1}. ${esc(q.q)}</div>`).join("") + `<div class="ln">…</div><div class="ln">20. ${esc(BSB[19].q)}</div>`;
  $("heroAns").innerHTML = BSB.slice(0, 10).map((q, i) => {
    const ok = ALI[i] === q.k;
    return `<div class="ln ${ok ? "ok" : "bad"}">${i + 1}. ${ALI[i]} ${ok ? "✓" : "✗"}</div>`;
  }).join("") + `<div class="ln">…</div>`;
  const feats = [["work", "Amaliy ish", "Daftarni rasmga oling va qaysi qatorda adashganini ko'ring", "var(--pink)", "✎"], ["bsb", "Alining BSB'si", "12 ta to'g'ri javobdan ko'ra 8 ta xato ko'proq gapiradi", "var(--pink)", "12"], ["check", "Uy vazifasi", "Ko'chirilganmi, AI yozganmi, shuni tekshiradi", "var(--purple)", "✓"], ["plan", "Yillik reja", "Vazifalar faqat o'tilgan mavzulardan", "var(--blue)", "0"], ["teacher", "Ustoz paneli", "Sinfda kim nimada qiynalayotgani", "var(--purple)", "7B"], ["student", "O'quvchi", "O'z xatolari va o'sishi", "var(--green)", "↑"], ["parent", "Ota-ona", "Har hafta Telegram'da qisqa xabar", "var(--green)", "✉"], ["map", "Xarita", "Sinfdan butun respublikagacha", "var(--pink)", "14"], ["agents", "Yordamchi", "O'quvchiga, ustozga va vazirlikka", "var(--cyan)", "?"]];
  $("featGrid").innerHTML = feats.map(([h, t, d, c, i]) => `<a class="card feat" href="#${h}"><span class="ico" style="background:${c}">${esc(i)}</span><h3>${esc(t)}</h3><span class="muted">${esc(d)}</span></a>`).join("");
}
;
"use strict";
function bsbAnswers() {
  return S.bsbMode === "ali" ? [...ALI] : BSB.map((_, i) => S.mine[i] || null);
}
function renderBSB() {
  $("modeAli").setAttribute("aria-pressed", S.bsbMode === "ali");
  $("modeMe").setAttribute("aria-pressed", S.bsbMode === "me");
  $("qlist").innerHTML = BSB.map((q) => `<li><b>${esc(q.q)}</b><br>${q.o.map((o, j) => `<span class="opt">${L[j]}) ${esc(o)}</span>`).join("")}</li>`).join("");
  const ans = bsbAnswers(), me = S.bsbMode === "me";
  $("ansTitle").textContent = me ? "2-varaq: Mening javoblarim" : "2-varaq: Alining javoblari, 7B";
  $("ansgrid").innerHTML = BSB.map((q, i) => {
    const a = ans[i], has = a != null, ok = a === q.k, cls = !has ? "" : ok ? "v" : "x";
    const bub = me ? L.split("").map((l) => `<button type="button" data-q="${i}" data-l="${l}" class="${a === l ? "on" : ""}" aria-label="${i + 1}-savol ${l}">${l}</button>`).join("") : L.split("").map((l) => `<i class="${a === l ? "on" : ""}">${l}</i>`).join("");
    const mark = me && !S.analyzed ? "" : has ? ok ? "✓" : "✗" : "—";
    return `<div class="ans ${me && !S.analyzed ? "" : cls}"><span class="n">${i + 1}</span>${bub}<span class="m">${mark}</span></div>`;
  }).join("");
  $("ansgrid").querySelectorAll("button[data-q]").forEach((b) => b.onclick = () => {
    S.mine = __spreadProps(__spreadValues({}, S.mine), { [b.dataset.q]: b.dataset.l });
    S.analyzed = false;
    renderBSB();
  });
  const correct = ans.filter((a, i) => a === BSB[i].k).length, answered = ans.filter((a) => a).length;
  $("score").textContent = me && !S.analyzed ? `${answered}/20` : `${correct}/20`;
  const wrongN = 20 - correct;
  $("analyze").textContent = me && !S.analyzed ? "Tekshirish va tahlil" : `${wrongN} ta xatoni tahlil qilish`;
  $("analyze").disabled = me && answered < 20;
  $("analysis").classList.toggle("on", S.analyzed);
  if (S.analyzed) renderAnalysis(ans);
}
function renderAnalysis(ans) {
  const wrong = BSB.map((q, i) => __spreadProps(__spreadValues({}, q), { n: i + 1, a: ans[i] })).filter((q) => q.a !== q.k);
  const correct = 20 - wrong.length, me = S.bsbMode === "me";
  $("anTitle").textContent = wrong.length ? `${correct} emas, ${wrong.length} muhim` : "Xato yo'q!";
  const g = {};
  wrong.forEach((q) => (g[q.cat] = g[q.cat] || []).push(q.n));
  const ent = Object.entries(g).sort((a, b) => b[1].length - a[1].length);
  $("groups").innerHTML = ent.map(([c, ns]) => {
    const [nm, bg, k] = CAT[c];
    return `<div class="grp" style="--c:${bg};--k:${k}"><b class="n">${ns.length}</b><div><b style="font-size:19px">${esc(nm)}</b><br><span class="muted small">${ns.join(", ")}-savol${ns.length > 1 ? "lar" : ""}</span></div></div>`;
  }).join("") || `<p>Barcha javoblar to'g'ri.</p>`;
  $("anLine").textContent = ent.length && ent[0][1].length > 1 ? `${wrong.length} ta xatodan ${ent[0][1].length} tasining sababi bitta: ${CAT[ent[0][0]][0].toLowerCase()}.` : "";
  let chain;
  if (!me) {
    const root = rootCauses(ALI_ST.mastery)[0];
    chain = [["7-sinf", "Kasrli tenglamalar", "Xato", ""], ["6-sinf", sn("fraction_ops"), "Xato", ""], ["5-sinf", sn(root), "ILDIZ SABAB", "root"], ["5-sinf", sn("division"), "O'zlashtirilgan", "ok"]];
  } else {
    const wskills = new Set(wrong.map((q) => q.skill));
    const m = {};
    D.skills.forEach((s) => m[s.id] = wskills.has(s.id) ? 30 : 80);
    const roots = rootCauses(m);
    chain = roots.length ? [...[...anc(roots[0])].slice(0, 0)].concat([]) : [];
    if (roots.length) {
      const r = roots[0];
      const above = [...desc(r)].filter((x) => wskills.has(x)).slice(0, 2);
      chain = above.map((x) => [`${SK[x].grade}-sinf`, sn(x), "Xato", ""]).concat([[`${SK[r].grade}-sinf`, sn(r), "TAXMINIY ILDIZ", "root"]]);
    }
  }
  $("chain").innerHTML = chain.length ? chain.map(([g2, n, st, cls]) => `<div class="ch ${cls}"><div><small>${esc(g2)}</small><b>${esc(n)}</b></div><b style="font-size:13px">${esc(st)}</b></div>`).join("") + (me ? `<p class="muted small">Ildizni aniqlashtirish uchun <a href="#student">moslashuvchan diagnostikadan</a> o'ting.</p>` : "") : `<p class="muted">Bo'shliq topilmadi.</p>`;
  $("actions").innerHTML = me ? `Sizga zaif mavzu bo'yicha 10 daqiqalik mashq · o'qituvchiga guruh tavsiyasi · ota-onaga hisobot` : `<b>Ali:</b> 10 daqiqalik kasr mashqi (AI ustoz) · <b>O'qituvchi:</b> shu bo'shliqli ${CS.groups.fractions_basic ? CS.groups.fractions_basic.length : 8} o'quvchidan guruh · <b>Ota-ona:</b> Telegram hisobot`;
  const skillId = "fraction_ops", reg = D.regions.find((r) => r.id === "syrdarya"), nat = national();
  const lv = [["7B sinfi (Ali)", CS.skill_gap_pct[skillId], "var(--purple)"], ["Guliston shahri", 57, "var(--blue)"], ["Sirdaryo viloyati", Math.round(reg.skills[skillId]), "var(--pink)"], ["Respublika", Math.round(nat.skill_gap[skillId]), "var(--ink)"]];
  $("zoom").innerHTML = lv.map(([n, v, c]) => `<div class="hbar" style="--c:${c}"><b style="color:var(--ink);font-size:16px">${esc(n)}</b><span class="t"><i style="width:${v}%"></i></span><b>${v}%</b></div>`).join("");
}
;
"use strict";
function setCk(m) {
  S.ck = m;
  $("ckPhoto").setAttribute("aria-pressed", m === "photo");
  $("ckText").setAttribute("aria-pressed", m === "text");
  $("ckPhotoPane").hidden = m !== "photo";
  $("ckTextPane").hidden = m !== "text";
}
function renderPhotoRes() {
  const box = $("photoRes");
  const a = S.photoAns;
  if (!a) {
    box.innerHTML = `<h3>Natija</h3><p class="muted">Natija shu yerda chiqadi.</p>`;
    return;
  }
  const rows = BSB.map((q, i) => ({ n: i + 1, a: a.answers[i], ok: a.answers[i] === q.k, q }));
  const correct = rows.filter((r) => r.ok).length, wrong = rows.filter((r) => !r.ok);
  const g = {};
  wrong.forEach((r) => (g[r.q.cat] = g[r.q.cat] || []).push(r.n));
  box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><h3>Natija: ${esc(a.name || "O'quvchi")}</h3><span class="ring" style="width:76px;height:76px;font-size:30px">${correct}/20</span></div>
   <div>${Object.entries(g).sort((x, y) => y[1].length - x[1].length).map(([c, ns]) => `<span class="tag" style="--c:${CAT[c][2]};margin:0 6px 6px 0">${esc(CAT[c][0])}: ${ns.length}</span>`).join("")}</div>
   <div class="scroll"><table class="res-t"><thead><tr><th>#</th><th>Javob</th><th>To'g'ri</th><th>Mavzu</th><th></th></tr></thead><tbody>${rows.map((r) => `<tr><td>${r.n}</td><td>${esc(r.a || "—")}</td><td>${r.q.k}</td><td>${esc(sn(r.q.skill))}</td><td style="font-weight:800;color:${r.ok ? "#0E8A62" : "var(--pink)"}">${r.ok ? "✓" : "✗"}</td></tr>`).join("")}</tbody></table></div>
   ${a.note ? `<p class="note">${esc(a.note)}</p>` : ""}
   <div class="approve"><button class="btn" id="approveBtn">${S.approved ? "Tasdiqlandi ✓" : "O'qituvchi sifatida tasdiqlash"}</button><span class="muted small">${S.approved ? "Baho saqlandi. Keyinchalik u eMaktab'ga o'zi tushadi." : "Eduzeer taklif qiladi, qarorni ustoz qiladi."}</span></div>`;
  $("approveBtn").onclick = () => {
    S.approved = !S.approved;
    renderPhotoRes();
  };
}
async function readPhoto() {
  if (!photoBlob) return;
  if (!sampleFn) {
    $("photoNote").textContent = "Avtomatik tekshiruv hozir ishlamayapti. Namunani ko'rib turing.";
    return;
  }
  $("readPhoto").disabled = true;
  $("readPhoto").textContent = "O'qilmoqda…";
  try {
    const prompt = `This is a photo of a student's answer sheet for a 20-question multiple-choice test (options A, B, C, D). Read which option the student marked or wrote for each question 1-20. If a question is unanswered or unreadable, use null. Also read the student's name if written. Reply ONLY with JSON: {"name": string|null, "answers": [20 items, each "A"|"B"|"C"|"D"|null], "note": short Uzbek note about readability or null}`;
    const v = await sampleFn.json(prompt, { images: [photoBlob], modelTier: "default" });
    const arr = Array.isArray(v == null ? void 0 : v.answers) ? v.answers.slice(0, 20).map((x) => typeof x === "string" && /^[ABCD]$/i.test(x.trim()) ? x.trim().toUpperCase() : null) : [];
    while (arr.length < 20) arr.push(null);
    S.photoAns = { name: typeof (v == null ? void 0 : v.name) === "string" ? v.name.slice(0, 60) : null, answers: arr, note: typeof (v == null ? void 0 : v.note) === "string" ? v.note.slice(0, 240) : null };
    S.approved = false;
    renderPhotoRes();
  } catch (e) {
    $("photoNote").textContent = e && e.code === "rate_limited" ? "Hozir so'rov ko'p. Birozdan keyin yana urinib ko'ring." : "Rasmni o'qib bo'lmadi. Aniqroq rasm yuklang yoki namunadan foydalaning.";
  }
  $("readPhoto").disabled = false;
  $("readPhoto").textContent = "AI bilan tekshirish";
}
const words = (t) => t.toLowerCase().replace(/[^a-z'ʻʼ‘’\u0400-\u04ff0-9\s]/gi, " ").split(/\s+/).filter(Boolean);
function shingles(t, k = 3) {
  const w = words(t), s = /* @__PURE__ */ new Set();
  for (let i = 0; i + k <= w.length; i++) s.add(w.slice(i, i + k).join(" "));
  return s;
}
function jacc(a, b) {
  if (!a.size || !b.size) return 0;
  let n = 0;
  a.forEach((x) => {
    if (b.has(x)) n++;
  });
  return n / Math.min(a.size, b.size);
}
function renderTextRes() {
  const r = S.textRes, box = $("textRes");
  if (!r) {
    box.innerHTML = `<h3>Natija</h3><p class="muted">Natija shu yerda chiqadi.</p>`;
    return;
  }
  const simC = r.sim >= 50 ? "var(--pink)" : r.sim >= 25 ? "var(--amber)" : "var(--green)";
  const ai = r.ai;
  box.innerHTML = `<h3>Natija</h3>
   <div><b>Sinfdoshlar ishiga o'xshashlik: ${r.sim}%</b> ${r.simWho ? `<span class="muted">(eng yaqini: ${esc(r.simWho)})</span>` : ""}<div class="meter" style="--c:${simC};margin-top:6px"><i style="width:${r.sim}%"></i></div></div>
   ${ai ? `<div><b>AI yozgan bo'lishi ehtimoli (taxminiy): ${ai.p}%</b><div class="meter" style="--c:var(--purple);margin-top:6px"><i style="width:${ai.p}%"></i></div>${ai.signals.length ? `<ul class="small" style="margin:8px 0 0;padding-left:18px">${ai.signals.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}</div>
   ${ai.spell.length ? `<div><b>Imlo xatolari</b><div class="small" style="margin-top:4px">${ai.spell.map((s) => `<span class="tag" style="--c:var(--pink);margin:0 6px 6px 0">${esc(s.wrong)} → ${esc(s.right)}</span>`).join("")}</div></div>` : ""}
   ${ai.feedback ? `<div class="card tint"><b>O'quvchiga fikr-mulohaza</b><p style="margin:6px 0 0">${esc(ai.feedback)}</p></div>` : ""}` : `<p class="note">${esc(r.aiNote || "AI tekshiruvi hozir ishlamayapti. O'xshashlik baribir hisoblandi.")}</p>`}
   <div class="approve"><button class="btn" id="approveText">${S.approved ? "Tasdiqlandi ✓" : "O'qituvchi sifatida tasdiqlash"}</button><span class="muted small">Yakuniy qaror o'qituvchida.</span></div>`;
  $("approveText").onclick = () => {
    S.approved = !S.approved;
    renderTextRes();
  };
}
async function checkText() {
  const t = $("essay").value.trim();
  if (!t) return;
  const sh = shingles(t);
  let best = 0, who = "";
  CORPUS.forEach(([n, x]) => {
    const j = jacc(sh, shingles(x));
    if (j > best) {
      best = j;
      who = n;
    }
  });
  S.textRes = { sim: Math.round(best * 100), simWho: best > 0.05 ? who : "", ai: null };
  S.approved = false;
  renderTextRes();
  if (!sampleFn) return;
  $("checkText").disabled = true;
  $("checkText").textContent = "AI tekshirmoqda…";
  try {
    const v = await sampleFn.json(`You check a 7th-grade student's Uzbek (Latin) essay. Estimate how likely it was written by AI (0-100) based on style: unusually polished vocabulary for a 7th grader, generic abstract phrases, uniform sentence structure. Be cautious; this is only a hint for the teacher. List up to 3 short signals in ${LANG === "ru" ? "Russian" : "Uzbek"}. List up to 5 spelling mistakes as {wrong,right}. Give 2 sentences of kind feedback in ${LANG === "ru" ? "Russian" : "Uzbek"} for the student. Reply ONLY JSON: {"ai_probability": number, "signals": [string], "spelling": [{"wrong": string, "right": string}], "feedback": string}

ESSAY:
${t.slice(0, 3e3)}`, { modelTier: "default" });
    const p = Math.max(0, Math.min(100, Math.round(Number(v == null ? void 0 : v.ai_probability) || 0)));
    S.textRes.ai = { p, signals: (Array.isArray(v == null ? void 0 : v.signals) ? v.signals : []).slice(0, 3).map(String), spell: (Array.isArray(v == null ? void 0 : v.spelling) ? v.spelling : []).slice(0, 5).filter((s) => s && s.wrong).map((s) => ({ wrong: String(s.wrong), right: String(s.right || "") })), feedback: typeof (v == null ? void 0 : v.feedback) === "string" ? v.feedback.slice(0, 500) : "" };
  } catch (e) {
    S.textRes.aiNote = "AI tekshiruvi hozir ishlamadi, lekin o'xshashlik natijasi tayyor.";
  }
  $("checkText").disabled = false;
  $("checkText").textContent = "Tekshirish";
  renderTextRes();
}
;
"use strict";
function renderPlan() {
  $("week").value = S.week;
  $("weekLbl").textContent = `${S.week}-hafta: ${PLAN[S.week - 1][0]}`;
  $("weeks").innerHTML = PLAN.map(([t, sk, b], i) => {
    const w = i + 1, cls = w > S.week ? "future" : w === S.week ? "now" : "";
    return `<div class="wk ${cls}"><b>${w}</b><span>${esc(t)}</span>${b ? `<span class="badge" style="--c:${b.startsWith("Ch") ? "var(--pink)" : "var(--purple)"}">${b}</span>` : `<span class="muted small">${w > S.week ? "hali o'tilmagan" : "o'tildi"}</span>`}</div>`;
  }).join("");
  $("planInfo").textContent = `AI faqat o'tilgan ${S.week} ta mavzudan foydalanadi. Qolgan ${16 - S.week} ta mavzu ishlatilmaydi.`;
  const T = S.tasks;
  $("tasks").innerHTML = T ? T.map((x, i) => `<div class="task"><small>${esc(x.t)}</small><div><b>${i + 1}.</b> ${esc(x.q)}</div><details><summary class="muted small">Javob</summary>${esc(x.a)}</details></div>`).join("") + (S.tasksNote ? `<p class="note">${esc(S.tasksNote)}</p>` : "") : "";
}
async function genTasks() {
  const covered = PLAN.slice(0, S.week).map((p) => p[0]).filter((t, i, a) => a.indexOf(t) === i);
  if (!sampleFn) {
    S.tasks = SAMPLE_TASKS.filter((x) => covered.includes(x.t));
    S.tasksNote = "Namuna topshiriqlar (AI mavjud emas). Avtomatik rejimda har safar yangi topshiriqlar tuziladi.";
    if (!S.tasks.length) S.tasks = SAMPLE_TASKS.slice(0, 1);
    renderPlan();
    return;
  }
  $("genTasks").disabled = true;
  $("genTasks").textContent = "Tuzilmoqda…";
  try {
    const v = await sampleFn.json(`Create 5 homework tasks for 7th-grade algebra in ${LANG === "ru" ? "Russian" : "Uzbek (Latin script)"}. Use ONLY these topics the class has already covered (teacher's annual plan): ${covered.join("; ")}. Prefer the most recent topics: ${covered.slice(-3).join("; ")}. Never use later topics. Reply ONLY JSON: {"tasks":[{"q": string, "a": short answer, "t": topic name exactly from the list}]}`, { modelTier: "default" });
    const tasks = (Array.isArray(v == null ? void 0 : v.tasks) ? v.tasks : []).slice(0, 5).map((x) => ({ q: String((x == null ? void 0 : x.q) || ""), a: String((x == null ? void 0 : x.a) || ""), t: covered.includes(String(x == null ? void 0 : x.t)) ? String(x.t) : covered[covered.length - 1] })).filter((x) => x.q);
    S.tasks = tasks.length ? tasks : SAMPLE_TASKS;
    S.tasksNote = "";
  } catch (e) {
    S.tasks = SAMPLE_TASKS.filter((x) => covered.includes(x.t));
    S.tasksNote = "Javob kelmadi, shuning uchun namuna topshiriqlar ko'rsatildi.";
  }
  $("genTasks").disabled = false;
  $("genTasks").textContent = "AI bilan 5 ta topshiriq tuzish";
  renderPlan();
}
;
"use strict";
function renderTeacher() {
  const g = Object.entries(CS.groups);
  $("tTitle").textContent = `7B sinfida ${g[0][1].length} nafar o'quvchining asosiy bo'shlig'i bitta: ${sn(g[0][0])}`;
  $("warmup").textContent = `Kechagi BSB tahlili: sinfning ${CS.skill_gap_pct.fraction_ops}% kasrlarni qo'shishda xato qildi. Darsni 5 daqiqalik mashq bilan boshlang: 1/4 + 2/3, 5/6 − 1/4, 2/5 + 3/10 (umumiy maxrajga keltirish).`;
  $("tGroups").innerHTML = g.map(([sid, names]) => `<div class="group"><b class="n">${names.length}</b><h3>${esc(sn(sid))}</h3><span class="muted small">${esc(names.join(", "))}</span><button class="btn ghost small" data-set="${sid}">AI bilan mashq tuzish</button></div>`).join("");
  $("tGroups").querySelectorAll("[data-set]").forEach((b) => b.onclick = () => startChat("teacher", `"${sn(b.dataset.set)}" guruhi uchun osondan qiyinga 6 ta topshiriq tuzing, javoblari bilan.`));
  if ($("thr")) $("thr").textContent = D.threshold;
  $("heat").innerHTML = `<thead><tr><th></th>${D.skills.map((s) => `<th class="sk">${esc(sn(s.id))}</th>`).join("")}<th style="text-align:left;padding-left:10px;vertical-align:bottom">Asosiy bo'shliq</th></tr></thead><tbody>` + CLS.students.map((st, i) => `<tr><td class="n">${esc(st.name)}</td>${D.skills.map((s) => `<td class="c" style="background:${masteryColor(st.mastery[s.id])}" title="${esc(sn(s.id))}: ${st.mastery[s.id]}">${st.mastery[s.id]}</td>`).join("")}<td class="r"${CS.students[i].root_causes.length ? "" : ' style="color:var(--soft);font-weight:400"'}>${esc(CS.students[i].root_causes.map(sn).join(", ") || "Yo'q")}</td></tr>`).join("") + "</tbody>";
  $("classBars").innerHTML = Object.entries(CS.skill_gap_pct).sort((a, b) => b[1] - a[1]).map(([id, v]) => `<div class="bar-r"><span>${esc(sn(id))}</span><span class="t"><i class="${v >= 40 ? "hot" : ""}" style="width:${v}%"></i></span><b>${v}%</b></div>`).join("");
}
;
"use strict";
function renderStudent() {
  const pts = [38, 42, 40, 55, 63, 71], svg = $("prog"), W = 560, H = 240, px = (i) => 50 + i * 96, py = (v) => H - 34 - v / 100 * (H - 60);
  svg.innerHTML = [0, 50, 100].map((v) => `<line x1="40" x2="${W - 10}" y1="${py(v)}" y2="${py(v)}" stroke="currentColor" opacity=".12"/><text x="8" y="${py(v) + 4}" font-size="12" fill="currentColor" opacity=".6">${v}%</text>`).join("") + `<line x1="${px(2) + 48}" x2="${px(2) + 48}" y1="20" y2="${H - 34}" stroke="#3358D4" stroke-dasharray="4 4"/><text x="${px(2) + 54}" y="30" font-size="12" fill="#3358D4">Eduzeer</text><polyline fill="none" stroke="#D1342A" stroke-width="3" points="${pts.map((v, i) => `${px(i)},${py(v)}`).join(" ")}"/>` + pts.map((v, i) => `<circle cx="${px(i)}" cy="${py(v)}" r="5" fill="#D1342A"/><text x="${px(i)}" y="${py(v) - 10}" text-anchor="middle" font-size="12" fill="currentColor">${v}</text><text x="${px(i)}" y="${H - 12}" text-anchor="middle" font-size="12" fill="currentColor" opacity=".6">${i + 1}-hafta</text>`).join("");
  $("mist").innerHTML = Object.entries(EXPLAIN).map(([n, e]) => {
    const q = BSB[n - 1];
    return `<div class="card tint"><b>${n}. ${esc(q.q)}</b> <span class="tag" style="--c:${CAT[q.cat][2]}">${esc(CAT[q.cat][0])}</span><div class="small" style="margin-top:6px">Ali: <b style="color:var(--pink)">${ALI[n - 1]}) ${esc(q.o[L.indexOf(ALI[n - 1])])}</b> · To'g'ri: <b style="color:#0E8A62">${q.k}) ${esc(q.o[L.indexOf(q.k)])}</b></div><div class="small muted" style="margin-top:4px">${esc(e)}</div></div>`;
  }).join("");
  renderQuiz();
}
function renderQuiz() {
  const d = diagnose(S.answers), n = Object.keys(S.answers).length;
  if (!d.done) {
    const q = D.questions[d.next_skill];
    $("quiz").innerHTML = `<span class="muted small">${n + 1}-savol · Tekshirilmoqda: <b style="color:var(--purple)">${esc(sn(d.next_skill))}</b></span><div class="qtext">${esc(loc(q.q))}</div><div class="opts">${q.o.map((o, i) => `<button data-i="${i}">${esc(o.replace(/(\d)\.(\d)/g, "$1,$2"))}</button>`).join("")}</div>`;
    $("quiz").querySelectorAll("[data-i]").forEach((b) => b.onclick = () => {
      S.answers = __spreadProps(__spreadValues({}, S.answers), { [d.next_skill]: +b.dataset.i === q.a });
      renderQuiz();
    });
  } else {
    const r = d.root_causes[0];
    $("quiz").innerHTML = r ? `<p class="muted">Asosiy bo'shliq topildi</p><div style="font-size:34px;color:var(--pink);font-weight:800">${esc(sn(r))}</div><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px"><button class="btn" id="qTutor">AI ustoz bilan o'rganish</button><button class="btn ghost" id="qRe">Qaytadan</button></div>` : `<div style="font-size:28px;color:var(--green);font-weight:800">Bo'shliq topilmadi!</div><button class="btn ghost" id="qRe" style="margin-top:10px">Qaytadan</button>`;
    $("qRe").onclick = () => {
      S.answers = {};
      renderQuiz();
    };
    if (r) $("qTutor").onclick = () => startChat("tutor", `Diagnostika "${sn(r)}" ko'nikmasini bilmasligimni ko'rsatdi. Bosqichma-bosqich o'rgating.`);
  }
  drawSkillMap(d);
}
function depth(id) {
  const p = SK[id].prereq;
  return p.length ? 1 + Math.max(...p.map(depth)) : 0;
}
function drawSkillMap(d) {
  const ORDER = ["place_value", "mult_facts", "number_line", "division", "negative_numbers", "fractions_basic", "expressions", "fraction_ops", "decimals", "ratios", "percents", "linear_equations"];
  const cols = {};
  [...D.skills].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id)).forEach((s) => {
    const k = depth(s.id);
    (cols[k] = cols[k] || []).push(s.id);
  });
  const CW = 150, RH = 64, NW = 132, NH = 44, maxR = Math.max(...Object.values(cols).map((c) => c.length)), pos = {};
  Object.entries(cols).forEach(([c, ids]) => ids.forEach((id, i) => {
    pos[id] = { x: +c * CW + 8, y: i * RH + (maxR - ids.length) * RH / 2 + 8 };
  }));
  const root = new Set(d.done ? d.root_causes : []), mastered = new Set(d.mastered);
  const color = (id) => root.has(id) ? "#D1342A" : id in S.answers && !S.answers[id] ? "#ffb3c8" : mastered.has(id) ? "#7fe0b0" : "#c9cfe6";
  const svg = $("skillmap");
  svg.setAttribute("viewBox", `0 0 ${Object.keys(cols).length * CW} ${maxR * RH + 16}`);
  svg.innerHTML = D.skills.flatMap((s) => s.prereq.map((p) => {
    const a = pos[p], b = pos[s.id];
    return `<path d="M${a.x + NW} ${a.y + NH / 2} C${a.x + NW + 20} ${a.y + NH / 2},${b.x - 20} ${b.y + NH / 2},${b.x} ${b.y + NH / 2}"/>`;
  })).join("") + D.skills.map((s) => {
    const p = pos[s.id], nm = sn(s.id), w = nm.split(" "), two = nm.length > 17 && w.length > 1, a = two ? w.slice(0, Math.ceil(w.length / 2)).join(" ") : nm, b = two ? w.slice(Math.ceil(w.length / 2)).join(" ") : "";
    return `<g><rect x="${p.x}" y="${p.y}" width="${NW}" height="${NH}" rx="9" fill="${color(s.id)}" ${!d.done && s.id === d.next_skill ? 'stroke="#3358D4" stroke-width="3"' : ""}/><text x="${p.x + 8}" y="${p.y + (b ? 18 : 27)}">${esc(a)}</text>${b ? `<text x="${p.x + 8}" y="${p.y + 34}">${esc(b)}</text>` : ""}</g>`;
  }).join("");
}
;
"use strict";
function renderParent() {
  const msgs = [
    `Assalomu alaykum! Alining bu haftalik hisoboti.
Davomat: 5/5 kun.
BSB (matematika): 12/20.`,
    `Asosiy sabab: <b>kasrlar</b> (8 xatoning 5 tasi). Bu 5–6-sinf mavzusi, hozirgi algebrani shu qiyinlashtirmoqda.
Yaxshi tomoni: kasrlar bo'yicha natija 3 haftada 40% dan 71% ga o'sdi.`,
    `<b>Uyda 10 daqiqa:</b> bir dona nonni 4 bo'lakka, ikkinchisini 3 bo'lakka bo'ling. Alidan so'rang: "1/4 va 2/3 ni qo'shsak, qancha bo'ladi?" To'g'ri javob: 11/12.`
  ];
  $("tg").innerHTML = msgs.map((m) => `<div class="bub">${m.split("\n").map((l) => l).join("<br>")}<div class="tm">19:30</div></div>`).join("") + `<div class="bub voice"><b>▶</b><span></span><small>0:42 · ovozli xabar</small></div>`;
}
;
"use strict";
const OPEN_METRICS = {
  "open:spt": { label: "1 o'qituvchiga o'quvchi", get: (r) => r.open.students_per_teacher, fmt: (v) => v.toFixed(1) },
  "open:sps": { label: "1 maktabga o'quvchi", get: (r) => r.open.students_per_school, fmt: (v) => String(Math.round(v)) },
  "open:students": { label: "O'quvchilar soni", get: (r) => r.open.students, fmt: (v) => (v / 1e3).toFixed(0) + "k" },
  "open:private": { label: "Xususiy maktablar ulushi", get: (r) => r.open.private_share, fmt: (v) => v.toFixed(1) + "%" }
};
const fmtInt = (n) => Math.round(n).toLocaleString("ru-RU").replace(/\u00a0/g, " ");
function renderMap() {
  $("colorBy").innerHTML = `<optgroup label="O'zlashtirish bo'shlig'i (demo)"><option value="all">Barcha ko'nikmalar</option>` + D.skills.map((s) => `<option value="${s.id}">${esc(sn(s.id))}</option>`).join("") + `</optgroup><optgroup label="Ochiq ma'lumot: stat.uz">` + Object.entries(OPEN_METRICS).map(([k, m]) => `<option value="${k}">${esc(m.label)}</option>`).join("") + `</optgroup>`;
  $("colorBy").value = S.color;
  const om = OPEN_METRICS[S.color];
  const val = (r2) => om ? om.get(r2) : S.color === "all" ? r2.gap : r2.skills[S.color], show = (v) => om ? om.fmt(v) : v.toFixed(0) + "%";
  const vs = D.regions.map(val), mn = Math.min(...vs), mx = Math.max(...vs), W = 118, H = 82, svg = $("tiles");
  svg.setAttribute("viewBox", `0 0 ${8 * W} ${4 * H}`);
  svg.innerHTML = D.regions.map((r2) => {
    const [c, ro, w, h] = r2.tile, x = c * W, y = ro * H, ww = w * W, hh = h * H, v = val(r2), k = (v - mn) / (mx - mn || 1), nm = loc(r2.name), ws = nm.split(" "), l1 = ws.length > 1 && nm.length > 13 ? ws.slice(0, -1).join(" ") : nm, l2 = l1 === nm ? "" : ws.slice(-1)[0];
    return `<g data-r="${r2.id}" class="${r2.id === S.region ? "sel" : ""}" tabindex="0" role="button" aria-label="${esc(nm)} ${show(v)}"><rect x="${x + 2}" y="${y + 2}" width="${ww - 4}" height="${hh - 4}" rx="10" fill="${heat(k)}"/><text x="${x + 10}" y="${y + 22}">${esc(l1)}</text>${l2 ? `<text x="${x + 10}" y="${y + 37}">${esc(l2)}</text>` : ""}<text class="v" x="${x + 10}" y="${y + hh - 12}">${show(v)}${!om && r2.trend[2] > r2.trend[0] ? " ▲" : ""}</text></g>`;
  }).join("");
  const r = D.regions.find((x) => x.id === S.region), up = r.trend[2] > r.trend[0], m2 = Math.max(...r.trend), sk = Object.entries(r.skills).sort((a, b) => b[1] - a[1]);
  $("regionPanel").innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><h2>${esc(loc(r.name))}</h2><span class="tag" style="--c:${up ? "var(--pink)" : "var(--green)"}">${up ? "Bo'shliq o'smoqda" : "Yaxshilanmoqda"}</span></div>
   <div class="opendata"><b>Ochiq ma'lumot</b> <span class="muted small">${esc(D.open_data.source)}</span>
     <div class="odgrid"><div><b>${fmtInt(r.open.schools)}</b><span>maktab (${r.open.private_schools} ta xususiy)</span></div><div><b>${fmtInt(r.open.students)}</b><span>o'quvchi</span></div><div><b>${fmtInt(r.open.teachers)}</b><span>o'qituvchi</span></div><div><b>${r.open.students_per_teacher}</b><span>o'quvchi 1 o'qituvchiga (respublikada ${(D.open_data.total.students / D.open_data.total.teachers).toFixed(1)})</span></div></div>
     <a class="small" href="${esc(D.open_data.url)}" target="_blank" rel="noopener">Manba: Milliy statistika qo'mitasi</a></div>
   <h3 style="margin-top:14px">Bo'shliq, 2024–2026 <span class="muted small">(demo)</span></h3><div class="trend ${up ? "up" : ""}">${r.trend.map((v) => `<div style="height:${Math.round(v / m2 * 100)}%"><span>${v}%</span></div>`).join("")}</div>
   <h3 style="margin-top:18px">Ko'nikmalar bo'yicha <span class="muted small">(demo)</span></h3><div class="bars" style="margin-top:8px">${sk.map(([id, v], i) => `<div class="bar-r"><span>${esc(sn(id))}</span><span class="t"><i class="${i < 3 ? "hot" : ""}" style="width:${v}%"></i></span><b>${v}%</b></div>`).join("")}</div>
   <button class="btn" style="margin-top:16px;width:100%" id="askRegion">AI tahlilchidan so'rash</button>`;
  $("askRegion").onclick = () => startChat("analyst", `${r.name.uz} hududini tahlil qiling: eng katta bo'shliqlar, dinamika va vazirlik nima qilishi kerak.`);
}
;
"use strict";
const ROLES = { tutor: ["O'quvchi uchun", "Tushunmagan mavzuni sabr bilan qaytadan tushuntiradi."], teacher: ["Ustoz uchun", "7B sinfi, BSB natijasi va yillik rejani yaxshi biladi."], analyst: ["Vazirlik uchun", "Hududlarni solishtiradi va nima qilish kerakligini aytadi."] };
const CHIPS = { tutor: ["Alining BSB xatolari bo'yicha kasrlarni tushuntiring", "2x + 5 = 17 ni tushunmayman"], teacher: ["BSB natijasi bo'yicha sinf qaysi mavzuda zaif? Grafik ko'rsating.", "Yillik rejaga mos 5 ta uy vazifasi tuzing", "Alining ota-onasiga xabar loyihasini yozing"], analyst: ["Qaysi hududlarda bo'shliq eng katta? Grafikda solishtiring.", "Nega Jizzax belgilangan? Nima qilish kerak?"] };
const RULE = " Follow the teacher's annual work plan: use only topics already covered (current grade up to the current week, and earlier grades). Never require later topics; when looking for gaps, only step back to earlier skills.";
const PROMPTS = {
  tutor: "You are Eduzeer Tutor, a patient math tutor for grades 5-7 in Uzbekistan. Find the earliest missing skill, then teach it with a simple everyday example (bread, money, plov) and a hint before the answer. Ask one short question at a time. Use get_bsb_result to see Ali's test mistakes and record_answer for diagnostics." + RULE,
  teacher: "You are Eduzeer Teacher Assistant for the teacher of class 7B (School 14, Guliston). Use get_class, get_bsb_result and get_annual_plan. Answer with concrete names and numbers; call show_chart when useful; write short practice sets. draft_parent_message only prepares a draft the teacher must review and send." + RULE,
  analyst: "You are Eduzeer Ministry Analyst. Use list_regions, get_region and get_national_summary. Lead with the finding, give numbers, call show_chart for comparisons, flag early warnings, end with 2-3 practical recommendations. Note that data is simulated for the demo."
};
const TOOLS = [
  { name: "get_skill_graph", roles: ["tutor", "teacher", "analyst"], description: "Math skill map grades 5-7 with prerequisites.", inputSchema: { type: "object", properties: {} } },
  { name: "get_bsb_result", roles: ["tutor", "teacher"], description: "Ali's BSB test (20 questions): his answers, which were wrong, mistake categories, and the class share lacking each skill.", inputSchema: { type: "object", properties: {} } },
  { name: "get_annual_plan", roles: ["tutor", "teacher"], description: "The teacher's annual plan for 7th-grade algebra: weeks, topics, covered vs not yet covered, BSB/ChSB weeks.", inputSchema: { type: "object", properties: {} } },
  { name: "record_answer", roles: ["tutor"], description: "Record diagnostic answers {skill_id: true|false}; returns next skill or root cause.", inputSchema: { type: "object", properties: { answers: { type: "object", additionalProperties: { type: "boolean" } } }, required: ["answers"] } },
  { name: "get_class", roles: ["teacher"], description: "Class 7B summary: % lacking each skill, root-cause groups, attendance.", inputSchema: { type: "object", properties: {} } },
  { name: "list_regions", roles: ["analyst"], description: "All regions with gap %, 3-year trend, students, urban/rural gap.", inputSchema: { type: "object", properties: {} } },
  { name: "get_region", roles: ["analyst"], description: "One region's gap per skill and trend.", inputSchema: { type: "object", properties: { region_id: { type: "string" } }, required: ["region_id"] } },
  { name: "get_national_summary", roles: ["analyst"], description: "National weighted gap, gap per skill, early warnings.", inputSchema: { type: "object", properties: {} } },
  { name: "show_chart", roles: ["teacher", "analyst"], description: "Show a bar chart.", inputSchema: { type: "object", properties: { title: { type: "string" }, labels: { type: "array", items: { type: "string" } }, values: { type: "array", items: { type: "number" } }, unit: { type: "string" } }, required: ["title", "labels", "values"] } },
  { name: "draft_parent_message", roles: ["teacher"], description: "Prepare a draft parent message (NOT sent).", inputSchema: { type: "object", properties: { student: { type: "string" }, text: { type: "string" } }, required: ["student", "text"] } }
];
function runTool(name, a, ui) {
  switch (name) {
    case "get_skill_graph":
      return D.skills.map((s) => ({ id: s.id, name: sn(s.id), grade: s.grade, prerequisites: s.prereq }));
    case "get_bsb_result":
      return { student: "Ali, 7B", score: "12/20", questions: BSB.map((q, i) => ({ n: i + 1, question: q.q, correct: q.o[L.indexOf(q.k)], ali: q.o[L.indexOf(ALI[i])], wrong: ALI[i] !== q.k, topic: CAT[q.cat][0] })), root_gap_from_history: sn(rootCauses(ALI_ST.mastery)[0]), class_share_lacking: CS.skill_gap_pct };
    case "get_annual_plan":
      return { current_week: S.week, weeks: PLAN.map((p, i) => ({ week: i + 1, topic: p[0], assessment: p[2] || null, covered: i + 1 <= S.week })) };
    case "record_answer": {
      const ans = {};
      for (const k in a.answers || {}) if (SK[k]) ans[k] = !!a.answers[k];
      return diagnose(ans);
    }
    case "get_class":
      return CS;
    case "list_regions":
      return D.regions.map((r) => ({ id: r.id, name: loc(r.name), gap_pct: r.gap, trend: r.trend, students: r.students, urban_gap: r.urban_gap, rural_gap: r.rural_gap }));
    case "get_region": {
      const r = D.regions.find((x) => x.id === a.region_id);
      return r ? { name: loc(r.name), gap_pct: r.gap, trend: r.trend, skills_gap_pct: r.skills } : { error: "ids: " + D.regions.map((x) => x.id).join(", ") };
    }
    case "get_national_summary":
      return national();
    case "show_chart":
      ui.push(__spreadValues({ type: "chart" }, a));
      return { shown: true };
    case "draft_parent_message":
      ui.push(__spreadValues({ type: "draft" }, a));
      return { drafted: true, sent: false };
  }
  return { error: "unknown tool" };
}
function md(s) {
  const lines = esc(s).split("\n");
  let out = "", list = null;
  const inl = (x) => x.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const close = () => {
    if (list) {
      out += `</${list}>`;
      list = null;
    }
  };
  for (const l of lines) {
    let m;
    if (m = l.match(/^\s*[-*]\s+(.*)/)) {
      if (list !== "ul") {
        close();
        out += "<ul>";
        list = "ul";
      }
      out += `<li>${inl(m[1])}</li>`;
    } else if (m = l.match(/^\s*\d+[.)]\s+(.*)/)) {
      if (list !== "ol") {
        close();
        out += "<ol>";
        list = "ol";
      }
      out += `<li>${inl(m[1])}</li>`;
    } else if (m = l.match(/^#{1,4}\s+(.*)/)) {
      close();
      out += `<p><strong>${inl(m[1])}</strong></p>`;
    } else if (l.trim()) {
      close();
      out += `<p>${inl(l)}</p>`;
    } else close();
  }
  close();
  return out;
}
function uiHtml(u) {
  if (u.type === "chart") {
    const vals = (u.values || []).map(Number), mx = Math.max(...vals, 1);
    return `<div class="ccard"><b>${esc(u.title)}</b><div class="bars" style="margin-top:6px">${(u.labels || []).map((l, i) => `<div class="bar-r"><span>${esc(l)}</span><span class="t"><i class="${vals[i] === mx ? "hot" : ""}" style="width:${Math.max(2, (vals[i] || 0) / mx * 100)}%"></i></span><b>${esc(vals[i])}${esc(u.unit || "")}</b></div>`).join("")}</div></div>`;
  }
  if (u.type === "draft") return `<div class="ccard draft"><span class="tag" style="--c:var(--pink)">Loyiha, yuborilmagan. Tekshirib, o'zingiz yuboring.</span>
${esc(u.text)}</div>`;
  return "";
}
function renderAgents() {
  $("roles").innerHTML = Object.entries(ROLES).map(([r, [n, d]]) => `<button class="role" data-role="${r}" aria-pressed="${r === S.role}"><b>${esc(n)}</b><span class="muted small">${esc(d)}</span></button>`).join("");
  $("roles").querySelectorAll("[data-role]").forEach((b) => b.onclick = () => {
    S.role = b.dataset.role;
    renderAgents();
  });
  $("roleName").textContent = ROLES[S.role][0];
  renderLog();
  $("chips").innerHTML = CHIPS[S.role].map((c) => `<button type="button">${esc(c)}</button>`).join("");
  $("chips").querySelectorAll("button").forEach((b) => b.onclick = () => send(b.textContent));
}
function renderLog(live) {
  const msgs = S.chats[S.role];
  let h = msgs.map((m) => `<div class="msg ${m.role}">${m.steps && m.steps.length ? `<div class="steps">Vositalar: ${m.steps.map((s) => `<code>${esc(s)}</code>`).join("")}</div>` : ""}${m.role === "user" ? esc(m.content) : md(m.content)}${(m.ui || []).map(uiHtml).join("")}</div>`).join("");
  if (live) h += `<div class="msg assistant">${live.steps.length ? `<div class="steps">Vositalar: ${live.steps.map((s) => `<code>${esc(s)}</code>`).join("")}</div>` : ""}${live.text ? md(live.text) : `<span class="muted">O'ylayapman…</span>`}${live.ui.map(uiHtml).join("")}</div>`;
  if (!msgs.length && !live && sampleState === null && !remoteChat) h = `<div class="note">Yordamchi hozir ulanmagan. Saytning qolgan qismi bemalol ishlaydi.</div>`;
  const log = $("log");
  log.innerHTML = h;
  log.scrollTop = log.scrollHeight;
}
let remoteChat = false;
async function detectRemoteChat() {
  if (!/^https?:$/.test(location.protocol)) return;
  try {
    const d = await (await fetch("/api/chat")).json();
    remoteChat = !!(d && d.ai);
  } catch (e) {
    remoteChat = false;
  }
  renderLog();
}
async function remoteAgent(role, hist, live, sys) {
  const tools = TOOLS.filter((x) => x.roles.includes(role));
  const messages = [{ role: "system", content: sys }].concat(hist.map((m) => ({ role: m.role, content: m.content })));
  for (let step = 0; step < 6; step++) {
    const r = await fetch("/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages, tools: tools.map((x) => ({ type: "function", function: { name: x.name, description: x.description, parameters: x.inputSchema } })) })
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.message) throw new Error(d.error === "rate_limited" ? "rate_limited" : "ai_error");
    const m = d.message;
    if (!m.tool_calls || !m.tool_calls.length) {
      live.text = m.content || "";
      return live.text;
    }
    messages.push({ role: "assistant", content: m.content || "", tool_calls: m.tool_calls });
    for (const call of m.tool_calls) {
      let args = {};
      try {
        args = JSON.parse(call.function.arguments || "{}");
      } catch (e) {
      }
      const known = tools.some((x) => x.name === call.function.name);
      live.steps.push(call.function.name);
      renderLog(live);
      messages.push({ role: "tool", tool_call_id: call.id, content: JSON.stringify(known ? runTool(call.function.name, args, live.ui) : { error: "unknown tool" }).slice(0, 18e3) });
    }
  }
  return live.text || "Javob tayyorlab bo'lmadi. Savolni qisqaroq qilib qayta yozing.";
}
function startChat(role, text) {
  S.role = role;
  go("agents");
  renderAgents();
  send(tr(text));
}
async function send(text) {
  text = (text || "").trim();
  if (!text || busy) return;
  const role = S.role, hist = S.chats[role];
  hist.push({ role: "user", content: text });
  S.draft = "";
  $("askInput").value = "";
  busy = true;
  const live = { text: "", steps: [], ui: [] };
  renderLog(live);
  try {
    const sys = PROMPTS[role] + (LANG === "ru" ? "\nAlways reply in Russian." : "\nAlways reply in Uzbek (Latin script).") + " Keep replies short; simple Markdown (bold, lists), no tables.";
    if (!sampleFn && remoteChat) {
      const text2 = await remoteAgent(role, hist.slice(), live, sys);
      hist.push({ role: "assistant", content: text2, ui: live.ui, steps: live.steps });
      busy = false;
      if (S.role === role) renderLog();
      return;
    }
    if (!sampleFn) throw new Error("no_ai");
    const input = hist.map((m, i) => i === 0 ? { role: "user", content: sys + "\n\n---\n\n" + m.content } : { role: m.role, content: m.content });
    const tools = TOOLS.filter((x) => x.roles.includes(role)).map((x) => ({ name: x.name, description: x.description, inputSchema: x.inputSchema, execute: async (inp) => {
      live.steps.push(x.name);
      renderLog(live);
      return runTool(x.name, inp || {}, live.ui);
    } }));
    const out = await sampleFn(input, { tools, cache: false, modelTier: "default", onText: ({ text: text2 }) => {
      live.text = text2;
      if (S.role === role) renderLog(live);
    } });
    hist.push({ role: "assistant", content: out.text || "", ui: live.ui, steps: live.steps });
  } catch (e) {
    hist.push({ role: "assistant", content: e.message === "no_ai" ? "Yordamchi hozir ishlamayapti. Birozdan keyin qayta urinib ko'ring." : e.message === "rate_limited" ? "Hozir so'rov ko'p. Birozdan keyin yana urinib ko'ring." : "Agent javob bera olmadi. Birozdan keyin qayta urinib ko'ring.", ui: [], steps: [] });
  }
  busy = false;
  if (S.role === role) renderLog();
}
;
"use strict";
const WORK = {
  title: "7-sinf algebra amaliy ishi",
  tasks: [
    { n: 1, q: "Ixchamlang: 5x + 3y − 2x + 4y", a: "3x + 7y", topic: "O'xshash hadlarni ixchamlash", week: 4 },
    { n: 2, q: "Yeching: 3(x − 2) = 2x + 5", a: "x = 11", topic: "Bir noma'lumli chiziqli tenglama", week: 5 },
    { n: 3, q: "Ko'paytiring: (2a²b) · (−3ab²)", a: "−6a³b³", topic: "Birhadlar", week: 8 },
    { n: 4, q: "Soddalashtiring: (3x² − 2x + 5) − (x² + 4x − 1)", a: "2x² − 6x + 6", topic: "Ko'phadlarni qo'shish va ayirish", week: 11 },
    { n: 5, q: "Ko'paytiring: −2x(3x − 4)", a: "−6x² + 8x", topic: "Ko'phadni birhadga ko'paytirish", week: 12 },
    { n: 6, q: "Yeching: x/3 + x/6 = 5", a: "x = 10", topic: "Kasrlar bilan amallar (takror)", week: 2 }
  ]
};
const ALI_WORK = [
  ["1) 5x + 3y − 2x + 4y = 3x + 7y"],
  ["2) 3(x − 2) = 2x + 5", "    3x − 2 = 2x + 5", "    x = 7"],
  ["3) (2a²b)·(−3ab²) = −6a²b²"],
  ["4) (3x² − 2x + 5) − (x² + 4x − 1) =", "    = 3x² − 2x + 5 − x² + 4x − 1 = 2x² + 2x + 4"],
  ["5) −2x(3x − 4) = −6x² + 8x"],
  ["6) x/3 + x/6 = 5", "    2x/9 = 5", "    x = 22,5"]
];
const REF = {
  1: { ok: "3x + 7y", err: { student_answer: "8x + 7y", error_step: "5x + 3y − 2x + 4y = 8x + 7y", error_type: "Ishora xatosi", explanation: "−2x ning minus ishorasi tushib qolgan: 5x − 2x = 3x bo'ladi.", hint: "Har bir hadni ishorasi bilan birga ko'chiring, keyin x larni alohida, y larni alohida qo'shing.", solution: "5x − 2x = 3x; 3y + 4y = 7y → 3x + 7y", prerequisite: "Manfiy sonlar (6-sinf)" } },
  2: { ok: "x = 11", err: { student_answer: "x = 7", error_step: "3x − 2 = 2x + 5", error_type: "Qavsni ochish xatosi", explanation: "Qavs oldidagi 3 qavs ichidagi ikkala hadga ko'paytiriladi: 3·x va 3·(−2). Siz faqat x ni ko'paytirgansiz.", hint: "3(x − 2) ni ochganda −2 ni ham 3 ga ko'paytiring, keyin x larni bir tomonga yig'ing.", solution: "3x − 6 = 2x + 5 → 3x − 2x = 5 + 6 → x = 11", prerequisite: "Algebraik ifodalar: taqsimot qonuni" } },
  3: { ok: "−6a³b³", err: { student_answer: "−6a²b²", error_step: "(2a²b)·(−3ab²) = −6a²b²", error_type: "Daraja ko'rsatkichi xatosi", explanation: "Bir xil asosli darajalarni ko'paytirganda ko'rsatkichlar qo'shiladi: a²·a = a³, b·b² = b³.", hint: "Avval sonlarni ko'paytiring, keyin a larni va b larni alohida: ko'rsatkichlarni qo'shishni unutmang.", solution: "2·(−3) = −6; a²·a = a³; b·b² = b³ → −6a³b³", prerequisite: "Natural ko'rsatkichli daraja (7-hafta)" } },
  4: { ok: "2x² − 6x + 6", err: { student_answer: "2x² + 2x + 4", error_step: "= 3x² − 2x + 5 − x² + 4x − 1", error_type: "Qavs oldidagi minus", explanation: "Qavs oldida minus bo'lsa, qavs ichidagi har bir hadning ishorasi o'zgaradi: +4x → −4x, −1 → +1.", hint: "Ikkinchi qavsni ochishda har bir hadning ishorasini teskarisiga o'zgartiring, so'ng o'xshash hadlarni ixchamlang.", solution: "3x² − 2x + 5 − x² − 4x + 1 = 2x² − 6x + 6", prerequisite: "Manfiy sonlar (6-sinf)" } },
  5: { ok: "−6x² + 8x", err: { student_answer: "−6x² − 8x", error_step: "−2x(3x − 4) = −6x² − 8x", error_type: "Ishora xatosi", explanation: "(−2x)·(−4) musbat bo'ladi: minusni minusga ko'paytirsak plyus.", hint: "−2x ni har bir hadga alohida ko'paytiring va ishoralarni tekshiring.", solution: "−2x·3x = −6x²; −2x·(−4) = +8x → −6x² + 8x", prerequisite: "Manfiy sonlar (6-sinf)" } },
  6: { ok: "x = 10", err: { student_answer: "x = 22,5", error_step: "2x/9 = 5", error_type: "Kasrlarni qo'shish xatosi", explanation: "Kasrlarni qo'shganda suratlar va maxrajlar alohida qo'shilmaydi. Avval umumiy maxrajga keltiriladi: x/3 = 2x/6.", hint: "x/3 ni maxraji 6 bo'lgan kasrga keltiring, keyin suratlarni qo'shing va tenglamani yeching.", solution: "2x/6 + x/6 = 3x/6 = x/2; x/2 = 5 → x = 10", prerequisite: "Kasrlarni qo'shish (6-sinf) ← Kasr tushunchasi (5-sinf)" } }
};
function makeResult(name, wrongNs, extra = {}) {
  return { student_name: name, problems: WORK.tasks.map((t) => wrongNs.includes(t.n) ? __spreadValues(__spreadValues({ n: t.n, correct: false }, REF[t.n].err), extra[t.n] || {}) : { n: t.n, correct: true, student_answer: REF[t.n].ok, error_step: null, error_type: null, explanation: null, hint: null, solution: REF[t.n].err.solution, prerequisite: null }), summary: "" };
}
const ALI_RESULT = (() => {
  const r = makeResult("Ali, 7B", [2, 3, 4, 6]);
  r.summary = "6 misoldan 2 tasi to'g'ri. Eng muhim sabab: kasrlar va qavsni ochishda ishoralar. Kasrlarni qo'shishni takrorlash kerak (6-sinf mavzusi).";
  return r;
})();
const SEED_SUBS = [
  { id: "m", student: "Madina K.", time: "08:42", result: makeResult("Madina K.", [3]), approved: true, comment: tr("Yaxshi! Darajalarni takrorlang."), open: false, demo: true },
  { id: "j", student: "Jasur M.", time: "08:47", result: makeResult("Jasur M.", [2, 4, 6]), approved: false, comment: "", open: false, demo: true },
  { id: "z", student: "Zarina R.", time: "08:51", result: makeResult("Zarina R.", [6]), approved: false, comment: "", open: false, demo: true },
  { id: "b", student: "Bekzod S.", time: "08:55", result: makeResult("Bekzod S.", [4, 5, 6]), approved: false, comment: "", open: false, demo: true }
];
let workBlob = null;
const PHOTOS = {};
const CHECKED_BY = { ai: "AI", manual: "qo'lda", typed: "yozma javob" };
const scoreOf = (r) => r.problems.filter((p) => p.correct).length + "/" + r.problems.length;
const nowHM = () => {
  const d = /* @__PURE__ */ new Date();
  return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
};
function tasksHtml() {
  return WORK.tasks.map((t) => `<div class="t6"><b>${t.n}.</b><span>${esc(t.q)}</span><span class="tp">${t.week}-hafta</span></div>`).join("");
}
function feedbackHtml(r, { showSol = false, teacher = false } = {}) {
  const wrong = r.problems.filter((p) => !p.correct);
  const prereq = [...new Set(wrong.map((p) => p.prerequisite).filter(Boolean))];
  return `<div class="toolbar" style="justify-content:space-between"><div><b style="font-size:20px">${esc(r.student_name || "O'quvchi")}</b>${r.summary ? `<p class="muted" style="margin:4px 0 0">${esc(r.summary)}</p>` : ""}</div><span class="ring" style="width:80px;height:80px;font-size:32px">${scoreOf(r)}</span></div>
  ${prereq.length ? `<div class="card tint" style="padding:12px 14px"><b>Nimani takrorlash kerak:</b> ${prereq.map(esc).join("; ")}.</div>` : ""}
  <div class="fb">${r.problems.map((p) => {
    const t = WORK.tasks.find((x) => x.n === p.n) || { q: "", topic: "", week: "" };
    if (p.correct) return `<div class="fbc good"><div class="hd"><span class="mk" style="background:var(--green)">✓</span><b>${p.n}. ${esc(t.q)}</b><span class="tag" style="--c:var(--green)">To'g'ri</span><span class="muted small">${esc(t.topic)}</span></div>${teacher && p.student_answer ? `<span class="small muted">Javob: ${esc(p.student_answer)}</span>` : ""}</div>`;
    return `<div class="fbc bad"><div class="hd"><span class="mk" style="background:var(--pink)">✗</span><b>${p.n}. ${esc(t.q)}</b>${p.error_type ? `<span class="tag" style="--c:var(--pink)">${esc(p.error_type)}</span>` : ""}<span class="muted small">${esc(t.topic)} · ${t.week}-hafta</span></div>
      ${p.error_step ? `<div><span class="small muted">Xato shu qatorda:</span><br><span class="wrongline">${esc(p.error_step)}</span></div>` : ""}
      ${p.explanation ? `<div><b>Nima uchun xato:</b> ${esc(p.explanation)}</div>` : ""}
      ${p.hint ? `<div class="hint"><b>To'g'ri yechim uchun yo'nalish:</b> ${esc(p.hint)}</div>` : ""}
      ${p.prerequisite ? `<div class="small"><b>Ildiz:</b> ${esc(p.prerequisite)}</div>` : ""}
      ${(showSol || teacher) && p.solution ? `<div class="sol"><b>To'liq yechim${teacher && !showSol ? " (faqat o'qituvchiga ko'rinadi)" : ""}:</b>
${esc(p.solution)}</div>` : ""}</div>`;
  }).join("")}</div>`;
}
function mySub() {
  return S.subs.find((s) => s.mine);
}
function renderWork() {
  const t = S.panel === "teacher";
  $("wStudent").hidden = t;
  $("wTeacher").hidden = !t;
  $("wKicker").textContent = t ? "Ustoz paneli, 7B sinf, Gulistondagi 14-maktab" : "Ali, 7B sinf";
  $("wTitle").textContent = t ? "Amaliy ish natijalari" : "Amaliy ishni rasmga oling, qolganini Eduzeer qiladi";
  $("wLead").textContent = t ? "O'quvchilar yuborgan ishlar, har bir misoldagi xato va sinf bo'yicha umumiy manzara. Tasdiqlang, izoh yozing va to'liq yechimlarni kerak bo'lganda oching." : "AI har bir misolda xato qaysi qatorda ekanini topadi, sababini tushuntiradi va to'g'ri yechim uchun yo'nalish beradi. Javobni darhol aytmaydi: avval o'zingiz harakat qilasiz.";
  $("wsTaskTitle").textContent = $("wtTaskTitle").textContent = `${WORK.title} (${S.week}-hafta)`;
  $("wsTasks").innerHTML = $("wtTasks").innerHTML = tasksHtml();
  $("wtWeek").textContent = `${S.week}-hafta (${PLAN[S.week - 1][0]})`;
  const m = mySub();
  $("wsResult").innerHTML = m ? `<h2>Natija</h2><div class="toolbar" style="margin:8px 0 14px"><span class="st" style="--c:${m.approved ? "var(--green)" : "var(--amber)"}">${m.approved ? "O'qituvchi tasdiqladi" : "O'qituvchi ko'rib chiqmoqda"}</span>${m.comment ? `<span><b>O'qituvchi izohi:</b> ${esc(m.comment)}</span>` : ""}${m.open ? `<span class="st" style="--c:var(--purple)">To'liq yechimlar ochildi</span>` : `<span class="muted small">To'liq yechimni ustoz keyinroq ochadi. Avval maslahatga qarab o'zingiz urinib ko'ring.</span>`}</div>${feedbackHtml(m.result, { showSol: m.open })}
    <div class="toolbar" style="margin-top:14px"><a class="btn ghost small" href="#agents" id="wsTutor">AI ustoz bilan xatolar ustida ishlash</a></div>` : `<h2>Natija</h2><p class="muted">Ishingizni yuborganingizdan keyin har bir misol bo'yicha izoh shu yerda chiqadi.</p>`;
  const tb = $("wsTutor");
  if (tb) tb.onclick = (e) => {
    e.preventDefault();
    const w = m.result.problems.filter((p) => !p.correct).map((p) => `${p.n}-misol (${p.error_type || "xato"})`).join(", ");
    startChat("tutor", `Amaliy ishda xato qildim: ${w}. Javobni aytmasdan, bosqichma-bosqich yo'nalish bering.`);
  };
  if (!S.subs.find((s2) => s2.id === S.selSub)) S.selSub = (mySub() || S.subs[0]).id;
  $("wtInbox").innerHTML = S.subs.map((s2) => `<button class="sub" data-sub="${s2.id}" aria-pressed="${s2.id === S.selSub}"><span><b>${esc(s2.student)}</b><br><span class="muted small">${s2.time}${s2.demo ? ", namuna" : s2.server ? ", saqlangan" : ", yangi"}${CHECKED_BY[s2.checkedBy] ? ", " + esc(CHECKED_BY[s2.checkedBy]) : ""}</span></span><span class="sc">${scoreOf(s2.result)}</span><span class="st" style="--c:${s2.approved ? "var(--green)" : "var(--amber)"}">${s2.approved ? "Tasdiqlangan" : "Kutilmoqda"}</span></button>`).join("");
  $("wtInbox").querySelectorAll("[data-sub]").forEach((b) => b.onclick = () => {
    S.selSub = b.dataset.sub;
    renderWork();
  });
  const cnt = {};
  S.subs.forEach((s2) => s2.result.problems.forEach((p) => {
    if (!p.correct) cnt[p.n] = (cnt[p.n] || 0) + 1;
  }));
  const top = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 3);
  $("wtSummary").innerHTML = top.length ? top.map(([n, c]) => {
    const tk = WORK.tasks.find((x) => x.n === +n);
    return `<div class="bar-r" style="margin:6px 0"><span>${n}-misol · ${esc(REF[n].err.error_type)}</span><span class="t"><i class="hot" style="width:${Math.round(c / S.subs.length * 100)}%"></i></span><b>${c}/${S.subs.length}</b></div>`;
  }).join("") + `<p class="small" style="margin:8px 0 0"><b>Ertangi razminka:</b> ${esc(WORK.tasks.find((x) => x.n === +top[0][0]).topic)} — 5 daqiqalik takrorlash.</p>` : `<p class="muted small">Hali xato yo'q.</p>`;
  const s = S.subs.find((x) => x.id === S.selSub);
  $("wtDetail").innerHTML = `<div class="toolbar" style="justify-content:space-between;margin-bottom:12px"><h2>${esc(s.student)}: tekshiruv</h2><div class="toolbar"><label class="switch"><input type="checkbox" id="wtOpen" ${s.open ? "checked" : ""}>To'liq yechimni o'quvchiga ochish</label><button class="btn small" id="wtApprove">${s.approved ? "Tasdiqlangan ✓" : "Tasdiqlash"}</button></div></div>
    <label for="wtComment" class="small muted">O'qituvchi izohi (o'quvchi ko'radi)</label><textarea id="wtComment" style="min-height:70px;margin-bottom:14px" placeholder="Masalan: Kasrlarni qo'shishni takrorlang.">${esc(s.comment)}</textarea>
    ${s.photo || PHOTOS[s.id] ? `<img src="${s.photo || PHOTOS[s.id]}" alt="O'quvchi ishi rasmi" style="max-height:240px;max-width:100%;border-radius:10px;border:1px solid var(--line);margin-bottom:12px">` : ""}${feedbackHtml(s.result, { teacher: true, showSol: s.open })}`;
  $("wtApprove").onclick = () => {
    s.approved = !s.approved;
    if (s.server) updateSubmission(s.id, { approved: s.approved });
    renderWork();
  };
  $("wtOpen").onchange = (e) => {
    s.open = e.target.checked;
    if (s.server) updateSubmission(s.id, { open: s.open });
    renderWork();
  };
  $("wtComment").oninput = (e) => {
    s.comment = e.target.value;
  };
  $("wtComment").onchange = (e) => {
    if (s.server) updateSubmission(s.id, { comment: e.target.value });
  };
}
async function addMySub(result, checkedBy = "ai", { local = false, answers, photoBlob: photoBlob2 } = {}) {
  if (signedIn("student") && !local) {
    try {
      await saveSubmission(result, { checkedBy, proof: result.proof, answers, photoBlob: photoBlob2 });
      S.selSub = (mySub() || {}).id;
      renderWork();
      return;
    } catch (e) {
      $("wsNote").textContent = "Serverga saqlanmadi (" + e.message + "). Natija shu brauzerda ko'rsatildi.";
    }
  }
  S.subs = S.subs.filter((s) => !s.mine);
  S.subs.unshift({ id: "me" + Date.now(), mine: true, student: result.student_name || "Ali, 7B", time: nowHM(), result, approved: false, comment: "", open: false, checkedBy });
  S.selSub = S.subs[0].id;
  renderWork();
}
function renderTyped() {
  $("wsTyped").innerHTML = WORK.tasks.map((t) => `<label class="typed"><b>${t.n}.</b><span class="small">${esc(t.q)}</span><input id="ans${t.n}" autocomplete="off" inputmode="text" placeholder="Javob" aria-label="${t.n}-misol javobi" value="${esc((S.typed || {})[t.n] || "")}"></label>`).join("");
  WORK.tasks.forEach((t) => {
    $("ans" + t.n).oninput = (e) => {
      S.typed = __spreadProps(__spreadValues({}, S.typed || {}), { [t.n]: e.target.value });
    };
  });
}
function checkTyped() {
  const r = Checker.checkAnswers(WORK.tasks, S.typed || {}, REF);
  const result = { student_name: API.user && API.user.name || "Ali, 7B", summary: r.summary, problems: r.problems };
  addMySub(result, "typed", { answers: __spreadValues({}, S.typed || {}) });
  $("wsNote").textContent = "Javoblar tekshirildi. Bu tekshiruv AI'siz, shu sahifaning o'zida ishlaydi.";
  $("wsResult").scrollIntoView({ behavior: "smooth", block: "start" });
}
async function drawAliWork() {
  try {
    await document.fonts.load('30px "Caveat"');
  } catch (e) {
  }
  const c = document.createElement("canvas"), W = 1100, H = 1320;
  c.width = W;
  c.height = H;
  const g = c.getContext("2d");
  g.fillStyle = "#fdfdf8";
  g.fillRect(0, 0, W, H);
  g.strokeStyle = "#c9d8ee";
  g.lineWidth = 1.5;
  for (let y2 = 120; y2 < H; y2 += 46) {
    g.beginPath();
    g.moveTo(0, y2);
    g.lineTo(W, y2);
    g.stroke();
  }
  g.strokeStyle = "#f0a8b8";
  g.beginPath();
  g.moveTo(90, 0);
  g.lineTo(90, H);
  g.stroke();
  g.fillStyle = "#1d2f7a";
  g.font = '40px "Caveat", "Comic Sans MS", cursive';
  g.fillText("Amaliy ish.  Ali, 7B", 110, 92);
  g.font = '36px "Caveat", "Comic Sans MS", cursive';
  let y = 160;
  let seed = 7;
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  ALI_WORK.forEach((lines) => {
    lines.forEach((l) => {
      g.save();
      g.translate(110 + rnd() * 6, y);
      g.rotate((rnd() - 0.5) * 0.012);
      g.fillText(l, 0, 0);
      g.restore();
      y += 46;
    });
    y += 22;
  });
  $("wsPreview").src = c.toDataURL("image/png");
  $("wsPreview").hidden = false;
  return await new Promise((res) => c.toBlob(res, "image/png"));
}
async function shrinkImage(file) {
  try {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * k);
    c.height = Math.round(bmp.height * k);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    return await new Promise((res) => c.toBlob(res, "image/jpeg", 0.88));
  } catch (e) {
    return file;
  }
}
function sanitizeResult(v) {
  const probs = Array.isArray(v == null ? void 0 : v.problems) ? v.problems : [];
  const s = (x, n = 400) => typeof x === "string" && x.trim() ? x.trim().slice(0, n) : null;
  return {
    student_name: s(v == null ? void 0 : v.student_name, 60) || "O'quvchi",
    summary: s(v == null ? void 0 : v.summary, 400) || "",
    problems: WORK.tasks.map((t) => {
      const p = probs.find((x) => +(x == null ? void 0 : x.n) === t.n) || {};
      const ok = p.correct === true;
      return { n: t.n, correct: ok, student_answer: s(p.student_answer, 120), error_step: ok ? null : s(p.error_step, 160), error_type: ok ? null : s(p.error_type, 60) || "Tekshirib bo'lmadi", explanation: ok ? null : s(p.explanation), hint: ok ? null : s(p.hint), solution: s(p.solution, 500), prerequisite: ok ? null : s(p.prerequisite, 120) };
    })
  };
}
function aiPrompt() {
  const covered = PLAN.slice(0, S.week).map((p) => p[0]).filter((x, i, a) => a.indexOf(x) === i);
  return `You are checking a 7th-grade student's handwritten algebra practice work from a photo, for a school in Uzbekistan.
Assignment (teacher's annual plan, current week ${S.week}):
${WORK.tasks.map((t) => `${t.n}. ${t.q}  | correct answer: ${t.a} | plan topic: ${t.topic} (week ${t.week})`).join("\n")}
Topics already covered in the teacher's annual plan: ${covered.join("; ")}.
Rules: explain only with these covered topics and earlier-grade skills (grades 5-6). Never use or require later topics.
For each problem 1-${WORK.tasks.length}: briefly read the student's work; decide if the final answer is correct (equivalent forms count as correct); if wrong, copy the FIRST wrong line exactly as the student wrote it (error_step); name the error type in Uzbek (2-4 words); explain in Uzbek (Latin script) in 1-2 simple sentences why it is wrong; give a hint in Uzbek that points the student to the right method WITHOUT stating the final answer; give the short correct solution steps (for the teacher). If an earlier-grade skill is the root cause, name it in Uzbek (prerequisite), else null. If a problem is missing or unreadable, set correct false and error_type "O'qib bo'lmadi".
Also read the student's name if written, and write a 1-2 sentence Uzbek summary.
Tone: write like a kind, experienced Uzbek teacher talking to a 13-year-old. Short sentences, everyday words, warm and encouraging. Speak to the student as "sen" is too familiar, so use "siz". Do not sound like a machine: no phrases like "tahlil natijasiga ko'ra", "xatolik aniqlandi", no bullet-style fragments, no English words. Start the summary with something the student did well.
${LANG === "ru" ? "LANGUAGE: the teacher and student read Russian. Write error_type, explanation, hint, solution, prerequisite and summary in Russian (not Uzbek), same warm tone, address the student as «вы».\n" : ""}Reply ONLY with JSON: {"student_name": string|null, "summary": string, "problems": [{"n": number, "student_answer": string|null, "correct": boolean, "error_step": string|null, "error_type": string|null, "explanation": string|null, "hint": string|null, "solution": string, "prerequisite": string|null}]}`;
}
let remoteAI = false;
const blobToB64 = (b) => new Promise((res, rej) => {
  const fr = new FileReader();
  fr.onload = () => res(String(fr.result).split(",")[1]);
  fr.onerror = rej;
  fr.readAsDataURL(b);
});
async function aiCheck(blob) {
  if (sampleFn) {
    const v = await sampleFn.json(aiPrompt(), { images: [blob], modelTier: "complex" });
    return sanitizeResult(v);
  }
  if (!remoteAI) throw new Error("no_ai");
  const r = await fetch("/.netlify/functions/check", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ image: await blobToB64(blob), mime: blob.type || "image/jpeg", prompt: aiPrompt() }) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.result) {
    console.warn("AI check failed", r.status, d);
    const e = new Error(d.error || "ai_error");
    e.code = d.error === "rate_limited" ? "rate_limited" : "ai_error";
    e.detail = [r.status, d.error, d.status, d.detail].filter(Boolean).join(" · ");
    throw e;
  }
  const clean = sanitizeResult(d.result);
  if (d.signature) clean.proof = { raw: d.result, signature: d.signature };
  return clean;
}
async function detectRemoteAI() {
  if (sampleFn || !/^https?:$/.test(location.protocol)) return;
  try {
    const r = await fetch("/.netlify/functions/check");
    const d = await r.json();
    remoteAI = !!(d && d.ai);
  } catch (e) {
    remoteAI = false;
  }
  if (remoteAI) renderTMark();
}
async function checkWork(blob, isSample) {
  const btn = $("wsCheck");
  const label = btn.textContent;
  if (!sampleFn && !remoteAI) {
    if (isSample) {
      addMySub(ALI_RESULT, "ai", { local: true });
      $("wsNote").textContent = "Avtomatik tekshiruv hozir ishlamayapti, shuning uchun Alining namunasi ko'rsatildi.";
    } else $("wsNote").textContent = "Avtomatik tekshiruv hozir ishlamayapti. Ustoz ishni o'z panelida qo'lda belgilashi mumkin.";
    return;
  }
  btn.disabled = true;
  $("wsSample").disabled = true;
  btn.textContent = "AI tekshirmoqda…";
  $("wsNote").textContent = "Rasm o'qilmoqda va har bir misol tekshirilmoqda (10–30 soniya)…";
  try {
    await addMySub(await aiCheck(blob), "ai", { photoBlob: isSample ? null : blob });
    $("wsNote").textContent = "Tayyor. Natija o'qituvchi paneliga ham yuborildi.";
  } catch (e) {
    if (isSample) {
      addMySub(ALI_RESULT, "ai", { local: true });
      $("wsNote").textContent = "Tekshiruv javob bermadi, shuning uchun namuna ko'rsatildi.";
    } else $("wsNote").textContent = e && e.code === "rate_limited" ? "Hozir so'rov ko'p. Birozdan keyin yana urinib ko'ring." : "Rasmni tekshirib bo'lmadi. Yorug' joyda, to'g'ridan aniqroq rasm oling.";
  }
  btn.disabled = !workBlob;
  $("wsSample").disabled = false;
  btn.textContent = label;
}
let tBlob = null, tPhotoURL = null;
const GENERIC = [
  (t) => ({ error_type: "Hisoblashda xato", explanation: "Usul to'g'ri tanlangan, lekin hisoblashda xato bor.", hint: `Har bir qadamni qayta tekshiring: ishoralar va arifmetik amallarga e'tibor bering (${t.topic}).` }),
  (t) => ({ error_type: "Yechim tugallanmagan", explanation: "Yechim oxirigacha yetkazilmagan yoki javob yozilmagan.", hint: `Qaysi qadamda to'xtaganingizni toping va "${t.topic}" mavzusi qoidasini eslang.` })
];
const typesFor = (n) => [REF[n].err.error_type, "Hisoblashda xato", "Yechim tugallanmagan"];
function renderTMark() {
  const sel = $("wtStudent");
  if (!sel.options.length) sel.innerHTML = CLS.students.map((st) => `<option>${esc(st.name)}</option>`).join("");
  if (S.tStudent) sel.value = S.tStudent;
  const M = S.tMarks || {};
  $("wtMarks").innerHTML = WORK.tasks.map((t) => {
    const m = M[t.n] || {};
    return `<div class="mrow"><b>${t.n}.</b><span class="small">${esc(t.q)}</span><span class="seg"><button type="button" data-n="${t.n}" data-v="ok" class="${m.v === "ok" ? "on" : ""}" aria-label="${t.n}-misol to'g'ri">✓</button><button type="button" data-n="${t.n}" data-v="bad" class="${m.v === "bad" ? "on" : ""}" aria-label="${t.n}-misol xato">✗</button></span>${m.v === "bad" ? `<select data-type="${t.n}" aria-label="${t.n}-misol xato turi">${typesFor(t.n).map((x, i) => `<option value="${i}" ${(m.type | 0) === i ? "selected" : ""}>${esc(x)}</option>`).join("")}</select>` : ""}</div>`;
  }).join("");
  $("wtMarks").querySelectorAll("button[data-n]").forEach((b) => b.onclick = () => {
    S.tMarks = __spreadProps(__spreadValues({}, S.tMarks || {}), { [b.dataset.n]: { v: b.dataset.v, type: 0 } });
    renderTMark();
  });
  $("wtMarks").querySelectorAll("select[data-type]").forEach((x) => x.onchange = () => {
    S.tMarks[x.dataset.type].type = +x.value;
  });
  $("wtAI").hidden = !(sampleFn || remoteAI);
  $("wtAI").disabled = !tBlob;
}
function resultFromMarks(name) {
  const M = S.tMarks || {};
  const problems = WORK.tasks.map((t) => {
    const m = M[t.n];
    if (!m || m.v === "ok") return { n: t.n, correct: true, student_answer: null, error_step: null, error_type: null, explanation: null, hint: null, solution: REF[t.n].err.solution, prerequisite: null };
    const base = { n: t.n, correct: false, student_answer: null, error_step: null, solution: REF[t.n].err.solution };
    if (!m.type) {
      const e = REF[t.n].err;
      return __spreadProps(__spreadValues({}, base), { error_type: e.error_type, explanation: e.explanation, hint: e.hint, prerequisite: e.prerequisite });
    }
    return __spreadProps(__spreadValues(__spreadValues({}, base), GENERIC[m.type - 1](t)), { prerequisite: null });
  });
  const ok = problems.filter((p) => p.correct).length, pre = [...new Set(problems.map((p) => p.prerequisite).filter(Boolean))];
  return { student_name: name, problems, summary: `${problems.length} misoldan ${ok} tasi to'g'ri.${pre.length ? " Takrorlash kerak: " + pre.join("; ") + "." : ""} (O'qituvchi belgiladi)` };
}
async function addTeacherSub(result, checkedBy = "manual") {
  const name = result.student_name, mine = /^Ali\b/.test(name);
  if (signedIn("teacher")) {
    try {
      const item = await saveSubmission(result, { studentName: name, checkedBy, photoBlob: tBlob });
      S.selSub = item.id;
      S.tMarks = {};
      renderWork();
      renderTMark();
      $("wtNote").textContent = `${name}: natija bazaga saqlandi. O'quvchi o'z hisobiga kirsa, uni ko'radi.`;
      $("wtDetail").scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    } catch (e) {
      $("wtNote").textContent = "Serverga saqlanmadi (" + e.message + "). Natija shu brauzerda saqlandi.";
    }
  }
  if (mine) S.subs = S.subs.filter((x) => !x.mine);
  S.subs.unshift({ id: "t" + Date.now(), mine, student: name, time: nowHM(), result, approved: false, comment: "", open: false, photo: tPhotoURL, checkedBy });
  S.selSub = S.subs[0].id;
  S.tMarks = {};
  renderWork();
  renderTMark();
  $("wtNote").textContent = `${name}: natija saqlandi${mine ? " va O'quvchi panelida ko'rinadi" : ""}. Pastda tekshiring, tasdiqlang yoki izoh yozing.`;
  $("wtDetail").scrollIntoView({ behavior: "smooth", block: "start" });
}
function setPanel(p) {
  S.panel = p;
  document.querySelectorAll("[data-panel]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.panel === p));
  document.querySelectorAll("nav a[data-p]").forEach((a) => {
    a.hidden = !a.dataset.p.split(" ").includes(p);
  });
  renderWork();
}
;
"use strict";
$("modeAli").onclick = () => {
  S.bsbMode = "ali";
  S.analyzed = false;
  renderBSB();
};
$("modeMe").onclick = () => {
  S.bsbMode = "me";
  S.analyzed = false;
  renderBSB();
};
$("analyze").onclick = () => {
  S.analyzed = true;
  renderBSB();
  $("analysis").scrollIntoView({ behavior: "smooth", block: "start" });
};
$("ckPhoto").onclick = () => setCk("photo");
$("ckText").onclick = () => setCk("text");
$("photo").onchange = (e) => {
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  photoBlob = f;
  const img = $("preview");
  img.src = URL.createObjectURL(f);
  img.hidden = false;
  $("readPhoto").disabled = false;
};
$("readPhoto").onclick = readPhoto;
$("sampleAli").onclick = () => {
  S.photoAns = { name: "Ali, 7B (namuna)", answers: [...ALI], note: null };
  S.approved = false;
  renderPhotoRes();
};
$("sampleEssay").onclick = () => {
  $("essay").value = SAMPLE_ESSAY;
  S.essay = SAMPLE_ESSAY;
};
$("essay").oninput = (e) => {
  S.essay = e.target.value;
};
$("checkText").onclick = checkText;
$("week").oninput = (e) => {
  S.week = +e.target.value;
  S.tasks = null;
  renderPlan();
};
$("genTasks").onclick = genTasks;
$("colorBy").onchange = (e) => {
  S.color = e.target.value;
  renderMap();
};
$("tiles").addEventListener("click", (e) => {
  const g = e.target.closest("g[data-r]");
  if (g) {
    S.region = g.dataset.r;
    renderMap();
  }
});
$("tiles").addEventListener("keydown", (e) => {
  const g = e.target.closest("g[data-r]");
  if (g && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    S.region = g.dataset.r;
    renderMap();
  }
});
$("askForm").onsubmit = (e) => {
  e.preventDefault();
  send($("askInput").value);
};
$("askInput").oninput = (e) => {
  S.draft = e.target.value;
};
$("newChat").onclick = () => {
  if (!busy) {
    S.chats[S.role] = [];
    renderLog();
  }
};
$("toTutor").onclick = (e) => {
  e.preventDefault();
  startChat("tutor", "BSB'da kasrlar bo'yicha 5 ta xato qildim. Kasrlarni qo'shishni bosqichma-bosqich tushuntiring.");
};
addEventListener("hashchange", route);
document.querySelectorAll("[data-panel]").forEach((b) => b.onclick = () => {
  setPanel(b.dataset.panel);
  const a = document.querySelector(`nav a[href="#${S.tab}"]`);
  if (!a || a.hidden) go("work");
});
$("wsPhoto").onchange = async (e) => {
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  $("wsPreview").src = URL.createObjectURL(f);
  $("wsPreview").hidden = false;
  workBlob = await shrinkImage(f);
  $("wsCheck").disabled = false;
  $("wsNote").textContent = 'Rasm tayyor. "AI bilan tekshirish" tugmasini bosing.';
};
$("wtStudent").onchange = (e) => {
  S.tStudent = e.target.value;
};
$("wtPhoto").onchange = async (e) => {
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  tPhotoURL = URL.createObjectURL(f);
  $("wtPreview").src = tPhotoURL;
  $("wtPreview").hidden = false;
  tBlob = await shrinkImage(f);
  renderTMark();
  $("wtNote").textContent = sampleFn || remoteAI ? "Rasm tayyor. AI bilan tekshiring yoki o'ngda o'zingiz belgilang." : "Rasm tayyor. O'ngda har bir misolni belgilang va saqlang.";
};
$("wsTypedCheck").onclick = checkTyped;
$("wtExport").onclick = downloadClassCsv;
$("tgLinkBtn").onclick = telegramLink;
$("wtTgSetup").onclick = telegramSetup;
$("wtTgSend").onclick = telegramSend;
$("wtSave").onclick = () => {
  const M = S.tMarks || {};
  const left = WORK.tasks.filter((t) => !M[t.n]).map((t) => t.n);
  if (left.length) {
    $("wtNote").textContent = `Avval barcha misollarni belgilang: ${left.join(", ")}-misol.`;
    return;
  }
  addTeacherSub(resultFromMarks($("wtStudent").value), "manual");
};
$("wtAI").onclick = async () => {
  if (!tBlob || !(sampleFn || remoteAI)) return;
  const b = $("wtAI");
  b.disabled = true;
  b.textContent = "AI tekshirmoqda…";
  $("wtNote").textContent = "Rasm o'qilmoqda (10–30 soniya)…";
  try {
    const r = await aiCheck(tBlob);
    r.student_name = $("wtStudent").value;
    await addTeacherSub(r, "ai");
  } catch (e) {
    $("wtNote").textContent = e.code === "rate_limited" ? "Hozir so'rov ko'p. Bir daqiqadan keyin yana urinib ko'ring." : "Rasmni avtomatik tekshirib bo'lmadi. O'ngda har bir misolni o'zingiz belgilang." + (e.detail ? " (" + e.detail + ")" : "");
  }
  b.textContent = "AI bilan tekshirish";
  b.disabled = !tBlob;
};
$("wsCheck").onclick = () => {
  if (workBlob) checkWork(workBlob, false);
};
$("wsSample").onclick = async () => {
  const b = await drawAliWork();
  checkWork(b, true);
};
function start(saved) {
  var _a2, _b2, _c2;
  if (saved && saved.chats) S = __spreadValues(__spreadValues({}, S), saved);
  $("askInput").value = S.draft || "";
  $("essay").value = S.essay || "";
  if (!S.subs) S.subs = JSON.parse(JSON.stringify(SEED_SUBS));
  S.tMarks = S.tMarks || {};
  route();
  setPanel(S.panel || "student");
  renderHome();
  renderBSB();
  setCk(S.ck);
  renderPhotoRes();
  renderTextRes();
  renderPlan();
  renderTeacher();
  renderStudent();
  renderParent();
  renderMap();
  renderAgents();
  renderTMark();
  renderTyped();
  (_b2 = (_a2 = window.claude) == null ? void 0 : _a2.hot) == null ? void 0 : _b2.snapshot(() => S);
  if ((_c2 = window.claude) == null ? void 0 : _c2.use) window.claude.use("sample").then((f) => {
    sampleFn = f;
    sampleState = f ? "ok" : null;
    renderLog();
    renderTMark();
    if (!f) detectRemoteAI();
  }).catch(() => {
    sampleState = null;
    renderLog();
  });
  else {
    sampleState = null;
    renderLog();
  }
  detectRemoteAI();
  detectRemoteChat();
  initAuth().then(loadTelegram);
}
((_b = (_a = window.claude) == null ? void 0 : _a.hot) == null ? void 0 : _b.ready) ? window.claude.hot.ready(start) : start((_e = (_d = (_c = window.claude) == null ? void 0 : _c.hot) == null ? void 0 : _d.data) != null ? _e : {});
["wtNote", "wsNote"].forEach((id) => {
  const el = document.getElementById(id);
  if (!el || !window.MutationObserver) return;
  let last = el.textContent;
  new MutationObserver(() => {
    const t = el.textContent.trim(), working = t.endsWith("…");
    el.classList.toggle("busy", working);
    if (t && t !== last && !working && !/^(Rasm tayyor|Фото готово)/.test(t)) toast(t, /saqlanmadi|olmadi|bo'lmadi|ishlamayapti|javob bermadi|ulanmagan|so'rov ko'p|^Avval|не сохранено|не удалось|не работает|не ответил|не подключ|много запросов|^Сначала/i.test(t) ? "err" : "");
    last = t;
  }).observe(el, { childList: true, characterData: true, subtree: true });
});
const hdr = document.querySelector("header");
addEventListener("scroll", () => hdr.classList.toggle("scrolled", scrollY > 4), { passive: true });
(function watchForUpdates() {
  const meta = document.querySelector('meta[name="eduzeer-version"]');
  if (!meta || !/^https?:$/.test(location.protocol) || !window.fetch) return;
  const mine = meta.content;
  let shown = false;
  async function check() {
    if (shown || document.hidden) return;
    try {
      const r = await fetch("/version.json?t=" + Date.now(), { cache: "no-store" });
      if (!r.ok) return;
      const d = await r.json();
      if (d.version && d.version !== mine) showUpdate();
    } catch (e) {
    }
  }
  function showUpdate() {
    shown = true;
    const bar = document.createElement("div");
    bar.className = "updbar";
    bar.setAttribute("role", "status");
    bar.innerHTML = `<span>${esc(tr("Saytning yangi versiyasi chiqdi."))}</span><button class="btn small" type="button">${esc(tr("Yangilash"))}</button>`;
    bar.querySelector("button").onclick = () => location.reload();
    document.body.appendChild(bar);
  }
  setInterval(check, 3 * 60 * 1e3);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) check();
  });
})();
