import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon, Screen, ui } from '@/components/ui';
import { useApp } from '@/state';
import { colors, shared } from '@/theme';

export default function HelpScreen() {
  const { lang, t } = useApp();
  const [open, setOpen] = useState<number | null>(0);

  const questions = {
    en: [
      ['How do I book a table?', 'On Home, tap Book a Table. Pick a date, time and number of guests, then choose a green table. Add food or skip it, enter demo details and confirm. Your reference appears in My Bookings.'],
      ['When can I visit?', 'We open daily from 11:00 to 23:00 Tashkent time. Visits last 90 minutes and start every half hour. The last seating is at 21:30.'],
      ['What do the table colors mean?', 'Green tables are available. Red tables are occupied and grey ones are too small for your group. Gold marks the table you selected.'],
      ['What if no table is free?', 'Choose a suggested time to check availability again. If there are no options, try another date.'],
      ['When can I pre-order?', t('cutoff')],
      ['How do I cancel?', 'Before your visit starts, open the reservation in My Bookings and confirm cancellation. This frees the table and removes any pre-order from the kitchen.'],
      ['Is this a real reservation?', t('demo')],
    ],
    ru: [
      ['Как забронировать стол?', 'На главной нажмите «Забронировать стол». Укажите дату, время и число гостей. Выберите зелёный стол. Добавьте блюда или пропустите этот шаг, введите вымышленные данные и подтвердите бронь. Номер появится в разделе «Мои брони».'],
      ['Когда можно прийти?', 'Мы открыты ежедневно с 11:00 до 23:00 по ташкентскому времени. Бронь действует 90 минут. Время начала можно выбрать с шагом в полчаса, самое позднее — 21:30.'],
      ['Что означают цвета столов?', 'Зелёные столы свободны, красные заняты. За серыми столами мало мест для вашей компании. Выбранный стол выделен золотым.'],
      ['Как быть, если нет мест?', 'Выберите предложенное время, чтобы снова проверить наличие мест. Если вариантов нет, попробуйте другую дату.'],
      ['Когда можно сделать предзаказ?', t('cutoff')],
      ['Как отменить бронь?', 'До начала визита откройте нужную запись в разделе «Мои брони» и подтвердите отмену. Стол освободится, а предзаказ исчезнет из списка на кухне.'],
      ['Это настоящая бронь?', t('demo')],
    ],
    uz: [
      ['Stolni qanday band qilaman?', 'Asosiy sahifada «Stol band qilish» tugmasini bosing. Sana, vaqt va mehmonlar sonini belgilang. Yashil stolni tanlang. Taom qo‘shing yoki bu bosqichni o‘tkazib yuboring. To‘qima ma’lumotlarni kiriting va bronni tasdiqlang. Bron raqami «Bronlarim» bo‘limida ko‘rinadi.'],
      ['Qachon kelishim mumkin?', 'Har kuni Toshkent vaqti bilan 11:00 dan 23:00 gacha ochiqmiz. Bron 90 daqiqa amal qiladi. Boshlanish vaqtini har yarim soatda tanlash mumkin. Eng kech vaqt — 21:30.'],
      ['Stol ranglari nimani bildiradi?', 'Yashil stollar bo‘sh, qizillari band. Kulrang stollarda guruhingizga joy yetmaydi. Siz tanlagan stol oltin rangda ko‘rinadi.'],
      ['Bo‘sh stol bo‘lmasa nima qilaman?', 'Bo‘sh joylarni qayta tekshirish uchun taklif qilingan vaqtlardan birini tanlang. Boshqa vaqt bo‘lmasa, boshqa sanani sinab ko‘ring.'],
      ['Qachon oldindan buyurtma bersam bo‘ladi?', t('cutoff')],
      ['Bronni qanday bekor qilaman?', 'Tashrif boshlanishidan oldin «Bronlarim» bo‘limida bronni oching va bekor qilishni tasdiqlang. Stol bo‘shaydi va buyurtma oshxona ro‘yxatidan o‘chadi.'],
      ['Bu haqiqiy bronmi?', t('demo')],
    ],
  }[lang];

  return (
    <Screen tab title={t('help')}>
      {questions.map(([question, answer], index) => {
        const expanded = open === index;
        return (
          <View key={question} style={[ui.card, styles.card, expanded && styles.open]}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded }}
              onPress={() => setOpen(expanded ? null : index)}
              style={({ pressed }) => [ui.row, styles.question, pressed && shared.pressed]}>
              <Text style={[expanded ? ui.strong : shared.label, styles.text]}>{question}</Text>
              <Icon name={expanded ? 'minus' : 'plus'} size={19} />
            </Pressable>
            {expanded && <Text style={[ui.body, styles.answer]}>{answer}</Text>}
          </View>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { padding: 0, gap: 0 },
  open: { borderColor: colors.divider },
  question: { minHeight: 62, padding: 16 },
  text: { flex: 1 },
  answer: { paddingHorizontal: 16, paddingBottom: 18 },
});
