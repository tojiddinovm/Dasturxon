import { StyleSheet, Text, View } from 'react-native';

import { cookingStartTime, formatDate, kitchenOrders } from '@/booking';
import { catalog } from '@/catalog';
import { Icon, Screen, ui } from '@/components/ui';
import { useApp } from '@/state';
import { colors, shared } from '@/theme';

const labels = {
  arrival: { en: 'Arrival', ru: 'Приход гостей', uz: 'Kelish vaqti' },
  start: { en: 'Start cooking', ru: 'Начало готовки', uz: 'Tayyorlashni boshlash' },
  table: { en: 'Table', ru: 'Стол', uz: 'Stol' },
  empty: { en: 'No active pre-orders', ru: 'Нет активных предзаказов', uz: 'Faol buyurtmalar yo‘q' },
};

export default function KitchenScreen() {
  const { bookings, now, lang, t } = useApp();
  const orders = kitchenOrders(bookings, now);

  return (
    <Screen title={t('kitchen')}>
      {orders.length === 0 && (
        <View style={styles.empty}>
          <Icon name="kitchen" size={44} />
          <Text style={[shared.label, styles.message]}>{labels.empty[lang]}</Text>
        </View>
      )}
      {orders.map(booking => {
        const order = booking.preOrder;
        if (!order) return null;
        return (
          <View key={booking.confirmationNumber} style={ui.card}>
            <View style={[ui.row, styles.between]}>
              <Text style={ui.strong}>{labels.table[lang]} {booking.table}</Text>
              <Text style={ui.body}>{formatDate(booking.date, lang)}</Text>
            </View>
            <View style={[ui.row, styles.times]}>
              <View style={styles.time}>
                <Text style={ui.muted}>{labels.start[lang]}</Text>
                <Text style={styles.start}>{order.cookingStartTime}</Text>
              </View>
              <View style={styles.time}>
                <Text style={ui.muted}>{labels.arrival[lang]}</Text>
                <Text style={styles.arrival}>{booking.time}</Text>
              </View>
            </View>
            {order.items.map(item => (
              <View key={item.id} style={[ui.row, styles.between]}>
                <View style={ui.row}>
                  <Icon name="clock" size={18} />
                  <Text style={ui.strong}>{cookingStartTime(booking.time, [item])}</Text>
                </View>
                <Text style={ui.body}>{item.quantity} × {catalog[item.id].name[lang]}</Text>
              </View>
            ))}
          </View>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  empty: { alignItems: 'center', gap: 18, paddingTop: 54 },
  message: { color: colors.muted, textAlign: 'center' },
  between: { flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 4 },
  times: {
    alignItems: 'flex-end', flexWrap: 'wrap', borderRadius: 12,
    backgroundColor: colors.cream, padding: 12,
  },
  time: { flexBasis: 90, flexGrow: 1, gap: 3 },
  start: { ...ui.strong, fontSize: 23 },
  arrival: { ...shared.label, fontSize: 23 },
});
