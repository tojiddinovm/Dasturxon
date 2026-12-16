import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { Summary } from '@/components/summary';
import { Button, Icon, Screen } from '@/components/ui';
import { useApp } from '@/state';
import { colors } from '@/theme';

export default function Confirmation() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { bookings, t } = useApp();
  const booking = bookings.find(b => b.confirmationNumber === id);
  if (!booking || booking.status !== 'confirmed') return <Redirect href="/bookings" />;

  const showBookings = () => router.dismissTo('/bookings');
  return (
    <Screen title={t('success')} onBack={showBookings}>
      <View style={{
        width: 80, height: 80, alignSelf: 'center', alignItems: 'center', justifyContent: 'center',
        borderWidth: 2, borderColor: colors.burgundy, borderRadius: 40, marginBottom: 10,
      }}>
        <Icon name="check" size={48} />
      </View>
      <Summary booking={booking} />
      <Button title={t('myVisits')} onPress={showBookings} />
    </Screen>
  );
}
