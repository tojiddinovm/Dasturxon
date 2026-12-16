import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Animated,
  Easing,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, shared, touchSize } from '@/theme';

import { useApp } from '@/state';
import { languages } from '@/strings';
import { Icon } from './icon';

const entries = [
  { label: 'home', icon: 'home', href: '/' },
  { label: 'menu', icon: 'menu', href: '/menu' },
  { label: 'bookings', icon: 'bookings', href: '/bookings' },
  { label: 'favorites', icon: 'heart', href: '/favorites' },
  { label: 'language', icon: 'language', href: '/language' },
  { label: 'settings', icon: 'settings', href: '/settings' },
  { label: 'about', icon: 'about', href: '/about' },
  { label: 'help', icon: 'help', href: '/help' },
  { label: 'kitchen', icon: 'kitchen', href: '/kitchen' },
] as const;
export function SideMenu({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const { t, lang } = useApp();
  const insets = useSafeAreaInsets();
  const { width, fontScale } = useWindowDimensions();
  const panelWidth = Math.min(360, width * 0.84, width - touchSize);
  const [progress] = useState(() => new Animated.Value(0));
  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [-panelWidth, 0],
  });

  function animate(toValue: number) {
    return Animated.timing(progress, {
      toValue,
      duration: toValue === 1 ? 260 : 200,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: Platform.OS !== 'web',
    });
  }

  function close(href?: typeof entries[number]['href']) {
    // Keep the modal blocking the tabs until the slide and fade finish.
    animate(0).start(({ finished }) => {
      if (!finished) return;
      onClose();
      if (href) router.navigate(href);
    });
  }

  return (
    <Modal
      transparent
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
      onShow={() => animate(1).start()}
      onRequestClose={() => close()}>
      <Animated.View style={[styles.backdrop, { opacity: progress }]}>
        <Pressable
          accessible={false}
          tabIndex={-1}
          style={StyleSheet.absoluteFill}
          onPress={() => close()}
        />
      </Animated.View>
      <Animated.View
        accessibilityViewIsModal
        onAccessibilityEscape={() => close()}
        style={[
          shared.screen,
          {
            width: panelWidth,
            transform: [{ translateX }],
            paddingTop: insets.top,
            paddingBottom: insets.bottom,
            paddingLeft: insets.left,
          },
        ]}>
        <View style={[styles.header, panelWidth < 86 + 168 * fontScale && styles.stacked]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('close')}
            onPress={() => close()}
            style={({ pressed }) => [shared.iconButton, pressed && shared.pressed]}>
            <Image aria-hidden source={require('@/assets/icons/close.svg')} style={shared.icon} />
          </Pressable>
          <View style={{ alignItems: 'center', flexShrink: 1 }}>
            <Image source={require('@/assets/images/mark.png')} style={{ width: 64, height: 48 }} />
            <Text accessibilityRole="header" adjustsFontSizeToFit numberOfLines={1}
              style={[shared.heading, styles.wordmark]}>Dasturxon</Text>
          </View>
        </View>
        <ScrollView contentContainerStyle={styles.entries}>
          {entries.map(({ label, icon, href }) => (
            <Pressable
              key={label}
              accessibilityRole="button"
              accessibilityLabel={t(label)}
              onPress={() => close(href)}
              style={({ pressed }) => [styles.entry, pressed && shared.pressed]}>
              <Icon name={icon} color={colors.ink} size={24} />
              <Text style={[shared.label, styles.entryLabel]}>
                {t(label)}
              </Text>
              {label === 'language' && <Text style={[shared.label, styles.language]}>{languages[lang]}</Text>}
            </Pressable>
          ))}
        </ScrollView>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(30, 18, 13, 0.48)',
  },
  header: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    paddingLeft: 24,
    paddingRight: 12,
  },
  stacked: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    paddingTop: 8,
  },
  wordmark: {
    fontSize: 32,
    alignSelf: 'center',
    flexShrink: 1,
  },
  entries: {
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  entry: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
    minHeight: 58,
    paddingHorizontal: 6,
    paddingVertical: 14,
    borderTopColor: colors.divider,
    borderTopWidth: 1,
  },
  entryLabel: {
    flex: 1,
  },
  language: {
    fontSize: 14,
    color: colors.muted,
  },
});
