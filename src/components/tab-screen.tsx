import { createContext, useContext, ReactNode } from 'react';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useApp } from '@/state';
import { shared } from '@/theme';
import { Icon } from './icon';

export const OpenMenuContext = createContext(() => {});

type HeaderProps = { title: string; tab?: boolean; right?: ReactNode; onBack?: () => void };

export function Header({ title, tab, right, onBack }: HeaderProps) {
  const openMenu = useContext(OpenMenuContext);
  const { t } = useApp();
  const router = useRouter();

  function back() {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }

  return (
    <View style={styles.header}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t(tab ? 'open' : 'back')}
        onPress={tab ? openMenu : onBack ?? back}
        style={({ pressed }) => [shared.iconButton, pressed && shared.pressed]}>
        <Icon name={tab ? 'hamburger' : 'back'} size={25} />
      </Pressable>
      <Text accessibilityRole="header" style={[shared.heading, styles.title]}>{title}</Text>
      <View style={shared.iconButton}>{right}</View>
    </View>
  );
}

export function TabScreen({ title }: { title: string }) {
  return <Header tab title={title} />;
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', padding: 10, minHeight: 78 },
  title: { flex: 1, fontSize: 26 },
});
