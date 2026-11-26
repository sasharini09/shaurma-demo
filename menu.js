/*
  МЕНЮ ЗАВЕДЕНИЯ
  Здесь хранятся все блюда. Чтобы изменить меню, правь только этот файл:
  - name        — название блюда
  - desc        — состав
  - tags        — значки: "hit" (хит), "new" (новинка), "spicy" (острое), "veg" (без мяса)
  - available   — true, если блюдо есть сегодня; false — покажется как «закончилось»
  - sizes       — варианты размера: подпись, вес/объём и цена в рублях
  - art         — какую картинку рисовать: wrap, cheese, plate, fries, drink, sauce
  - photo       — ФОТО блюда. Если указано, вместо рисунка покажется фото.

  КАК ВСТАВИТЬ ФОТО:
  1. Создай рядом с index.html папку img и положи туда фото (например img/classic.jpg).
  2. В нужном блюде ниже убери «// » перед строкой photo и впиши имя своего файла.
     Было:   // photo: "img/classic.jpg",
     Стало:  photo: "img/classic.jpg",
  3. Сохрани файл и обнови страницу в браузере (F5).
  Чтобы вернуть рисунок — снова поставь «// » в начало строки photo.
  Лучше всего подходят квадратные или горизонтальные фото, примерно 800×600.
*/

const CAFE = {
  name: "Жар & Лаваш",
  phone: "+7 (999) 123-45-67",
  phoneRaw: "+79991234567",
  whatsapp: "79991234567",
  telegram: "zhar_lavash_demo",
  address: "Москва, Чистопрудный бульвар, 14",
  coords: [55.7623, 37.6406], // широта, долгота точки на карте
  open: 10,   // открываемся в 10:00
  close: 23,  // закрываемся в 23:00
  deliveryFrom: 700, // минимальная сумма для доставки
  // heroPhoto: "img/hero.jpg", // большое фото на первом экране (убери «// » в начале, чтобы включить)
};

const CATEGORIES = [
  { id: "shawarma", title: "Шаурма" },
  { id: "plates", title: "На тарелке" },
  { id: "sides", title: "Закуски" },
  { id: "drinks", title: "Напитки" },
  { id: "sauces", title: "Соусы" },
];

const MENU = [
  {
    id: "classic", cat: "shawarma", art: "wrap",
    // photo: "img/classic.jpg",
    name: "Классическая с курицей",
    desc: "Курица на углях, свежие огурцы и помидоры, капуста, маринованный лук, фирменный чесночный соус, тонкий лаваш.",
    tags: ["hit"], available: true,
    sizes: [
      { label: "Стандарт", weight: "320 г", price: 290 },
      { label: "Большая", weight: "450 г", price: 390 },
      { label: "В сырном лаваше", weight: "350 г", price: 340 },
    ],
  },
  {
    id: "beef", cat: "shawarma", art: "wrap",
    // photo: "img/beef.jpg",
    name: "Говядина по-восточному",
    desc: "Говядина, обжаренная на углях, печёный перец, помидоры, кинза, лук с сумахом, соус тахини.",
    tags: [], available: true,
    sizes: [
      { label: "Стандарт", weight: "330 г", price: 360 },
      { label: "Большая", weight: "470 г", price: 470 },
      { label: "В сырном лаваше", weight: "360 г", price: 410 },
    ],
  },
  {
    id: "cheesy", cat: "shawarma", art: "cheese",
    // photo: "img/cheesy.jpg",
    name: "Сырная бомба",
    desc: "Двойная курица, тянущийся сыр моцарелла, картофель фри внутри, огурцы, сырный соус, запечена в сырном лаваше.",
    tags: ["hit", "new"], available: true,
    sizes: [
      { label: "Стандарт", weight: "380 г", price: 380 },
      { label: "Большая", weight: "520 г", price: 490 },
    ],
  },
  {
    id: "spicy", cat: "shawarma", art: "wrap",
    // photo: "img/spicy.jpg",
    name: "Острая «Жар»",
    desc: "Курица в остром маринаде, халапеньо, свежий перец, помидоры, капуста, соус шрирача и чесночный соус.",
    tags: ["spicy"], available: true,
    sizes: [
      { label: "Стандарт", weight: "320 г", price: 310 },
      { label: "Большая", weight: "450 г", price: 410 },
      { label: "В сырном лаваше", weight: "350 г", price: 360 },
    ],
  },
  {
    id: "falafel", cat: "shawarma", art: "wrap",
    // photo: "img/falafel.jpg",
    name: "Фалафель",
    desc: "Хрустящий фалафель из нута, хумус, свежие овощи, маринованная капуста, соус тахини. Без мяса.",
    tags: ["veg"], available: true,
    sizes: [
      { label: "Стандарт", weight: "300 г", price: 280 },
      { label: "Большая", weight: "420 г", price: 370 },
    ],
  },
  {
    id: "lamb", cat: "shawarma", art: "wrap",
    // photo: "img/lamb.jpg",
    name: "Баранина с гранатом",
    desc: "Баранина на углях, зёрна граната, красный лук, зелень, йогуртовый соус с мятой.",
    tags: ["new"], available: false,
    sizes: [
      { label: "Стандарт", weight: "330 г", price: 420 },
      { label: "Большая", weight: "470 г", price: 540 },
    ],
  },
  {
    id: "plate-chicken", cat: "plates", art: "plate",
    // photo: "img/plate-chicken.jpg",
    name: "Шаурма на тарелке с курицей",
    desc: "Курица на углях, картофель фри, свежий салат, маринованный лук, два соуса на выбор, лаваш отдельно.",
    tags: [], available: true,
    sizes: [
      { label: "Обычная", weight: "400 г", price: 390 },
      { label: "Большая", weight: "550 г", price: 490 },
    ],
  },
  {
    id: "plate-mix", cat: "plates", art: "plate",
    // photo: "img/plate-mix.jpg",
    name: "Микс-тарелка на двоих",
    desc: "Курица и говядина на углях, фри, фалафель, хумус, овощи, лаваш и три соуса.",
    tags: ["hit"], available: true,
    sizes: [{ label: "На двоих", weight: "900 г", price: 890 }],
  },
  {
    id: "fries", cat: "sides", art: "fries",
    // photo: "img/fries.jpg",
    name: "Картофель фри",
    desc: "Хрустящий картофель с паприкой и морской солью.",
    tags: [], available: true,
    sizes: [
      { label: "Маленький", weight: "100 г", price: 130 },
      { label: "Большой", weight: "180 г", price: 190 },
    ],
  },
  {
    id: "cheese-fries", cat: "sides", art: "fries",
    // photo: "img/cheese-fries.jpg",
    name: "Фри с сырным соусом и беконом",
    desc: "Картофель фри, сырный соус, хрустящий бекон, зелёный лук.",
    tags: ["new"], available: true,
    sizes: [{ label: "Порция", weight: "220 г", price: 260 }],
  },
  {
    id: "nuggets", cat: "sides", art: "plate",
    // photo: "img/nuggets.jpg",
    name: "Куриные наггетсы",
    desc: "Куриное филе в панировке, соус на выбор.",
    tags: [], available: true,
    sizes: [
      { label: "6 шт", weight: "120 г", price: 190 },
      { label: "9 шт", weight: "180 г", price: 260 },
    ],
  },
  {
    id: "ayran", cat: "drinks", art: "drink",
    // photo: "img/ayran.jpg",
    name: "Айран домашний",
    desc: "Освежающий кисломолочный напиток с щепоткой соли.",
    tags: [], available: true,
    sizes: [
      { label: "0,3 л", weight: "300 мл", price: 110 },
      { label: "0,5 л", weight: "500 мл", price: 160 },
    ],
  },
  {
    id: "lemonade", cat: "drinks", art: "drink",
    // photo: "img/lemonade.jpg",
    name: "Лимонад «Тархун и лайм»",
    desc: "Домашний лимонад: тархун, лайм, газированная вода.",
    tags: ["hit"], available: true,
    sizes: [
      { label: "0,4 л", weight: "400 мл", price: 170 },
      { label: "1 л", weight: "1000 мл", price: 350 },
    ],
  },
  {
    id: "cola", cat: "drinks", art: "drink",
    // photo: "img/cola.jpg",
    name: "Кола",
    desc: "Классическая газировка в банке.",
    tags: [], available: true,
    sizes: [{ label: "Банка", weight: "330 мл", price: 120 }],
  },
  {
    id: "tea", cat: "drinks", art: "drink",
    // photo: "img/tea.jpg",
    name: "Чай с чабрецом",
    desc: "Чёрный чай с чабрецом и лимоном.",
    tags: [], available: true,
    sizes: [
      { label: "0,3 л", weight: "300 мл", price: 90 },
      { label: "0,5 л", weight: "500 мл", price: 120 },
    ],
  },
  {
    id: "garlic", cat: "sauces", art: "sauce",
    // photo: "img/garlic.jpg",
    name: "Чесночный",
    desc: "Фирменный соус на йогурте с чесноком и зеленью.",
    tags: ["hit"], available: true,
    sizes: [{ label: "Порция", weight: "40 г", price: 50 }],
  },
  {
    id: "cheese-sauce", cat: "sauces", art: "sauce",
    // photo: "img/cheese-sauce.jpg",
    name: "Сырный",
    desc: "Нежный соус из чеддера.",
    tags: [], available: true,
    sizes: [{ label: "Порция", weight: "40 г", price: 50 }],
  },
  {
    id: "sriracha", cat: "sauces", art: "sauce",
    // photo: "img/sriracha.jpg",
    name: "Шрирача",
    desc: "Острый соус из красного перца чили.",
    tags: ["spicy"], available: true,
    sizes: [{ label: "Порция", weight: "40 г", price: 50 }],
  },
  {
    // Комбо дня: показывается только в блоке «Акции», в общем меню его нет
    id: "combo", cat: "combo", art: "wrap",
    // photo: "img/combo.jpg",
    name: "Комбо дня",
    desc: "Классическая шаурма, маленький фри и айран 0,3 л.",
    tags: [], available: true,
    sizes: [{ label: "Шаурма + фри + айран", weight: "720 г", price: 449 }],
  },
];
