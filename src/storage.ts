import type { Booking } from './booking';
import type { DishId } from './catalog';
import { languages, type Language } from './strings.ts';

export type SavedData = {
  lang: Language;
  favorites: DishId[];
  autoplay: boolean;
  bookings: Booking[];
};

export const initial: SavedData = { lang: 'en', favorites: [], autoplay: true, bookings: [] };
export const storageKey = 'dasturxon.v1';

type Storage = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
};

let queue = Promise.resolve();

function oneAtATime(task: () => Promise<SavedData>) {
  // Web Locks keep the whole read, check and save together across browser tabs.
  if (typeof navigator !== 'undefined' && navigator.locks) {
    return navigator.locks.request(storageKey, task);
  }

  // Native and older browsers have a local queue. A failed operation can be retried.
  const result = queue.then(task);
  queue = result.then(() => {}, () => {});
  return result;
}

export function createStore(storage: Storage) {
  async function read(): Promise<SavedData> {
    const value = await storage.getItem(storageKey);
    if (value === null) return initial;
    const saved = JSON.parse(value);
    // Earlier versions stored guest preferences before bookings existed.
    const data = { ...initial, ...saved };
    if (!Array.isArray(saved?.favorites) || !Array.isArray(data.bookings) ||
        !Object.keys(languages).includes(data.lang) || typeof data.autoplay !== 'boolean') {
      throw new Error('Invalid saved data');
    }
    return data;
  }

  function load() {
    return oneAtATime(read);
  }

  function save(change: (value: SavedData) => SavedData) {
    return oneAtATime(async () => {
      // Another tab may have booked or released a table since the screen opened.
      const current = await read();
      const next = change(current);
      if (next !== current) {
        await storage.setItem(storageKey, JSON.stringify(next));
      }
      return next;
    });
  }

  return { load, save };
}
