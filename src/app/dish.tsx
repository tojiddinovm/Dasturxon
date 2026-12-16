import { Image } from 'expo-image';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { catalog, DishId, dishIds, money } from '@/catalog';
import { FavoriteButton, photos } from '@/components/dishes';
import { Button, Icon, Screen, Stepper } from '@/components/ui';
import { useApp } from '@/state';
import { colors, shared } from '@/theme';

const labels = {
  details: { en: 'Dish Details', ru: 'О блюде', uz: 'Taom haqida' },
  prep: { en: 'Preparation time', ru: 'Время приготовления', uz: 'Tayyorlash vaqti' },
  minutes: { en: 'min', ru: 'мин', uz: 'daq' },
  add: { en: 'Add to Pre-order', ru: 'Добавить в предзаказ', uz: 'Buyurtmaga qo‘shish' },
};

export default function DishScreen() {
  const { id, from } = useLocalSearchParams<{ id?: DishId; from?: string }>();
  const { lang, t, items, setQuantity, foodAllowed } = useApp();
  const [quantity, setCount] = useState(1);
  if (!id || !dishIds.includes(id)) return <Redirect href="/menu" />;
  const dish = catalog[id];

  function review() {
    if (from === 'addMore') router.dismissTo('/order');
    else router.replace('/order');
  }

  function addDish(dishId: DishId) {
    const current = items.find((item) => item.id === dishId);
    setQuantity(dishId, (current?.quantity ?? 0) + quantity);
    review();
  }

  return (
    <Screen title={labels.details[lang]} right={<FavoriteButton id={id} />}>
      <Image source={photos[id]} style={styles.photo} contentFit="cover" />
      <View style={styles.namePrice}>
        <Text style={[shared.heading, styles.name]}>{dish.name[lang]}</Text>
        <Text style={[shared.label, styles.price]}>{money(dish.price)}</Text>
      </View>
      <View style={styles.prep}>
        <Icon name="clock" size={23} color={colors.burgundy} />
        <Text style={[shared.label, styles.duration]}>
          {labels.prep[lang]} · {dish.preparationTime} {labels.minutes[lang]}
        </Text>
      </View>
      <Text style={[shared.label, styles.description]}>{dish.description[lang]}</Text>
      {foodAllowed ? (
        <>
          <View style={styles.quantity}>
            <Stepper value={quantity} onChange={setCount} min={1} />
            <Text accessibilityLiveRegion="polite" style={[shared.label, styles.price]}>
              {money(dish.price * quantity)}
            </Text>
          </View>
          <Button icon="cart" title={labels.add[lang]} onPress={() => addDish(id)} />
        </>
      ) : (
        <>
          <Text style={[shared.label, styles.notice]}>{t('cutoff')}</Text>
          <Button title={t('order')} onPress={review} />
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  photo: { aspectRatio: 1.52, width: '100%', borderRadius: 22 },
  namePrice: { gap: 6 },
  name: { textAlign: 'left', color: colors.ink, fontSize: 32 },
  price: { fontSize: 20, color: colors.burgundy },
  prep: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  duration: { flex: 1, fontSize: 16 },
  description: { lineHeight: 27 },
  quantity: {
    flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between',
    alignItems: 'center', borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 18,
  },
  notice: { color: colors.burgundy },
});
