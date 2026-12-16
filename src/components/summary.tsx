import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { Booking, formatDate } from '@/booking';
import { catalog, money, total } from '@/catalog';
import { photos } from '@/components/dishes';
import { Icon, ui } from '@/components/ui';
import { useApp } from '@/state';
import { colors, shared } from '@/theme';

const labels = {
  confirmed: { en: 'Confirmed', ru: 'Подтверждена', uz: 'Tasdiqlangan' },
  requested: { en: 'Requested', ru: 'На рассмотрении', uz: 'So‘rov yuborilgan' },
  cancelled: { en: 'Cancelled', ru: 'Отменена', uz: 'Bekor qilingan' },
  table: { en: 'Table', ru: 'Стол', uz: 'Stol' },
  guests: { en: 'Guests', ru: 'Гостей', uz: 'Mehmonlar' },
  reference: { en: 'Confirmation number', ru: 'Номер брони', uz: 'Bron raqami' },
  tableOnly: { en: 'Table only', ru: 'Без предзаказа', uz: 'Faqat stol' },
};

export function Summary({ booking, compact = false }: { booking: Booking; compact?: boolean }) {
  const { t, lang } = useApp();
  const items = booking.preOrder?.items ?? [];
  const confirmed = booking.status === 'confirmed';

  return (
    <View style={ui.card}>
      <View style={[ui.row, styles.between]}>
        <View style={styles.reference}>
          {!compact && <Text style={ui.muted}>{labels.reference[lang]}</Text>}
          <Text selectable={!compact} style={ui.strong}>{booking.confirmationNumber}</Text>
        </View>
        <Text style={[styles.badge, confirmed && styles.confirmed]}>{labels[booking.status][lang]}</Text>
      </View>
      <View style={ui.rule} />
      <View style={ui.row}>
        {compact && items.length > 0
          ? <Image source={photos[items[0].id]} style={styles.photo} aria-hidden />
          : <Icon name="bookings" />}
        <View style={styles.visit}>
          <Text style={shared.label}>{formatDate(booking.date, lang)}</Text>
          <Text style={ui.strong}>{booking.time}</Text>
        </View>
        {compact && <Icon name="next" size={18} />}
      </View>
      <View style={[ui.row, styles.between]}>
        <View style={ui.row}>
          <Icon name="table" />
          <Text style={ui.body}>{labels.table[lang]} {booking.table}</Text>
        </View>
        <View style={ui.row}>
          <Icon name="guests" />
          <Text style={ui.body}>{labels.guests[lang]} {booking.guests}</Text>
        </View>
      </View>
      {items.length > 0 ? (
        <>
          <View style={ui.rule} />
          {!compact && <Text style={ui.muted}>{t('order')}</Text>}
          {items.map(({ id, quantity }) => (
            <View style={[ui.row, styles.between]} key={id}>
              <Text style={ui.body}>{quantity} × {catalog[id].name[lang]}</Text>
              {!compact && <Text style={ui.body}>{money(catalog[id].price * quantity)}</Text>}
            </View>
          ))}
        </>
      ) : <Text style={ui.muted}>{labels.tableOnly[lang]}</Text>}
      {!compact && (
        <>
          <View style={ui.rule} />
          <View style={[ui.row, styles.between]}>
            <Text style={shared.label}>{t('total')}</Text>
            <Text style={ui.strong}>{money(total(items))}</Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  reference: { gap: 4 },
  between: { justifyContent: 'space-between', flexWrap: 'wrap', rowGap: 6 },
  badge: {
    color: colors.burgundy, backgroundColor: '#F9E3DD', borderRadius: 14, overflow: 'hidden',
    paddingHorizontal: 10, paddingVertical: 6, fontFamily: 'Inter', fontSize: 13,
  },
  confirmed: { color: '#315323', backgroundColor: '#DEECCF' },
  visit: { flex: 1, gap: 4 },
  photo: { width: 64, height: 56, borderRadius: 12 },
});
