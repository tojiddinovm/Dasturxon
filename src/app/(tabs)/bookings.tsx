import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { arrival, bookingGroup } from '@/booking';
import { Summary } from '@/components/summary';
import { Button, Icon, Screen } from '@/components/ui';
import { useApp } from '@/state';
import { colors, shared } from '@/theme';

const groups = ['upcoming', 'past', 'cancelled'] as const;
type Group = typeof groups[number];

const labels = {
  upcoming: { en: 'Upcoming', ru: 'Будущие', uz: 'Kelgusi' },
  past: { en: 'Past', ru: 'Прошлые', uz: 'O‘tgan' },
  cancelled: { en: 'Cancelled', ru: 'Отменённые', uz: 'Bekor qilingan' },
};

const empty = {
  upcoming: { en: 'No upcoming bookings', ru: 'Нет предстоящих броней', uz: 'Kelgusi bronlar yo‘q' },
  past: { en: 'No past bookings', ru: 'Нет прошлых броней', uz: 'O‘tgan bronlar yo‘q' },
  cancelled: { en: 'No cancelled bookings', ru: 'Нет отменённых броней', uz: 'Bekor qilingan bronlar yo‘q' },
};

export default function BookingsScreen() {
  const { t, lang, bookings, now } = useApp();
  const [group, setGroup] = useState<Group>('upcoming');

  // Show a new reservation, but preserve the current filter on return from details.
  useEffect(() => {
    setGroup('upcoming');
  }, [bookings.length]);

  const visible = bookings
    .filter(booking => bookingGroup(booking, now) === group)
    .sort((a, b) => group === 'upcoming' ? arrival(a) - arrival(b) : arrival(b) - arrival(a));

  return (
    <Screen title={t('bookings')} tab>
      <View style={styles.filters}>
        {groups.map(key => (
          <Pressable key={key} accessibilityRole="button" accessibilityState={{ selected: group === key }}
            onPress={() => setGroup(key)}
            style={({ pressed }) => [
              styles.filter, group === key && styles.selected, pressed && shared.pressed,
            ]}>
            <Text style={[shared.label, styles.label, group === key && styles.light]}>{labels[key][lang]}</Text>
          </Pressable>
        ))}
      </View>
      {visible.map(booking => (
        <Pressable
          key={booking.confirmationNumber}
          accessibilityRole="button"
          style={({ pressed }) => pressed && shared.pressed}
          onPress={() => router.push({ pathname: '/booking', params: { id: booking.confirmationNumber } })}>
          <Summary booking={booking} compact />
        </Pressable>
      ))}
      {visible.length === 0 && (
        <View style={styles.empty}>
          <View style={styles.calendar}><Icon name="bookings" size={36} /></View>
          <Text style={[shared.label, styles.message]}>{empty[group][lang]}</Text>
          {group === 'upcoming' && <Button title={t('book')} onPress={() => router.push('/visit')} />}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  filter: {
    flexGrow: 1, paddingHorizontal: 9, paddingVertical: 10, minHeight: 48, borderRadius: 13,
    backgroundColor: colors.peach, justifyContent: 'center',
  },
  selected: { backgroundColor: colors.burgundy },
  label: { fontSize: 14, textAlign: 'center' },
  light: { color: '#FFF' },
  empty: { paddingTop: 42, gap: 20 },
  message: { color: colors.muted, textAlign: 'center' },
  calendar: { backgroundColor: colors.peach, borderRadius: 40, padding: 20, alignSelf: 'center' },
});
