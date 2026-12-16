import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';

import { Icon, Screen, ui } from '@/components/ui';
import { useApp } from '@/state';
import { languages } from '@/strings';
import { colors, shared } from '@/theme';

export default function SettingsScreen() {
  const { autoplay, setAutoplay, lang, t } = useApp();
  const router = useRouter();
  const version = Constants.expoConfig?.version;

  return (
    <Screen title={t('settings')}>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/language')}
        style={({ pressed }) => [ui.card, ui.row, pressed && shared.pressed]}>
        <Icon name="language" />
        <View style={styles.labels}>
          <Text style={shared.label}>{t('language')}</Text>
          <Text style={ui.muted}>{languages[lang]}</Text>
        </View>
        <Icon name="next" size={18} />
      </Pressable>
      <View style={[ui.card, ui.row]}>
        <Icon name="home" />
        <Text style={[shared.label, styles.labels]}>{t('auto')}</Text>
        <Switch
          accessibilityLabel={t('auto')}
          hitSlop={12}
          trackColor={{ false: colors.divider, true: colors.burgundy }}
          thumbColor={colors.paper}
          value={autoplay}
          onValueChange={setAutoplay}
        />
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/about')}
        style={({ pressed }) => [ui.card, ui.row, pressed && shared.pressed]}>
        <Icon name="about" />
        <Text style={[shared.label, styles.labels]}>{t('about')}</Text>
        <Icon name="next" size={18} />
      </Pressable>
      {version && <Text style={[ui.muted, styles.version]}>{t('version')} {version}</Text>}
    </Screen>
  );
}

const styles = StyleSheet.create({
  labels: { flex: 1, gap: 3 },
  version: { textAlign: 'center' },
});
