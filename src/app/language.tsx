import { Pressable, StyleSheet, Text } from 'react-native';

import { Icon, Screen, ui } from '@/components/ui';
import { useApp } from '@/state';
import { Language, languages } from '@/strings';
import { colors, shared } from '@/theme';

export default function LanguageScreen() {
  const { lang, setLang, t } = useApp();
  const codes = Object.keys(languages) as Language[];

  return (
    <Screen title={t('language')}>
      {codes.map(code => {
        const selected = code === lang;
        return (
          <Pressable
            key={code}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            accessibilityLanguage={code}
            onPress={() => setLang(code)}
            style={({ pressed }) => [
              ui.card, ui.row, styles.option, selected && styles.selected, pressed && shared.pressed,
            ]}>
            <Text style={selected ? ui.strong : shared.label}>{languages[code]}</Text>
            {selected && <Icon name="check" />}
          </Pressable>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  option: { justifyContent: 'space-between', minHeight: 64 },
  selected: { borderColor: colors.burgundy },
});
