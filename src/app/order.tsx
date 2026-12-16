import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { catalog, money, total } from '@/catalog';
import { VisitCard } from '@/components/visit-card';
import { photos } from '@/components/dishes';
import { Button, Icon, Screen, Stepper, ui } from '@/components/ui';
import { useApp } from '@/state';
import { shared } from '@/theme';

export default function Order() {
  const { lang, t, items, setQuantity, foodAllowed, table } = useApp();
  return (
    <Screen title={t('order')}>
      {table !== null && <VisitCard />}
      {!foodAllowed && <Text style={ui.body}>{t('cutoff')}</Text>}
      {foodAllowed && items.length === 0 && (
        <>
          <Image source={photos.plov} style={{ aspectRatio: 2.2, width: '100%', borderRadius: 18 }} />
          <Text style={ui.body}>{t('optional')}</Text>
        </>
      )}
      {foodAllowed && items.map(({ id, quantity }) => (
        <View key={id} style={ui.card}>
          <View style={ui.row}>
            <Image source={photos[id]} style={{ width: 76, height: 66, borderRadius: 12 }} />
            <View style={{ flex: 1, gap: 6 }}>
              <Text style={shared.label}>{catalog[id].name[lang]}</Text>
              <Text style={ui.muted}>{money(catalog[id].price)}</Text>
            </View>
            <Pressable accessibilityRole="button" style={shared.iconButton}
              accessibilityLabel={t('remove') + ' ' + catalog[id].name[lang]} onPress={() => setQuantity(id, 0)}>
              <Icon name="trash" />
            </Pressable>
          </View>
          <View style={[ui.row, { justifyContent: 'space-between', flexWrap: 'wrap' }]}>
            <Stepper min={0} value={quantity} onChange={n => setQuantity(id, n)} />
            <Text style={ui.strong}>{money(catalog[id].price * quantity)}</Text>
          </View>
        </View>
      ))}
      {foodAllowed && <Button secondary={!!items.length} icon={items.length ? 'plus' : 'menu'} title={t(items.length ? 'addMore' : 'viewMenu')} onPress={() => router.push('/add-food')} />}
      {foodAllowed && items.length > 0 && (
        <View style={[ui.row, { justifyContent: 'space-between', flexWrap: 'wrap', paddingVertical: 12 }]}>
          <Text style={shared.label}>{t('total')}</Text>
          <Text accessibilityLiveRegion="polite" style={ui.strong}>{money(total(items))}</Text>
        </View>
      )}
      {!table && <Button title={t('book')} onPress={() => router.push('/visit')} />}
      {!!table && foodAllowed && items.length > 0 &&
        <Button title={t('next')} onPress={() => router.push('/review')} />}
      {!!table && <Button secondary={foodAllowed} title={t('skip')}
        onPress={() => router.push({ pathname: '/review', params: { skip: 'yes' } })} />}
      {!foodAllowed && <Button secondary title={t('change')} onPress={() => router.dismissTo('/visit')} />}
    </Screen>
  );
}
