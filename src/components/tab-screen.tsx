import { Image } from 'expo-image';
import { createContext, useContext, useState } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { shared, touchSize } from '@/theme';

export const OpenMenuContext = createContext(() => {});

export function TabScreen({ title }: { title: string }) {
  const openMenu = useContext(OpenMenuContext);
  const [width, setWidth] = useState(0);
  const { fontScale } = useWindowDimensions();
  // Give large headings the full width below the button.
  const stacked = width > 0 && width - 2 * touchSize - 24 < 192 * fontScale;

  return (
    <View style={shared.screen}>
      <View
        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
        style={[styles.header, stacked && styles.stacked]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open menu"
          onPress={openMenu}
          style={({ pressed }) => [shared.iconButton, pressed && shared.pressed]}>
          <Image aria-hidden source={require('@/assets/icons/hamburger.svg')} style={shared.icon} />
        </Pressable>
        <Text
          accessibilityRole="header"
          adjustsFontSizeToFit
          numberOfLines={1}
          style={[shared.heading, title === 'Dasturxon' && styles.wordmark, !stacked && styles.centered]}>
          {title}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  centered: {
    flex: 1,
    marginRight: touchSize,
  },
  stacked: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  wordmark: {
    fontSize: 36,
  },
});
