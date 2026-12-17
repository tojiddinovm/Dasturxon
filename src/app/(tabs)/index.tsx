import { Image } from 'expo-image';
import { useIsFocused, useRouter } from 'expo-router';
import { useContext, useEffect, useMemo, useState } from 'react';
import {
  Animated, PanResponder, Platform, Pressable, ScrollView, StyleSheet,
  Text, useWindowDimensions, View,
} from 'react-native';

import { catalog } from '@/catalog';
import { photos } from '@/components/dishes';
import { OpenMenuContext } from '@/components/tab-screen';
import { Button, Icon, ui } from '@/components/ui';
import { useApp } from '@/state';
import { colors, shared } from '@/theme';

const slides = ['plov', 'manti', 'shashlik', 'achichuk'] as const;
const mark = require('@/assets/images/mark.png');

function Carousel() {
  const { lang, autoplay } = useApp();
  const focused = useIsFocused();
  const [current, setCurrent] = useState(0);
  const [width, setWidth] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [crossfade, setCrossfade] = useState(true);
  const [offset] = useState(() => new Animated.Value(0));
  const stride = Math.round(width * 0.84);

  useEffect(() => {
    if (!autoplay || dragging || !focused) return;
    const timer = setTimeout(() => {
      setCrossfade(true);
      setCurrent((current + 1) % slides.length);
    }, 3000);
    return () => clearTimeout(timer);
  }, [current, autoplay, dragging, focused]);

  const pan = useMemo(() => {
    let start = 0;
    function finish(direction: number) {
      Animated.timing(offset, {
        toValue: -direction * stride, duration: 180, useNativeDriver: Platform.OS !== 'web',
      }).start(() => {
        setCurrent(n => (n + direction + slides.length) % slides.length);
        offset.setValue(0);
        setDragging(false);
      });
    }
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: event => {
        start = event.nativeEvent.pageX;
        setCrossfade(false);
        setDragging(true);
      },
      onPanResponderMove: event => {
        const dx = event.nativeEvent.pageX - start;
        offset.setValue(Math.max(-stride, Math.min(stride, dx)));
      },
      onPanResponderRelease: event => {
        const dx = event.nativeEvent.pageX - start;
        finish(Math.abs(dx) > 32 ? -Math.sign(dx) : 0);
      },
      onPanResponderTerminate: () => finish(0),
    });
  }, [stride, offset]);

  return (
    <View onLayout={e => setWidth(e.nativeEvent.layout.width)}>
      <View {...pan.panHandlers} style={[styles.window, { height: Math.round(stride * 0.72) }]}>
        {width > 0 && [-2, -1, 0, 1, 2].map(position => {
          const id = slides[(current + position + slides.length) % slides.length];
          const scale = offset.interpolate({
            inputRange: [-stride, 0, stride].map(n => n - stride * position),
            outputRange: [0.78, 1, 0.78], extrapolate: 'clamp',
          });
          return (
            <Animated.View key={position} pointerEvents="none" style={[styles.slide, {
              width: stride - 10, left: (width - stride + 10) / 2 + position * stride,
              transform: [{ translateX: offset }, { scaleY: scale }],
            }]}>
              <Image source={photos[id]} style={styles.photo} transition={crossfade ? 520 : 0}
                aria-hidden={position !== 0} accessible={position === 0} accessibilityLabel={catalog[id].name[lang]} />
            </Animated.View>
          );
        })}
      </View>
      <View style={styles.pager}>
        {slides.map((id, index) => (
          <Pressable key={id} accessibilityRole="button" accessibilityLabel={catalog[id].name[lang]}
            accessibilityState={{ selected: index === current }} onPress={() => {
              setCrossfade(true);
              setCurrent(index);
            }}
            style={styles.dotTarget}>
            <View style={[styles.dot, index === current && styles.current]} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const openMenu = useContext(OpenMenuContext);
  const { t } = useApp();
  const { height } = useWindowDimensions();
  const short = height < 730;
  return (
    <ScrollView contentContainerStyle={[styles.content, short && styles.compact]}>
      <View style={styles.brand}>
        <Image source={mark} style={[styles.emblem, short && styles.small]} />
        <Pressable accessibilityLabel={t('open')} accessibilityRole="button" onPress={openMenu}
          style={[shared.iconButton, styles.left]}><Icon name="hamburger" size={27} /></Pressable>
        <Pressable accessibilityLabel={t('favorites')} accessibilityRole="button"
          onPress={() => router.push('/favorites')} style={[shared.iconButton, styles.right]}>
          <Icon name="heart" size={26} />
        </Pressable>
        <View style={styles.name}>
          <Image source={mark} style={[styles.ornament, styles.start]} />
          <Text accessibilityRole="header" adjustsFontSizeToFit numberOfLines={1}
            style={[shared.heading, styles.title, short && { fontSize: 42 }]}>Dasturxon</Text>
          <Image source={mark} style={[styles.ornament, styles.end]} />
        </View>
      </View>
      <View>
        <Carousel />
        <View style={[ui.row, styles.hours]}>
          <Icon name="clock" size={21} color={colors.ink} />
          <Text style={[shared.label, { fontSize: 16 }]}>{t('hours')} 11:00 – 23:00</Text>
        </View>
      </View>
      <View style={styles.actions}>
        <Button title={t('book')} icon="bookings" arrow onPress={() => router.push('/visit')} />
        <Button title={t('viewMenu')} icon="menu" secondary arrow onPress={() => router.navigate('/menu')} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, justifyContent: 'space-evenly', paddingVertical: 20, gap: 24 },
  compact: { paddingVertical: 12, gap: 14 },
  brand: { alignItems: 'center' },
  emblem: { width: 98, height: 73 },
  small: { width: 76, height: 57 },
  left: { position: 'absolute', left: 12, top: 0 },
  right: { position: 'absolute', right: 12, top: 0 },
  name: { width: '100%', alignItems: 'center' },
  title: { fontSize: 49, letterSpacing: -1.4, marginTop: -5, paddingBottom: 4, maxWidth: '80%' },
  ornament: { position: 'absolute', width: 102, height: 76, top: -9, opacity: 0.11 },
  start: { left: -61, transform: [{ rotate: '90deg' }] },
  end: { right: -61, transform: [{ rotate: '-90deg' }] },
  window: { overflow: 'hidden', touchAction: 'pan-y' },
  slide: { position: 'absolute', height: '100%' },
  photo: { width: '100%', height: '100%', borderRadius: 25 },
  pager: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  dotTarget: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  dot: { width: 9, height: 9, borderRadius: 6, backgroundColor: '#D9BBA2' },
  current: { backgroundColor: colors.burgundy, width: 11, height: 11 },
  hours: { justifyContent: 'center', flexWrap: 'wrap', gap: 8, paddingHorizontal: 10 },
  actions: { gap: 12, paddingHorizontal: 22 },
});
