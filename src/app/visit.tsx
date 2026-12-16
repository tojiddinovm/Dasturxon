import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import {
  alternatives, availableTables, canPreorder, formatDate, slots, today, validVisit, Visit,
} from '@/booking';
import { Calendar } from '@/components/calendar';
import { Button, Icon, Screen, ui } from '@/components/ui';
import { useApp } from '@/state';
import { colors, shared } from '@/theme';

const labels = {
  date: { en: 'Date', ru: 'Дата', uz: 'Sana' },
  time: { en: 'Time in Tashkent', ru: 'Время в Ташкенте', uz: 'Toshkent vaqti' },
  guests: { en: 'Number of Guests', ru: 'Количество гостей', uz: 'Mehmonlar soni' },
  choose: { en: 'Choose a Table', ru: 'Выбрать стол', uz: 'Stol tanlash' },
  later: {
    en: 'This time has passed. Choose a later time or date.',
    ru: 'Это время уже прошло. Выберите другое время или дату.',
    uz: 'Bu vaqt o‘tib ketdi. Boshqa vaqt yoki sanani tanlang.',
  },
  full: {
    en: 'No tables are free for your group at this time. Choose another time below.',
    ru: 'На это время нет свободного стола для вашей компании. Выберите другое время ниже.',
    uz: 'Bu vaqtda sizga mos bo‘sh stol yo‘q. Quyidan boshqa vaqtni tanlang.',
  },
  anotherDate: {
    en: 'No tables are available for your group that day. Choose another date.',
    ru: 'В этот день для вашей компании нет свободных столов. Выберите другую дату.',
    uz: 'Bu kuni sizga mos bo‘sh stol yo‘q. Boshqa sanani tanlang.',
  },
};

type Field = keyof Visit;
const icons = { date: 'bookings', time: 'clock', guests: 'guests' } as const;
const guestOptions = ['1', '2', '3', '4', '5', '6', '7', '8'];

function Choices({ options, value, disabled, onSelect }: {
  options: string[];
  value?: string;
  disabled?: (option: string) => boolean;
  onSelect: (option: string) => void;
}) {
  const { fontScale } = useWindowDimensions();
  return (
    <View style={styles.options}>
      {options.map(option => {
        const inactive = disabled?.(option) ?? false;
        const selected = value === option && !inactive;
        return (
          <Pressable key={option} accessibilityRole="button" disabled={inactive}
            accessibilityState={{ disabled: inactive, selected }}
            onPress={() => onSelect(option)}
            style={({ pressed }) => [
              styles.option, { minWidth: Math.max(56, 48 * fontScale + 12) },
              selected && styles.active, inactive && ui.disabled, pressed && shared.pressed,
            ]}>
            <Text style={[shared.label, styles.choiceLabel, selected && styles.white]}>{option}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function VisitScreen() {
  const { t, lang, visit, setVisit, now, bookings } = useApp();
  const [expanded, setExpanded] = useState<Field | null>(null);
  const [checkedAt, setCheckedAt] = useState(0);
  const current = Math.max(now, checkedAt);
  const lastStart = { ...visit, date: today(current), time: slots[slots.length - 1] };
  const earliest = validVisit(lastStart, current) ? today(current) : today(current + 86_400_000);
  const valid = validVisit(visit, current);
  const available = valid && availableTables(visit, bookings).length > 0;
  const suggested = valid && !available ? alternatives(visit, bookings, current) : [];

  function setDate(date: string) {
    // If the chosen time has passed today, default to the first remaining start.
    const next = { ...visit, date };
    if (!validVisit(next, current)) {
      const futureTime = slots.find(time => validVisit({ ...next, time }, current));
      if (!futureTime) return;
      next.time = futureTime;
    }
    setVisit(next);
    setExpanded(null);
  }

  function setTime(time: string) {
    setVisit({ ...visit, time });
    setExpanded(null);
  }

  function chooseTable() {
    const check = Date.now();
    setCheckedAt(check);
    setExpanded(null);
    if (validVisit(visit, check) && availableTables(visit, bookings).length) {
      router.push('/tables');
    }
  }

  function field(name: Field, value: string) {
    const open = name === expanded;
    return (
      <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }}
        accessibilityLabel={labels[name][lang] + ' · ' + value}
        onPress={() => setExpanded(open ? null : name)}
        style={({ pressed }) => [ui.card, ui.row, styles.field, open && styles.outline, pressed && shared.pressed]}>
        <Icon name={icons[name]} size={26} />
        <View style={styles.value}>
          <Text style={ui.muted}>{labels[name][lang]}</Text>
          <Text style={shared.label}>{value}</Text>
        </View>
        <View style={open && styles.up}><Icon name="down" /></View>
      </Pressable>
    );
  }

  return (
    <Screen title={t('book')}>
      {field('date', formatDate(visit.date, lang))}
      {expanded === 'date' && <Calendar date={visit.date} earliest={earliest} onChange={setDate} />}
      {field('time', visit.time)}
      {expanded === 'time' && (
        <Choices options={slots} value={visit.time} onSelect={setTime}
          disabled={time => !validVisit({ ...visit, time }, current)} />
      )}
      {field('guests', String(visit.guests))}
      {expanded === 'guests' && (
        <Choices options={guestOptions} value={String(visit.guests)}
          onSelect={value => {
            setVisit({ ...visit, guests: Number(value) });
            setExpanded(null);
          }} />
      )}
      {!available && (
        <View style={styles.hint}>
          <Text style={ui.body} accessibilityLiveRegion="polite">
            {!valid ? labels.later[lang] : suggested.length ? labels.full[lang] : labels.anotherDate[lang]}
          </Text>
          {suggested.length > 0 && <Choices options={suggested} onSelect={setTime} />}
        </View>
      )}
      {available && !canPreorder(visit, current) && <Text style={ui.body}>{t('cutoff')}</Text>}
      <View style={styles.action}>
        <Button title={labels.choose[lang]} disabled={!available} onPress={chooseTable} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  field: { minHeight: 84, gap: 16 },
  value: { flex: 1, gap: 5 },
  up: { transform: [{ rotate: '180deg' }] },
  outline: { borderColor: colors.burgundy },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  option: {
    minHeight: 48, flexBasis: '22%', padding: 6,
    borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.paper,
  },
  active: { backgroundColor: colors.burgundy },
  choiceLabel: { fontSize: 16 },
  white: { color: '#FFF' },
  hint: { gap: 12 },
  action: { marginTop: 24 },
});
