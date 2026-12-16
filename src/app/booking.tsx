import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, View } from 'react-native';

import { arrival } from '@/booking';
import { Summary } from '@/components/summary';
import { Button, Screen, ui } from '@/components/ui';
import { useApp } from '@/state';
import { shared } from '@/theme';

const labels = {
  title: { en: 'Booking Details', ru: 'Детали брони', uz: 'Bron tafsilotlari' },
  missing: { en: 'Booking not found', ru: 'Бронь не найдена', uz: 'Bron topilmadi' },
  closed: {
    en: 'You can only cancel before your reserved time.',
    ru: 'Отменить бронь можно только до начала визита.',
    uz: 'Bronni faqat tashrif boshlanishidan oldin bekor qilish mumkin.',
  },
  cancel: { en: 'Cancel Booking', ru: 'Отменить бронь', uz: 'Bronni bekor qilish' },
  question: { en: 'Cancel this booking?', ru: 'Отменить бронь?', uz: 'Bron bekor qilinsinmi?' },
  warning: {
    en: 'This releases the table and cancels any pre-order.',
    ru: 'Стол освободится. Если вы сделали предзаказ, он тоже отменится.',
    uz: 'Stol bo‘shaydi. Oldindan berilgan buyurtma ham bekor qilinadi.',
  },
  confirm: { en: 'Yes, cancel', ru: 'Да, отменить', uz: 'Ha, bekor qilish' },
  keep: { en: 'Keep booking', ru: 'Оставить бронь', uz: 'Bronni saqlash' },
};

export default function BookingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { bookings, lang, t, now, cancelBooking } = useApp();
  const booking = bookings.find(item => item.confirmationNumber === id);
  const [asking, setAsking] = useState(false);
  const [saving, setSaving] = useState(false);

  if (!booking) {
    return (
      <Screen title={labels.title[lang]}>
        <Text style={shared.label}>{labels.missing[lang]}</Text>
        <Button title={t('bookings')} onPress={() => router.dismissTo('/bookings')} />
      </Screen>
    );
  }

  const canCancel = booking.status === 'confirmed' && arrival(booking) > now;

  async function cancel() {
    if (!canCancel || saving) return;
    setSaving(true);
    try {
      await cancelBooking(id);
    } finally {
      setAsking(false);
      setSaving(false);
    }
  }

  return (
    <Screen title={labels.title[lang]}>
      <Summary booking={booking} />
      {canCancel && (
        <Button title={labels.cancel[lang]} secondary onPress={() => setAsking(true)} />
      )}
      {!canCancel && booking.status === 'confirmed' && (
        <Text style={[ui.muted, styles.message]}>{labels.closed[lang]}</Text>
      )}
      <Modal visible={asking && canCancel} transparent animationType="fade"
        onRequestClose={() => { if (!saving) setAsking(false); }}>
        <ScrollView contentContainerStyle={styles.backdrop}>
          <View accessibilityViewIsModal style={[ui.card, styles.dialog]}>
            <Text accessibilityRole="header" style={shared.heading}>{labels.question[lang]}</Text>
            <Text style={[ui.body, styles.message]}>{labels.warning[lang]}</Text>
            <Button title={labels.keep[lang]} disabled={saving} onPress={() => setAsking(false)} />
            <Button title={labels.confirm[lang]} disabled={saving} secondary onPress={cancel} />
          </View>
        </ScrollView>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flexGrow: 1, justifyContent: 'center', alignItems: 'center',
    padding: 24, backgroundColor: 'rgba(35, 19, 14, 0.55)',
  },
  dialog: { maxWidth: 420, width: '100%', paddingVertical: 24 },
  message: { textAlign: 'center', marginBottom: 8 },
});
