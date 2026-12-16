import { Text, View } from 'react-native';

import { formatDate } from '@/booking';
import { useApp } from '@/state';
import { shared } from '@/theme';
import { Icon, ui } from './ui';

export function VisitCard() {
  const { lang, t, table, visit } = useApp();
  return (
    <View style={ui.card}>
      <View style={ui.row}>
        <Icon name="bookings" />
        <Text style={[shared.label, { flex: 1 }]}>{formatDate(visit.date, lang)} · {visit.time}</Text>
      </View>
      <View style={[ui.row, { flexWrap: 'wrap' }]}>
        <Icon name="table" /><Text style={ui.body}>{t('table')} {table}</Text>
        <Icon name="guests" /><Text style={ui.body}>{t('guests')} · {visit.guests}</Text>
      </View>
    </View>
  );
}
