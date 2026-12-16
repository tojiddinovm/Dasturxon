import { useFonts } from 'expo-font';
import { Image } from 'expo-image';
import { usePathname } from 'expo-router';
import { TabList, TabSlot, Tabs, TabTrigger } from 'expo-router/ui';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SideMenu } from '@/components/side-menu';
import { OpenMenuContext } from '@/components/tab-screen';
import { colors, shared, touchSize } from '@/theme';

SplashScreen.preventAutoHideAsync();

const tabs = [
  {
    label: 'Home',
    href: '/',
    icon: require('@/assets/icons/home.svg'),
    selectedIcon: require('@/assets/icons/home-selected.svg'),
  },
  {
    label: 'Menu',
    href: '/menu',
    icon: require('@/assets/icons/menu.svg'),
    selectedIcon: require('@/assets/icons/menu-selected.svg'),
  },
  {
    label: 'My Bookings',
    href: '/bookings',
    icon: require('@/assets/icons/bookings.svg'),
    selectedIcon: require('@/assets/icons/bookings-selected.svg'),
  },
  {
    label: 'Help',
    href: '/help',
    icon: require('@/assets/icons/help.svg'),
    selectedIcon: require('@/assets/icons/help-selected.svg'),
  },
] as const;

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    PlayfairDisplay: require('@/assets/fonts/PlayfairDisplay-Bold.ttf'),
    Inter: require('@/assets/fonts/Inter-Medium.ttf'),
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const [barWidth, setBarWidth] = useState(0);
  const { fontScale } = useWindowDimensions();
  const twoRows = barWidth > 0 && barWidth < 310 * fontScale;

  useEffect(() => {
    if (fontsLoaded || fontError) SplashScreen.hide();
  }, [fontsLoaded, fontError]);

  if (fontError) throw fontError;
  if (!fontsLoaded) return null;

  return (
    <SafeAreaView style={shared.screen}>
      <StatusBar style="dark" />
      <OpenMenuContext.Provider value={() => setMenuOpen(true)}>
        <Tabs aria-hidden={menuOpen}>
          <TabSlot />
          <TabList
            accessibilityRole="tablist"
            onLayout={(event) => setBarWidth(event.nativeEvent.layout.width)}
            style={styles.tabBar}>
            {tabs.map((tab) => {
              const selected = pathname === tab.href;
              return (
                <TabTrigger
                  key={tab.href}
                  name={tab.label}
                  href={tab.href}
                  accessibilityRole="tab"
                  accessibilityLabel={tab.label}
                  aria-selected={selected}
                  style={[
                    styles.tab,
                    twoRows && styles.halfWidth,
                    twoRows && tab.href === '/bookings' && styles.wide,
                    twoRows && tab.href === '/help' && styles.narrow,
                  ]}>
                  <Image aria-hidden source={selected ? tab.selectedIcon : tab.icon} style={shared.icon} />
                  <Text style={[shared.label, styles.tabLabel, selected && styles.selected]}>
                    {tab.label}
                  </Text>
                </TabTrigger>
              );
            })}
          </TabList>
        </Tabs>
      </OpenMenuContext.Provider>
      {menuOpen && <SideMenu onClose={() => setMenuOpen(false)} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    flexWrap: 'wrap',
  },
  tab: {
    flexGrow: 1,
    minWidth: touchSize,
    minHeight: touchSize,
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 4,
    gap: 4,
  },
  halfWidth: {
    width: '50%',
  },
  wide: {
    width: '60%',
  },
  narrow: {
    width: '40%',
  },
  tabLabel: {
    textAlign: 'center',
  },
  selected: {
    color: colors.burgundy,
  },
});
