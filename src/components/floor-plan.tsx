import { Image } from 'expo-image';
import { useIsFocused } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  GestureDetector, usePanGesture, usePinchGesture, useSimultaneousGestures,
} from 'react-native-gesture-handler';
import Animated, {
  cancelAnimation, clamp, useAnimatedStyle, useSharedValue, withRepeat, withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { tables, tableState } from '@/booking';
import { useApp } from '@/state';
import type { Language } from '@/strings';
import { colors, shared } from '@/theme';
import { Icon, ui } from './ui';

// Centers on the unmarked room photo, in percent. See docs/room.md.
const centers = [
  [30.2, 28.5], [54.6, 28.5], [77.0, 28.5],
  [26.3, 55.1], [44.6, 45.9], [63.4, 45.9], [82.1, 45.9],
  [51.1, 63.8], [73.0, 63.8],
  [46.7, 83.9], [65.8, 83.9], [84.2, 83.9],
];
const states = ['available', 'occupied', 'selected', 'unsuitable'] as const;
const fill = {
  available: '#296326', occupied: '#AB2A22', selected: '#FFCB56', unsuitable: '#57575C',
};
const labels = {
  available: { en: 'Available', ru: 'Свободен', uz: 'Bo‘sh' },
  occupied: { en: 'Occupied', ru: 'Занят', uz: 'Band' },
  selected: { en: 'Selected', ru: 'Выбран', uz: 'Tanlangan' },
  unsuitable: { en: 'Too small', ru: 'Мало мест', uz: 'Joy kam' },
  zoomIn: { en: 'Zoom in', ru: 'Увеличить', uz: 'Kattalashtirish' },
  zoomOut: { en: 'Zoom out', ru: 'Уменьшить', uz: 'Kichraytirish' },
};

export function seatCount(lang: Language, seats: number) {
  if (lang === 'uz') return seats + ' kishilik';
  if (lang === 'ru') return seats + (seats < 5 ? ' места' : ' мест');
  return seats + ' seats';
}

const maxZoom = 3;
const aspectRatio = 1402 / 1122;

// The entire room moves as one layer. Stop at the wall on either side.
function bounded(offset: number, size: number, scale: number) {
  'worklet';
  const limit = size * (scale - 1) / 2;
  return clamp(offset, -limit, limit);
}

type FloorPlanProps = {
  table: number | null;
  onSelect: (number: number) => void;
};

export function FloorPlan({ table, onSelect }: FloorPlanProps) {
  const { lang, t, visit, bookings } = useApp();
  const focused = useIsFocused();
  const [width, setWidth] = useState(0);
  const height = width / aspectRatio;
  const [zoom, setZoom] = useState(1);
  const scale = useSharedValue(1);
  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const lastX = useSharedValue(0);
  const lastY = useSharedValue(0);
  const pinching = useSharedValue(false);
  const moved = useSharedValue(false);
  const pulse = useSharedValue(1);

  useEffect(() => {
    if (focused) pulse.set(withRepeat(withTiming(0.77, { duration: 1350 }), -1, true));
    return () => cancelAnimation(pulse);
  }, [focused, pulse]);
  const highlight = useAnimatedStyle(() => ({ opacity: pulse.get() }));

  // Include the first movement, even if a fast mouse drag has only one update.
  function moveRoom(event: { absoluteX: number; absoluteY: number; numberOfPointers: number }) {
    'worklet';
    // After a pinch, start at the remaining finger instead of the old midpoint.
    if (event.numberOfPointers === 1 && !pinching.get()) {
      x.set(bounded(x.get() + event.absoluteX - lastX.get(), width, scale.get()));
      y.set(bounded(y.get() + event.absoluteY - lastY.get(), height, scale.get()));
    }
    pinching.set(event.numberOfPointers > 1);
    lastX.set(event.absoluteX);
    lastY.set(event.absoluteY);
  }

  const pan = usePanGesture({
    minDistance: 6,
    averageTouches: true,
    onBegin: event => {
      moved.set(false);
      pinching.set(false);
      lastX.set(event.absoluteX);
      lastY.set(event.absoluteY);
    },
    onActivate: event => {
      moved.set(true);
      moveRoom(event);
    },
    onUpdate: moveRoom,
  });
  const pinch = usePinchGesture({
    onActivate: () => {
      pinching.set(true);
      moved.set(true);
    },
    onUpdate: event => {
      // Keep the point between the fingers fixed as the image grows.
      const next = clamp(scale.get() * event.scaleChange, 1, maxZoom);
      const ratio = next / scale.get();
      const focalX = event.focalX - width / 2;
      const focalY = event.focalY - height / 2;
      x.set(bounded(focalX + (x.get() - focalX) * ratio, width, next));
      y.set(bounded(focalY + (y.get() - focalY) * ratio, height, next));
      scale.set(next);
    },
    onDeactivate: () => { scheduleOnRN(setZoom, scale.get()); },
  });
  const gestures = useSimultaneousGestures(pan, pinch);
  const roomStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: bounded(x.get(), width, scale.get()) },
      { translateY: bounded(y.get(), height, scale.get()) },
      { scale: scale.get() },
    ],
  }));

  function zoomControl(increase: boolean) {
    const disabled = increase ? zoom === maxZoom : zoom === 1;
    function changeZoom() {
      const next = clamp(zoom + (increase ? 0.5 : -0.5), 1, maxZoom);
      const ratio = next / scale.get();
      x.set(withTiming(bounded(x.get() * ratio, width, next)));
      y.set(withTiming(bounded(y.get() * ratio, height, next)));
      scale.set(withTiming(next));
      setZoom(next);
    }
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={labels[increase ? 'zoomIn' : 'zoomOut'][lang]}
        accessibilityState={{ disabled }} disabled={disabled} onPress={changeZoom}
        style={({ pressed }) => [shared.iconButton, pressed && shared.pressed, disabled && ui.disabled]}>
        <Icon name={increase ? 'plus' : 'minus'} />
      </Pressable>
    );
  }

  return (
    <>
      <GestureDetector gesture={gestures} touchAction="none" userSelect="none">
        <View style={styles.window} onLayout={event => setWidth(event.nativeEvent.layout.width)}>
          <Animated.View style={[StyleSheet.absoluteFill, roomStyle]}>
            <Image source={require('@/assets/images/room.jpg')} style={StyleSheet.absoluteFill}
              contentFit="fill" pointerEvents="none" aria-hidden />
            {tables.map(({ number, seats }) => {
              const [left, top] = centers[number - 1];
              const status = tableState(number, visit, bookings);
              const disabled = status !== 'available';
              const selected = table === number && !disabled;
              const state = selected ? 'selected' : status;
              const color = selected ? '#392004' : '#FFFFFF';
              const round = number >= 5 && number <= 7;
              return (
                <Pressable key={number} accessibilityRole="button"
                  accessibilityLabel={t('table') + ' ' + number + ', ' + seatCount(lang, seats) + ', ' + labels[state][lang]}
                  accessibilityState={{ disabled, selected }} disabled={disabled}
                  onPress={() => { if (!moved.get()) onSelect(number); }}
                  onAccessibilityTap={() => { if (!disabled) onSelect(number); }}
                  style={[styles.target, { left: `${left}%`, top: `${top}%` }]}>
                  <Animated.View pointerEvents="none" style={[
                    styles.marker, round && styles.round, number === 4 && styles.long,
                    { backgroundColor: fill[state] },
                    selected && styles.selected, state === 'available' && highlight,
                  ]}>
                    <Text maxFontSizeMultiplier={1.1} style={[styles.number, { color }]}>{number}</Text>
                    <View style={styles.capacity}>
                      <Icon name="guests" size={12} color={color} />
                      <Text maxFontSizeMultiplier={1.1} style={[styles.seats, { color }]}>{seats}</Text>
                    </View>
                    {state !== 'available' && (
                      <View style={[styles.badge, { backgroundColor: fill[state] }]}>
                        <Icon name={selected ? 'check' : state === 'occupied' ? 'close' : 'minus'} size={12} color={color} />
                      </View>
                    )}
                  </Animated.View>
                </Pressable>
              );
            })}
          </Animated.View>
        </View>
      </GestureDetector>
      <View style={styles.controls}>
        <View style={styles.legend}>
          {states.map(state => (
            <View key={state} style={styles.entry}>
              <View style={[styles.dot, { backgroundColor: fill[state] }]} />
              <Text style={[ui.muted, styles.caption]}>{labels[state][lang]}</Text>
            </View>
          ))}
        </View>
        <View style={styles.zoom}>
          {zoomControl(false)}
          <View style={styles.divider} />
          {zoomControl(true)}
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  window: {
    marginHorizontal: -9, aspectRatio, overflow: 'hidden', borderRadius: 21,
    backgroundColor: '#38251F', touchAction: 'none',
  },
  target: {
    position: 'absolute', width: 48, height: 48, marginLeft: -24, marginTop: -24,
    alignItems: 'center', justifyContent: 'center',
  },
  marker: {
    width: 43, height: 38, alignItems: 'center', justifyContent: 'center',
    borderRadius: 9, borderWidth: 1, borderColor: '#FFFFFF88',
    boxShadow: '0 2px 5px #1E0D0799', transitionProperty: 'backgroundColor', transitionDuration: 180,
  },
  round: { height: 43, borderRadius: 24 },
  long: { width: 36, height: 48 },
  selected: { borderColor: '#FFF6C5', borderWidth: 2, boxShadow: '0 0 12px 3px #FFCD49' },
  number: { fontFamily: 'Inter', fontSize: 16, lineHeight: 18 },
  seats: { fontFamily: 'Inter', fontSize: 11, lineHeight: 13 },
  capacity: { flexDirection: 'row', gap: 3, alignItems: 'center' },
  badge: {
    position: 'absolute', top: -5, right: -5, width: 16, height: 16, borderRadius: 8,
    alignItems: 'center', justifyContent: 'center', borderColor: '#FFFFFF99', borderWidth: 1,
  },
  controls: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 10 },
  legend: { flexGrow: 1, flexBasis: 184, flexWrap: 'wrap', flexDirection: 'row', rowGap: 10 },
  entry: { width: '50%', flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { height: 12, width: 12, borderRadius: 6 },
  caption: { flexShrink: 1, fontSize: 13, color: colors.ink },
  zoom: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.paper, borderRadius: 16 },
  divider: { width: 1, height: 21, backgroundColor: colors.divider },
});
