import { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useApp } from '@/state';
import { colors, shared } from '@/theme';
import { Header } from './tab-screen';
import { Icon, IconName } from './icon';

export { Icon };

type ScreenProps = {
  title: string;
  tab?: boolean;
  right?: ReactNode;
  children: ReactNode;
  onBack?: () => void;
  footer?: ReactNode;
};

export function Screen({ children, footer, ...props }: ScreenProps) {
  return (
    <KeyboardAvoidingView style={shared.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Header {...props} />
      <ScrollView contentContainerStyle={ui.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
      {footer}
    </KeyboardAvoidingView>
  );
}

type ButtonProps = {
  title: string;
  onPress: () => void;
  secondary?: boolean;
  disabled?: boolean;
  icon?: IconName;
  arrow?: boolean;
};

export function Button({ title, onPress, secondary, disabled, icon, arrow }: ButtonProps) {
  const color = secondary ? colors.ink : '#FFFFFF';
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={title} disabled={disabled}
      accessibilityState={{ disabled: !!disabled }} onPress={onPress}
      style={({ pressed }) => [ui.button, secondary && ui.secondary, pressed && shared.pressed, disabled && ui.disabled]}>
      {icon && <Icon name={icon} size={23} color={color} />}
      <Text style={[shared.label, { color, textAlign: 'center', flexShrink: 1 }]}>{title}</Text>
      {arrow && <View style={ui.arrow}><Icon name="next" size={19} color={color} /></View>}
    </Pressable>
  );
}

export function Stepper({ value, onChange, min = 1, max }: {
  value: number; onChange: (n: number) => void; min?: number; max?: number;
}) {
  const { t } = useApp();
  function control(plus: boolean) {
    const disabled = plus ? max !== undefined && value >= max : value <= min;
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={t(plus ? 'more' : 'less')}
        disabled={disabled} accessibilityState={{ disabled }}
        onPress={() => onChange(value + (plus ? 1 : -1))}
        style={({ pressed }) => [shared.iconButton, pressed && shared.pressed, disabled && ui.disabled]}>
        <View style={ui.round}><Icon name={plus ? 'plus' : 'minus'} /></View>
      </Pressable>
    );
  }
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {control(false)}
      <Text style={[shared.label, { textAlign: 'center', minWidth: 28 }]}>{value}</Text>
      {control(true)}
    </View>
  );
}

export const ui = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingTop: 6, paddingBottom: 30, gap: 16, flexGrow: 1 },
  button: {
    minHeight: 58, borderRadius: 16, paddingHorizontal: 32, paddingVertical: 13,
    gap: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.burgundy,
  },
  secondary: { backgroundColor: colors.peach },
  arrow: { position: 'absolute', right: 13 },
  disabled: { opacity: 0.43 },
  round: { width: 36, height: 36, backgroundColor: colors.peach, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  card: {
    borderRadius: 18, backgroundColor: colors.paper, borderWidth: 1, borderColor: '#EEDFD2',
    padding: 16, gap: 12, boxShadow: '0 3px 7px rgba(77,36,19,0.06)',
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  body: { fontFamily: 'Inter', color: colors.ink, fontSize: 16, lineHeight: 24 },
  muted: { fontFamily: 'Inter', color: colors.muted, fontSize: 14 },
  strong: { fontFamily: 'Inter', color: colors.burgundy, fontSize: 18 },
  rule: { height: 1, backgroundColor: colors.divider },
  field: {
    minHeight: 54, backgroundColor: colors.paper, borderColor: colors.divider,
    paddingHorizontal: 14, paddingVertical: 12, borderWidth: 1, borderRadius: 14,
    color: colors.ink, fontFamily: 'Inter', fontSize: 17,
  },
});
