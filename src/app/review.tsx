import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { Keyboard, Text, TextInput, View } from 'react-native';

import { BookingError, tableState, validVisit } from '@/booking';
import { catalog, money, total } from '@/catalog';
import { Button, Screen, ui } from '@/components/ui';
import { VisitCard } from '@/components/visit-card';
import { useApp } from '@/state';
import { shared } from '@/theme';

export default function Review() {
  const { skip } = useLocalSearchParams<{ skip?: string }>();
  const { lang, t, table, visit, now, items, submit, foodAllowed, bookings } = useApp();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<BookingError>();
  const [busy, setBusy] = useState(false);
  const saving = useRef(false);
  const [tableOnly, setTableOnly] = useState(skip === 'yes');
  const dishes = tableOnly ? [] : items;
  const late = dishes.length > 0 && (!foodAllowed || error === 'cutoff');
  const invalid = !table || !validVisit(visit, now) || tableState(table, visit, bookings) !== 'available';

  async function save() {
    if (saving.current) return;
    Keyboard.dismiss();
    saving.current = true;
    setBusy(true);
    const result = await submit({ name: name.trim(), phone: phone.trim() }, tableOnly);
    if (typeof result === 'string') {
      setError(result === 'saveError' ? undefined : result);
      setBusy(false);
      saving.current = false;
      return;
    }
    router.dismissAll();
    router.push({ pathname: '/confirmation', params: { id: result.confirmationNumber } });
  }

  if (!busy && (invalid || error === 'invalidVisit' || error === 'unavailable')) {
    return (
      <Screen title={t('confirm')}>
        <Text style={ui.body}>{t(validVisit(visit, now) ? 'unavailable' : 'invalidVisit')}</Text>
        <Button title={t('change')} onPress={() => router.dismissTo('/visit')} />
      </Screen>
    );
  }

  return (
    <Screen title={t('confirm')}>
      <VisitCard />
      <View style={ui.card}>
        {dishes.map(({ id, quantity }) => (
          <View key={id} style={[ui.row, { justifyContent: 'space-between', flexWrap: 'wrap' }]}>
            <Text style={ui.body}>{quantity} × {catalog[id].name[lang]}</Text>
            <Text style={ui.body}>{money(quantity * catalog[id].price)}</Text>
          </View>
        ))}
        {dishes.length > 0 && <View style={ui.rule} />}
        <View style={[ui.row, { justifyContent: 'space-between', flexWrap: 'wrap' }]}>
          <Text style={shared.label}>{t('total')}</Text>
          <Text style={ui.strong}>{money(total(dishes))}</Text>
        </View>
      </View>
      <Text style={ui.muted}>{t('demo')}</Text>
      <TextInput value={name} onChangeText={setName} autoCapitalize="words"
        style={ui.field} placeholder={t('name')} accessibilityLabel={t('name')} maxLength={80} />
      <TextInput value={phone} onChangeText={setPhone} keyboardType="phone-pad"
        style={ui.field} placeholder={t('phone')} accessibilityLabel={t('phone')} maxLength={25} />
      {late ? (
        <>
          <Text accessibilityRole="alert" style={ui.body}>{t('cutoff')}</Text>
          <Button title={t('skip')} onPress={() => { setTableOnly(true); setError(undefined); }} />
          <Button secondary title={t('change')} onPress={() => router.dismissTo('/visit')} />
        </>
      ) : (
        <>
          {error && <Text accessibilityRole="alert" style={ui.strong}>{t(error)}</Text>}
          <Button title={t('confirm')} onPress={save} disabled={busy} />
        </>
      )}
    </Screen>
  );
}
