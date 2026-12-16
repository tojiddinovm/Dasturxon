import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

import type { DishId, OrderItem } from './catalog';
import { Label, Language, translate } from './strings';
import { colors, shared } from './theme';

const key = 'dasturxon.v1';

type SavedData = {
  lang: Language;
  favorites: DishId[];
  autoplay: boolean;
};

const initial: SavedData = { lang: 'en', favorites: [], autoplay: true };

function useStore() {
  const [data, setData] = useState(initial);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<Label>();
  const [items, setItems] = useState<OrderItem[]>([]);
  const latest = useRef(initial);
  const writes = useRef(Promise.resolve());

  async function load() {
    setError(undefined);
    try {
      const saved = await AsyncStorage.getItem(key);
      const value = saved ? { ...initial, ...JSON.parse(saved) } : initial;
      latest.current = value;
      setData(value);
      setReady(true);
    } catch {
      setError('readError');
    }
  }

  useEffect(() => { void load(); }, []);

  // Queue writes so two quick taps cannot overwrite a more recent change.
  function save(change: (current: SavedData) => SavedData) {
    const write = writes.current.then(async () => {
      const next = change(latest.current);
      await AsyncStorage.setItem(key, JSON.stringify(next));
      latest.current = next;
      setData(next);
      setError(undefined);
    });
    writes.current = write.catch(() => setError('saveError'));
    return write;
  }

  function toggleFavorite(id: DishId) {
    void save(({ favorites, ...rest }) => ({
      ...rest,
      favorites: favorites.includes(id) ? favorites.filter(f => f !== id) : [...favorites, id],
    }));
  }

  function setQuantity(id: DishId, quantity: number) {
    setItems(current => {
      if (quantity <= 0) return current.filter(item => item.id !== id);
      if (!current.some(item => item.id === id)) return [...current, { id, quantity }];
      return current.map(item => item.id === id ? { id, quantity } : item);
    });
  }

  return {
    ...data, ready, error, load, items, toggleFavorite, setQuantity,
    foodAllowed: true,
    t: (label: Label) => translate(data.lang, label),
    setLang: (lang: Language) => save(current => ({ ...current, lang })),
    setAutoplay: (autoplay: boolean) => save(current => ({ ...current, autoplay })),
  };
}

const AppContext = createContext<ReturnType<typeof useStore> | null>(null);

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error('Missing AppProvider');
  return value;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const store = useStore();
  if (!store.ready) {
    return (
      <View style={[shared.screen, { alignItems: 'center', justifyContent: 'center' }]}>
        {store.error ? (
          <Pressable accessibilityRole="button" onPress={store.load} style={{ padding: 20 }}>
            <Text style={shared.label}>{store.t(store.error)} {store.t('retry')}</Text>
          </Pressable>
        ) : <ActivityIndicator color={colors.burgundy} />}
      </View>
    );
  }
  return (
    <AppContext.Provider value={store}>
      {store.error && <Text accessibilityRole="alert" style={[shared.label, { color: colors.burgundy, padding: 10 }]}>{store.t(store.error)}</Text>}
      {children}
    </AppContext.Provider>
  );
}
