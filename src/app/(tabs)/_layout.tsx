import { Image } from 'expo-image';
import { usePathname } from 'expo-router';
import { TabList, TabSlot, Tabs, TabTrigger } from 'expo-router/ui';
import { useState } from 'react';
import { StyleSheet, Text, useWindowDimensions } from 'react-native';

import { SideMenu } from '@/components/side-menu';
import { OpenMenuContext } from '@/components/tab-screen';
import { useApp } from '@/state';
import { colors, shared, touchSize } from '@/theme';

const tabs = [
  { label: 'home', href: '/', icon: require('@/assets/icons/home.svg'), selectedIcon: require('@/assets/icons/home-selected.svg') },
  { label: 'menu', href: '/menu', icon: require('@/assets/icons/menu.svg'), selectedIcon: require('@/assets/icons/menu-selected.svg') },
  { label: 'bookings', href: '/bookings', icon: require('@/assets/icons/bookings.svg'), selectedIcon: require('@/assets/icons/bookings-selected.svg') },
  { label: 'help', href: '/help', icon: require('@/assets/icons/help.svg'), selectedIcon: require('@/assets/icons/help-selected.svg') },
] as const;

export default function TabLayout() {
  const { t } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { width, fontScale } = useWindowDimensions();
  const twoRows = width < 308 * fontScale;

  return (
    <OpenMenuContext.Provider value={() => setMenuOpen(true)}>
      <Tabs aria-hidden={menuOpen}>
        <TabSlot style={{ flexBasis: 0, flexShrink: 1, minHeight: 0 }} />
        <TabList accessibilityRole="tablist" style={styles.tabBar}>
          {tabs.map(({ label, href, icon, selectedIcon }) => {
            const selected = pathname === href;
            return (
              <TabTrigger key={href} name={label} href={href}
                accessibilityRole="tab" accessibilityLabel={t(label)} aria-selected={selected}
                style={[styles.tab, twoRows ? styles.half : label === 'bookings' && styles.wide]}>
                <Image aria-hidden source={selected ? selectedIcon : icon} style={shared.icon} />
                <Text style={[shared.label, styles.tabLabel, selected && styles.selected]}>
                  {t(label)}
                </Text>
              </TabTrigger>
            );
          })}
        </TabList>
      </Tabs>
      {menuOpen && <SideMenu onClose={() => setMenuOpen(false)} />}
    </OpenMenuContext.Provider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    borderTopWidth: 1, borderTopColor: colors.divider, flexWrap: 'wrap',
    backgroundColor: '#FBF3EB', alignItems: 'stretch',
  },
  tab: {
    flexBasis: 0, flexGrow: 1, minWidth: touchSize, minHeight: touchSize,
    alignItems: 'center', paddingVertical: 10, gap: 4,
  },
  half: { flexBasis: '50%' },
  wide: { flexGrow: 1.55 },
  tabLabel: { textAlign: 'center', fontSize: 13 },
  selected: { color: colors.burgundy },
});
