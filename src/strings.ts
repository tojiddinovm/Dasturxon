export const languages = { en: 'English', ru: 'Русский', uz: 'O‘zbekcha' };
export type Language = keyof typeof languages;

const labels = {
  home: ['Home', 'Главная', 'Asosiy'],
  menu: ['Menu', 'Меню', 'Menyu'],
  bookings: ['My Bookings', 'Мои брони', 'Bronlarim'],
  favorites: ['Favorites', 'Избранное', 'Sevimlilar'],
  settings: ['Settings', 'Настройки', 'Sozlamalar'],
  language: ['Language', 'Язык', 'Til'],
  about: ['About Restaurant', 'О ресторане', 'Restoran haqida'],
  help: ['Help', 'Помощь', 'Yordam'],
  kitchen: ['Simulated Kitchen', 'Кухня (демо)', 'Oshxona (demo)'],
  open: ['Open menu', 'Открыть меню', 'Menyuni ochish'],
  close: ['Close menu', 'Закрыть меню', 'Menyuni yopish'],
  back: ['Back', 'Назад', 'Orqaga'],
  book: ['Book a Table', 'Забронировать стол', 'Stol band qilish'],
  viewMenu: ['View Menu', 'Смотреть меню', 'Menyuni ko‘rish'],
  hours: ['Open daily', 'Ежедневно', 'Har kuni'],
  auto: ['Play slideshow', 'Автопоказ фото', 'Rasmlarni avtomatik almashtirish'],
  version: ['App version', 'Версия', 'Ilova versiyasi'],
  aboutText: [
    'Dasturxon brings the Uzbek table to life at Silk Road Kitchen, a family restaurant in Tashkent. Explore the menu, choose a seat and plan a meal together.',
    'Dasturxon знакомит с узбекской кухней семейного ресторана Silk Road Kitchen в Ташкенте. Посмотрите меню, выберите стол и заранее составьте заказ.',
    'Dasturxon sizni Toshkentdagi Silk Road Kitchen oilaviy restoranining o‘zbek taomlari bilan tanishtiradi. Menyuni ko‘ring, stol tanlang va oldindan buyurtma bering.',
  ],
  demo: [
    'This demo saves bookings only on this device. Use a fictional name and phone number. No real reservation or payment is made.',
    'Демоверсия сохраняет брони только на этом устройстве. Укажите вымышленные имя и телефон. Реального бронирования и оплаты нет.',
    'Demo bronlarni faqat shu qurilmada saqlaydi. To‘qima ism va telefon raqamini kiriting. Haqiqiy bron va to‘lov amalga oshirilmaydi.',
  ],
  saveError: ['Couldn’t save changes. Please try again.', 'Не удалось сохранить. Повторите попытку.', 'Saqlab bo‘lmadi. Qayta urinib ko‘ring.'],
  readError: ['Couldn’t open saved data.', 'Не удалось загрузить данные.', 'Saqlangan ma’lumotlar ochilmadi.'],
  retry: ['Retry', 'Повторить', 'Qayta urinish'],
  less: ['Decrease quantity', 'Уменьшить количество', 'Kamaytirish'],
  more: ['Increase quantity', 'Увеличить количество', 'Ko‘paytirish'],
  order: ['Pre-order', 'Предзаказ', 'Oldindan buyurtma'],
  total: ['Total', 'Итого', 'Jami'],
  addMore: ['Add More Dishes', 'Добавить блюда', 'Yana taom qo‘shish'],
  remove: ['Remove', 'Убрать', 'Olib tashlash'],
  next: ['Continue', 'Продолжить', 'Davom etish'],
  skip: ['Skip Pre-order', 'Без предзаказа', 'Buyurtmasiz davom etish'],
  change: ['Change visit', 'Изменить визит', 'Tashrifni o‘zgartirish'],
  confirm: ['Confirm Booking', 'Подтвердить бронь', 'Bronni tasdiqlash'],
  success: ['Booking Confirmed', 'Бронь подтверждена', 'Bron tasdiqlandi'],
  myVisits: ['Go to My Bookings', 'К моим броням', 'Bronlarimga o‘tish'],
  name: ['Name', 'Имя', 'Ism'],
  phone: ['Phone number', 'Телефон', 'Telefon raqami'],
  table: ['Table', 'Стол', 'Stol'],
  guests: ['Guests', 'Гости', 'Mehmonlar'],
  invalidContact: [
    'Enter a name and a demo phone number with 7–15 digits.',
    'Укажите имя и вымышленный номер телефона из 7–15 цифр.',
    'Ism va 7–15 raqamdan iborat to‘qima telefon raqamini kiriting.',
  ],
  invalidVisit: ['Choose a future date and time.', 'Выберите дату и время в будущем.', 'Kelgusi sana va vaqtni tanlang.'],
  invalidOrder: ['Check your dishes.', 'Проверьте заказ.', 'Buyurtmani tekshiring.'],
  unavailable: [
    'This table is unavailable. Please choose again.',
    'Этот стол недоступен. Выберите другой.',
    'Bu stolni band qilib bo‘lmaydi. Boshqasini tanlang.',
  ],
  optional: [
    'Choose dishes for your table or continue without food.',
    'Выберите блюда к вашему приходу или продолжите без предзаказа.',
    'Taomlarni tanlang yoki buyurtmasiz davom eting.',
  ],
  cutoff: [
    'Pre-order at least two hours before arrival. Choose a later time or book without food.',
    'Предзаказ доступен минимум за два часа до визита. Выберите время позже или забронируйте без еды.',
    'Taomni kamida ikki soat oldin buyurtma qiling. Keyinroq vaqt tanlang yoki taomsiz bron qiling.',
  ],
} as const;

export type Label = keyof typeof labels;

export function translate(lang: Language, key: Label) {
  return labels[key][lang === 'en' ? 0 : lang === 'ru' ? 1 : 2];
}
