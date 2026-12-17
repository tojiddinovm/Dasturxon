import { Image } from 'expo-image';
import { router } from 'expo-router';
import { ComponentRef, useRef, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { catalog, categories, Category, DishId, dishIds, money } from '@/catalog';
import { Button, Icon, Screen } from '@/components/ui';
import { useApp } from '@/state';
import { colors, shared } from '@/theme';

export const photos = {
  plov: require('@/assets/food/plov.jpg'),
  achichuk: require('@/assets/food/achichuk.jpg'),
  manti: require('@/assets/food/manti.jpg'),
  shashlik: require('@/assets/food/shashlik.jpg'),
  lagman: require('@/assets/food/lagman.jpg'),
  samsa: require('@/assets/food/samsa.jpg'),
  shurpa: require('@/assets/food/shurpa.jpg'),
  bread: require('@/assets/food/bread.jpg'),
  tea: require('@/assets/food/tea.jpg'),
  compote: require('@/assets/food/compote.jpg'),
  baklava: require('@/assets/food/baklava.jpg'),
  chakchak: require('@/assets/food/chakchak.jpg'),
};

const labels = {
  search: { en: 'Search dishes', ru: 'Поиск блюд', uz: 'Taom qidirish' },
  clear: { en: 'Clear search', ru: 'Очистить поиск', uz: 'Qidiruvni tozalash' },
  noResults: { en: 'No dishes found', ru: 'Блюда не найдены', uz: 'Taom topilmadi' },
  showAll: { en: 'Show all dishes', ru: 'Все блюда', uz: 'Barcha taomlar' },
  save: { en: 'Add to favorites', ru: 'В избранное', uz: 'Sevimlilarga qo‘shish' },
  unsave: { en: 'Remove from favorites', ru: 'Из избранного', uz: 'Sevimlilardan o‘chirish' },
  empty: {
    en: 'Tap the heart beside a dish to save it here.',
    ru: 'Нажмите на сердечко рядом с блюдом, чтобы сохранить его здесь.',
    uz: 'Taomni shu yerda saqlash uchun uning yonidagi yurakchani bosing.',
  },
};

export function FavoriteButton({ id }: { id: DishId }) {
  const { favorites, toggleFavorite, lang } = useApp();
  const saved = favorites.includes(id);
  const action = saved ? labels.unsave[lang] : labels.save[lang];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={action + ' · ' + catalog[id].name[lang]}
      accessibilityState={{ selected: saved }}
      onPress={() => toggleFavorite(id)}
      style={({ pressed }) => [shared.iconButton, pressed && shared.pressed]}>
      <Icon name={saved ? 'heartFull' : 'heart'} color={colors.burgundy} size={23} />
    </Pressable>
  );
}

function CartButton({ reviewing }: { reviewing: boolean }) {
  const { items, t } = useApp();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t('order') + ' · ' + count}
      onPress={() => reviewing ? router.dismissTo('/order') : router.push('/order')}
      style={({ pressed }) => [shared.iconButton, pressed && shared.pressed]}>
      <Icon name="cart" color={colors.burgundy} />
      {count > 0 && <Text style={styles.badge}>{count}</Text>}
    </Pressable>
  );
}

function normalize(value: string) {
  return value.toLowerCase().replace(/['‘’ʻʼ-]/g, '').trim();
}

export function DishList({ mode }: { mode: 'menu' | 'favorites' | 'addMore' }) {
  const { favorites, lang, t } = useApp();
  const [category, setCategory] = useState<Category>('all');
  const [query, setQuery] = useState('');
  const filters = useRef<ComponentRef<typeof ScrollView>>(null);
  function resetFilters() {
    setCategory('all');
    setQuery('');
    filters.current?.scrollTo({ x: 0 });
  }

  const savedOnly = mode === 'favorites';
  const dishes = dishIds.filter((id) => {
    if (savedOnly) return favorites.includes(id);
    const dish = catalog[id];
    if (category !== 'all' && dish.category !== category) return false;
    return Object.values(dish.name).some((name) => normalize(name).includes(normalize(query)));
  });

  return (
    <Screen title={t(mode)} tab={mode === 'menu'} right={<CartButton reviewing={mode === 'addMore'} />}>
      {!savedOnly && (
        <>
          <View style={styles.search}>
            <Icon name="search" size={21} color={colors.muted} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              accessibilityLabel={labels.search[lang]}
              placeholder={labels.search[lang]}
              placeholderTextColor={colors.muted}
              autoCorrect={false}
              returnKeyType="search"
              style={[shared.label, styles.input]}
            />
            {query !== '' && (
              <Pressable accessibilityRole="button" accessibilityLabel={labels.clear[lang]}
                style={shared.iconButton} onPress={() => setQuery('')}>
                <Icon name="close" size={18} />
              </Pressable>
            )}
          </View>
          <ScrollView
            ref={filters}
            horizontal={Platform.OS !== 'web'}
            scrollEnabled={Platform.OS !== 'web'}
            showsHorizontalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            style={styles.filterBar}
            contentContainerStyle={styles.filters}>
            {(Object.keys(categories) as Category[]).map((key) => {
              const selected = key === category;
              return (
                <Pressable key={key} accessibilityRole="button" accessibilityState={{ selected }}
                  onPress={() => setCategory(key)}
                  style={({ pressed }) => [styles.chip, selected && styles.active, pressed && shared.pressed]}>
                  <Text style={[shared.label, styles.chipLabel, selected && styles.activeLabel]}>
                    {categories[key][lang]}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </>
      )}
      {dishes.length === 0 && (
        <View style={styles.empty}>
          <Text style={[shared.label, styles.message]}>{savedOnly ? labels.empty[lang] : labels.noResults[lang]}</Text>
          {savedOnly
            ? <Button title={t('viewMenu')} onPress={() => router.navigate('/menu')} />
            : <Button secondary title={labels.showAll[lang]} onPress={resetFilters} />}
        </View>
      )}
      <View>
        {dishes.map((id) => (
          <View key={id} style={styles.row}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={catalog[id].name[lang] + ' · ' + money(catalog[id].price)}
              style={({ pressed }) => [styles.dish, pressed && shared.pressed]}
              onPress={() => router.push({ pathname: '/dish', params: { id, from: mode } })}>
              <Image source={photos[id]} style={styles.photo} contentFit="cover" />
              <View style={styles.info}>
                <Text style={shared.label}>{catalog[id].name[lang]}</Text>
                <Text style={[shared.label, styles.price]}>{money(catalog[id].price)}</Text>
              </View>
            </Pressable>
            <FavoriteButton id={id} />
          </View>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  search: {
    flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 14, backgroundColor: colors.paper,
    borderRadius: 14, borderWidth: 1, borderColor: colors.divider,
  },
  input: { flex: 1, minHeight: 48, fontSize: 16 },
  filterBar: { flexGrow: 0, flexShrink: 0 },
  filters: { gap: 8, paddingBottom: 2, flexDirection: 'row', flexWrap: Platform.OS === 'web' ? 'wrap' : 'nowrap' },
  chip: {
    backgroundColor: colors.peach, borderRadius: 13, minHeight: 48,
    paddingHorizontal: Platform.OS === 'web' ? 10 : 16, paddingVertical: 8, justifyContent: 'center',
  },
  chipLabel: { fontSize: 15 },
  active: { backgroundColor: colors.burgundy },
  activeLabel: { color: '#FFF' },
  row: {
    flexDirection: 'row', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.divider,
  },
  dish: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 15, paddingVertical: 12 },
  photo: { width: '36%', maxWidth: 150, aspectRatio: 1.35, borderRadius: 15 },
  info: { flex: 1, gap: 6 },
  price: { color: colors.burgundy, fontSize: 16 },
  badge: {
    position: 'absolute', top: 0, right: 0, minWidth: 20, borderRadius: 12,
    textAlign: 'center', lineHeight: 20, paddingHorizontal: 4, color: '#FFF',
    fontFamily: 'Inter', fontSize: 12, backgroundColor: colors.burgundy,
  },
  empty: { gap: 20, marginTop: 30 },
  message: { color: colors.muted, textAlign: 'center' },
});
