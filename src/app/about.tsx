import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { Icon, Screen, ui } from '@/components/ui';
import { useApp } from '@/state';
import { shared } from '@/theme';

export default function AboutScreen() {
  const { t } = useApp();
  return (
    <Screen title={t('about')}>
      <Image aria-hidden source={require('@/assets/food/plov.jpg')} style={styles.photo} />
      <View style={styles.brand}>
        <Image aria-hidden source={require('@/assets/images/mark.png')} contentFit="contain" style={styles.logo} />
        <Text style={shared.heading}>Dasturxon</Text>
      </View>
      <Text style={ui.body}>{t('aboutText')}</Text>
      <View style={[ui.row, styles.hours]}>
        <Icon name="clock" />
        <Text style={ui.strong}>{t('hours')} 11:00–23:00</Text>
      </View>
      <View style={ui.rule} />
      <Text style={[ui.muted, styles.note]}>{t('demo')}</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  photo: { width: '100%', aspectRatio: 1.8, borderRadius: 20 },
  brand: { alignItems: 'center' },
  logo: { width: 64, height: 48 },
  hours: { flexWrap: 'wrap' },
  note: { lineHeight: 21 },
});
