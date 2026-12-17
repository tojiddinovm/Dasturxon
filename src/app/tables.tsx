import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { availableTables, formatDate, validVisit } from '@/booking';
import { FloorPlan, seatCount } from '@/components/floor-plan';
import { Button, Icon, Screen, ui } from '@/components/ui';
import { useApp } from '@/state';
import { colors, shared } from '@/theme';

const labels = {
  title: { en: 'Choose a Table', ru: 'Выбор стола', uz: 'Stol tanlash' },
  reserve: { en: 'Reserve Table', ru: 'Забронировать стол', uz: 'Stolni band qilish' },
  full: {
    en: 'No suitable tables at this time. Please choose another time.',
    ru: 'На это время нет подходящих столов. Выберите другое время.',
    uz: 'Bu vaqtda mos stol yo‘q. Boshqa vaqtni tanlang.',
  },
};

export default function TablesScreen() {
  const { lang, t, visit, bookings, table, setTable, now } = useApp();
  // A tap previews a table. Only Reserve Table changes the shared draft.
  const [choice, setChoice] = useState(table);
  const valid = validVisit(visit, now);
  const available = valid ? availableTables(visit, bookings) : [];
  const selected = available.find(item => item.number === choice);
  const date = formatDate(visit.date, lang);
  const changeVisit = () => router.dismissTo('/visit');

  useEffect(() => {
    if (!selected) setChoice(null);
  }, [selected]);

  function reserve() {
    if (!selected) return;
    setTable(selected.number);
    router.push('/order');
  }

  return (
    <Screen title={labels.title[lang]}>
      <Pressable accessibilityRole="button" onPress={changeVisit}
        accessibilityLabel={[t('change'), date, visit.time, t('guests'), visit.guests].join(', ')}
        style={({ pressed }) => [ui.card, ui.row, styles.visit, pressed && shared.pressed]}>
        <Icon name="bookings" />
        <Text style={[ui.body, styles.date]}>{date} · {visit.time}</Text>
        <View style={styles.guests}>
          <Icon name="guests" size={19} />
          <Text style={ui.body}>{visit.guests}</Text>
        </View>
        <Icon name="down" size={18} />
      </Pressable>
      {valid && <FloorPlan table={choice} onSelect={setChoice} />}
      {!available.length ? (
        <>
          <Text accessibilityRole="alert" style={ui.body}>{valid ? labels.full[lang] : t('invalidVisit')}</Text>
          <Button title={t('change')} onPress={changeVisit} />
        </>
      ) : (
        <>
          {selected && (
            <View accessibilityLiveRegion="polite" style={[ui.row, styles.summary]}>
              <Icon name="table" size={26} />
              <Text style={[shared.label, { flexShrink: 1 }]}>{t('table')} {selected.number}</Text>
              <Text style={ui.body}>{seatCount(lang, selected.seats)}</Text>
            </View>
          )}
          <Button title={labels.reserve[lang]} disabled={!selected} onPress={reserve} />
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  visit: { paddingHorizontal: 14, paddingVertical: 12, gap: 9 },
  date: { flex: 1 },
  guests: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  summary: {
    flexWrap: 'wrap', justifyContent: 'center', paddingTop: 12,
    borderTopWidth: 1, borderTopColor: colors.divider,
  },
});
