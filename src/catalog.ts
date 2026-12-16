type Localized = { en: string; ru: string; uz: string };

export const categories = {
  all: { en: 'All', ru: 'Все', uz: 'Barchasi' },
  mains: { en: 'Main Dishes', ru: 'Основные блюда', uz: 'Asosiy taomlar' },
  salads: { en: 'Salads', ru: 'Салаты', uz: 'Salatlar' },
  soups: { en: 'Soups', ru: 'Супы', uz: 'Sho‘rvalar' },
  bakery: { en: 'Bakery', ru: 'Выпечка', uz: 'Pishiriqlar' },
  drinks: { en: 'Drinks', ru: 'Напитки', uz: 'Ichimliklar' },
  desserts: { en: 'Desserts', ru: 'Десерты', uz: 'Shirinliklar' },
};

export type Category = keyof typeof categories;
export type MenuItem = {
  category: Exclude<Category, 'all'>;
  price: number;
  preparationTime: number;
  name: Localized;
  description: Localized;
};

export const catalog = {
  plov: {
    category: 'mains',
    price: 45000,
    preparationTime: 60,
    name: { en: 'Plov', ru: 'Плов', uz: 'Osh' },
    description: {
      en: 'Rice cooked in a kazan with tender lamb, sweet carrots, garlic and cumin.',
      ru: 'Рис с нежной бараниной, сладкой морковью, чесноком и зирой. Готовим в казане.',
      uz: 'Qozonda qo‘y go‘shti, shirin sabzi, sarimsoq va zira bilan damlangan osh.',
    },
  },
  achichuk: {
    category: 'salads',
    price: 15000,
    preparationTime: 10,
    name: { en: 'Achichuk Salad', ru: 'Салат Ачичук', uz: 'Achchiq-chuchuk' },
    description: {
      en: 'Juicy tomatoes, thinly sliced onion, fresh herbs and green chili. A classic pairing for plov.',
      ru: 'Сочные помидоры, тонко нарезанный лук, зелень и острый перец. Отлично подходит к плову.',
      uz: 'Sersuv pomidor, yupqa to‘g‘ralgan piyoz, ko‘katlar va achchiq qalampir. Oshga juda mos.',
    },
  },
  manti: {
    category: 'mains',
    price: 35000,
    preparationTime: 40,
    name: { en: 'Manti', ru: 'Манты', uz: 'Manti' },
    description: {
      en: 'Hand-folded dumplings filled with chopped beef and onion, steamed until tender.',
      ru: 'Манты ручной лепки с рубленой говядиной и луком. Готовим на пару.',
      uz: 'Mayda to‘g‘ralgan mol go‘shti va piyoz solib, qo‘lda tugilgan va bug‘da pishirilgan manti.',
    },
  },
  shashlik: {
    category: 'mains',
    price: 30000,
    preparationTime: 25,
    name: { en: 'Shashlik', ru: 'Шашлык', uz: 'Shashlik' },
    description: {
      en: 'Marinated lamb skewers grilled over charcoal and served with sliced onion.',
      ru: 'Шашлык из маринованной баранины на углях. Подаём с нарезанным луком.',
      uz: 'Ziravorlarda marinadlangan va cho‘g‘da pishirilgan qo‘y go‘shti. Piyoz bilan tortiladi.',
    },
  },
  lagman: {
    category: 'mains',
    price: 38000,
    preparationTime: 30,
    name: { en: 'Lagman', ru: 'Лагман', uz: 'Lag‘mon' },
    description: {
      en: 'Hand-pulled noodles with beef, bell peppers and a rich tomato sauce.',
      ru: 'Домашняя тянутая лапша с говядиной и сладким перцем в густом томатном соусе.',
      uz: 'Qo‘lda cho‘zilgan lag‘mon, mol go‘shti, bulg‘or qalampiri va quyuq pomidor qaylasi.',
    },
  },
  samsa: {
    category: 'bakery',
    price: 12000,
    preparationTime: 30,
    name: { en: 'Samsa', ru: 'Самса', uz: 'Somsa' },
    description: {
      en: 'Golden, flaky pastry baked with a juicy beef and onion filling.',
      ru: 'Румяная слоёная самса с сочной начинкой из говядины и лука.',
      uz: 'Mol go‘shti va piyoz solib, qizartirib pishirilgan qatlama somsa.',
    },
  },
  shurpa: {
    category: 'soups',
    price: 32000,
    preparationTime: 45,
    name: { en: 'Shurpa', ru: 'Шурпа', uz: 'Sho‘rva' },
    description: {
      en: 'Slow-simmered lamb broth with potatoes, carrots and fresh herbs.',
      ru: 'Наваристый бульон из баранины с картофелем, морковью и свежей зеленью.',
      uz: 'Qo‘y go‘shti, kartoshka va sabzi bilan mildiratib pishirilgan ko‘katli sho‘rva.',
    },
  },
  bread: {
    category: 'bakery',
    price: 6000,
    preparationTime: 10,
    name: { en: 'Tandoor Bread', ru: 'Лепёшка из тандыра', uz: 'Tandir non' },
    description: {
      en: 'Traditional round Uzbek bread with a crisp stamped center and a soft, warm rim.',
      ru: 'Традиционная узбекская лепёшка с хрустящей узорчатой серединкой и мягкими краями.',
      uz: 'O‘rtasiga naqsh bosilgan, chetlari yumshoq, tandirda yopilgan issiq non.',
    },
  },
  tea: {
    category: 'drinks',
    price: 8000,
    preparationTime: 5,
    name: { en: 'Green Tea', ru: 'Зелёный чай', uz: 'Ko‘k choy' },
    description: {
      en: 'A pot of freshly brewed loose-leaf green tea served with traditional piyola cups.',
      ru: 'Чайник свежезаваренного листового зелёного чая с традиционными пиалами.',
      uz: 'Yangi damlangan bir choynak ko‘k choy. Piyolalar bilan tortiladi.',
    },
  },
  compote: {
    category: 'drinks',
    price: 10000,
    preparationTime: 5,
    name: { en: 'Fruit Compote', ru: 'Фруктовый компот', uz: 'Mevali kompot' },
    description: {
      en: 'A glass of homemade sour cherry compote, lightly sweetened and served chilled.',
      ru: 'Стакан прохладного домашнего компота из вишни с добавлением сахара.',
      uz: 'Olchadan ozgina shakar qo‘shib tayyorlangan bir stakan salqin uy kompoti.',
    },
  },
  baklava: {
    category: 'desserts',
    price: 22000,
    preparationTime: 10,
    name: { en: 'Baklava', ru: 'Пахлава', uz: 'Paxlava' },
    description: {
      en: 'Delicate layers of crisp pastry with chopped nuts and honey syrup.',
      ru: 'Тонкие хрустящие слои теста с рублеными орехами и медовым сиропом.',
      uz: 'Yupqa qatlamli xamir, maydalangan yong‘oq va asal sharbati bilan tayyorlangan paxlava.',
    },
  },
  chakchak: {
    category: 'desserts',
    price: 18000,
    preparationTime: 10,
    name: { en: 'Chak-chak', ru: 'Чак-чак', uz: 'Chak-chak' },
    description: {
      en: 'Tiny pieces of fried dough tossed in warm honey and topped with nuts.',
      ru: 'Маленькие кусочки обжаренного теста с тёплым мёдом и орехами.',
      uz: 'Qizartirib qovurilgan mayda xamir bo‘laklari, iliq asal va yong‘oqdan tayyorlangan shirinlik.',
    },
  },
} satisfies Record<string, MenuItem>;

export type DishId = keyof typeof catalog;
export type OrderItem = { id: DishId; quantity: number };
export const dishIds = Object.keys(catalog) as DishId[];

export function total(items: OrderItem[]) {
  return items.reduce((sum, item) => sum + catalog[item.id].price * item.quantity, 0);
}

export function money(amount: number) {
  return amount.toLocaleString('en-US') + ' UZS';
}
