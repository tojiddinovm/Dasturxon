import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { ActivityIndicator, AppState, Platform, Pressable, Text, View } from 'react-native';

import { Booking, BookingError, cancel, canPreorder, confirm, Customer, defaultVisit, tableState, validVisit, Visit } from './booking';
import type { DishId, OrderItem } from './catalog';
import { Label, Language, translate } from './strings';
import { colors, shared } from './theme';
import { createStore, initial, SavedData, storageKey } from './storage';

function useStore() {
  const [data, setData] = useState(initial);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<Label>();
  const [items, setItems] = useState<OrderItem[]>([]);
  const [now, setNow] = useState(Date.now);
  const [visit, updateVisit] = useState(() => defaultVisit(now));
  const [table, setTable] = useState<number | null>(null);
  const [store] = useState(() => createStore(AsyncStorage));

  async function load() {
    setError(undefined);
    try {
      setData(await store.load());
      setReady(true);
    } catch {
      setError('readError');
    }
  }

  useEffect(() => {
    void load();
    if (Platform.OS !== 'web') return;
    // Keep other tabs up to date without replacing their temporary drafts.
    function refresh(event: StorageEvent) {
      if (event.key === storageKey || event.key === null) void load();
    }
    window.addEventListener('storage', refresh);
    return () => window.removeEventListener('storage', refresh);
  }, []);

  useEffect(() => {
    if (table && (!validVisit(visit, now) || tableState(table, visit, data.bookings) !== 'available')) {
      setTable(null);
    }
  }, [table, visit, data.bookings, now]);

  useEffect(() => {
    const refresh = () => setNow(Date.now());
    const timer = setInterval(refresh, 15000);
    const subscription = AppState.addEventListener('change', refresh);
    return () => {
      clearInterval(timer);
      subscription.remove();
    };
  }, []);

  function setVisit(next: Visit) {
    if (next.date !== visit.date || next.time !== visit.time || next.guests !== visit.guests) {
      setTable(null);
    }
    updateVisit(next);
  }

  function save(change: (current: SavedData) => SavedData) {
    const write = store.save(change).then(next => {
      setData(next);
      setError(undefined);
    });
    write.catch(() => setError('saveError'));
    return write;
  }

  async function submit(customer: Customer, skip: boolean): Promise<Booking | BookingError | 'saveError'> {
    if (!table) return 'unavailable';
    const draft = { ...visit, table, customer, items: skip ? [] : items };
    let result: Booking | BookingError = 'unavailable';
    try {
      await save(current => {
        result = confirm(draft, current.bookings, Date.now());
        if (typeof result === 'string') return current;
        return { ...current, bookings: [...current.bookings, result] };
      });
    } catch {
      return 'saveError';
    }
    if (typeof result !== 'string') {
      setItems([]);
      setTable(null);
      updateVisit(defaultVisit(Date.now()));
    }
    return result;
  }

  async function cancelBooking(confirmationNumber: string) {
    let changed = false;
    try {
      await save(current => {
        const bookings = current.bookings.map(b => {
          if (b.confirmationNumber !== confirmationNumber) return b;
          const updated = cancel(b, Date.now());
          changed = updated !== b;
          return updated;
        });
        return changed ? { ...current, bookings } : current;
      });
      setNow(Date.now());
      return changed;
    } catch {
      return false;
    }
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
    now, visit, setVisit, table, setTable, submit, cancelBooking,
    foodAllowed: !table || canPreorder(visit, now),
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
