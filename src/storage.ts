import type { Booking } from './booking';
import type { DishId } from './catalog';
import type { Language } from './strings';

export type SavedData = {
  lang: Language;
  favorites: DishId[];
  autoplay: boolean;
  bookings: Booking[];
};

export const initial: SavedData = { lang: 'en', favorites: [], autoplay: true, bookings: [] };
const key = 'dasturxon.v1';

type Storage = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
};

export function createStore(storage: Storage) {
  let current = initial;
  let writes = Promise.resolve();

  async function load() {
    const value = await storage.getItem(key);
    current = value ? { ...initial, ...JSON.parse(value) } : initial;
    return current;
  }

  // Each change sees the last successful write, even after rapid taps or a failed save.
  function save(change: (value: SavedData) => SavedData) {
    const write = writes.then(async () => {
      const next = change(current);
      if (next !== current) {
        await storage.setItem(key, JSON.stringify(next));
        current = next;
      }
      return current;
    });
    writes = write.then(() => {}, () => {});
    return write;
  }

  return { load, save };
}
