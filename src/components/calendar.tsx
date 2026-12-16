import { useState } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { formatDate } from '@/booking';
import { Icon, ui } from '@/components/ui';
import { useApp } from '@/state';
import { colors, shared } from '@/theme';

const labels = {
  en: {
    months: 'January February March April May June July August September October November December',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    previous: 'Previous month',
    next: 'Next month',
  },
  ru: {
    months: 'Январь Февраль Март Апрель Май Июнь Июль Август Сентябрь Октябрь Ноябрь Декабрь',
    days: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
    previous: 'Предыдущий месяц',
    next: 'Следующий месяц',
  },
  uz: {
    months: 'Yanvar Fevral Mart Aprel May Iyun Iyul Avgust Sentabr Oktabr Noyabr Dekabr',
    days: ['Du', 'Se', 'Cho', 'Pa', 'Ju', 'Sha', 'Ya'],
    previous: 'Oldingi oy',
    next: 'Keyingi oy',
  },
};

type Props = {
  date: string;
  earliest: string;
  onChange: (date: string) => void;
};

export function Calendar({ date, earliest, onChange }: Props) {
  const { lang } = useApp();
  const copy = labels[lang];
  // Work with date strings in UTC so changing the device zone never shifts a day.
  const [start, setStart] = useState(() => new Date(date.slice(0, 7) + '-01T00:00:00Z'));
  const year = start.getUTCFullYear();
  const month = start.getUTCMonth();
  const days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const firstDay = (start.getUTCDay() + 6) % 7;
  const monthKey = start.toISOString().slice(0, 7);
  const canGoBack = monthKey > earliest.slice(0, 7);
  const { width, fontScale } = useWindowDimensions();
  // On smaller phones, print the weekday on each button to preserve large tap areas.
  const narrow = Math.min(600, width) - 40 < 7 * 48 * fontScale;

  function turnPage(delta: number) {
    setStart(new Date(Date.UTC(year, month + delta, 1)));
  }

  return (
    <View>
      <View style={ui.row}>
        <Pressable accessibilityRole="button" accessibilityLabel={copy.previous}
          disabled={!canGoBack} style={[shared.iconButton, !canGoBack && ui.disabled]}
          onPress={() => turnPage(-1)}>
          <Icon name="back" />
        </Pressable>
        <Text accessibilityLiveRegion="polite" style={[shared.label, styles.month]}>
          {copy.months.split(' ')[month]} {year}
        </Text>
        <Pressable accessibilityRole="button" accessibilityLabel={copy.next}
          style={shared.iconButton} onPress={() => turnPage(1)}>
          <Icon name="next" />
        </Pressable>
      </View>
      <View style={styles.grid}>
        {!narrow && copy.days.map((day) => (
          <Text key={day} style={[ui.muted, styles.weekday]}>{day}</Text>
        ))}
        {!narrow && Array.from({ length: firstDay }, (_, i) => <View key={i} style={styles.cell} />)}
        {Array.from({ length: days }, (_, index) => {
          const day = index + 1;
          const iso = monthKey + '-' + String(day).padStart(2, '0');
          const disabled = iso < earliest;
          const selected = iso === date && !disabled;
          return (
            <Pressable key={iso} accessibilityRole="button" accessibilityLabel={formatDate(iso, lang)}
              disabled={disabled} accessibilityState={{ selected, disabled }}
              style={({ pressed }) => [
                styles.cell, narrow && styles.compact, disabled && ui.disabled, pressed && shared.pressed,
              ]}
              onPress={() => onChange(iso)}>
              <View style={[styles.tile, selected && styles.active]}>
                {narrow && (
                  <Text style={[ui.muted, selected && styles.white]}>{copy.days[(firstDay + index) % 7]}</Text>
                )}
                <Text style={[shared.label, selected && styles.white]}>{day}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  month: { flex: 1, textAlign: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  weekday: { width: '14.28%', textAlign: 'center', paddingVertical: 6 },
  cell: { width: '14.28%', minHeight: 48, padding: 2 },
  compact: { width: '20%', minWidth: 48 },
  tile: { flex: 1, borderRadius: 14, justifyContent: 'center', alignItems: 'center', paddingVertical: 4 },
  active: { backgroundColor: colors.burgundy },
  white: { color: '#FFF' },
});
