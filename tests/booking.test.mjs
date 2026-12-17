import assert from 'node:assert/strict';
import test from 'node:test';

import {
  alternatives, arrival, availableTables, bookingGroup, cancel, canPreorder, confirm,
  defaultVisit, formatDate, kitchenOrders, slots, tables, tableState, today, validVisit,
} from '../src/booking.ts';
import { catalog, dishIds, money, total } from '../src/catalog.ts';
import { createStore, storageKey } from '../src/storage.ts';
import { translate } from '../src/strings.ts';

const friday = {
  date: '2026-12-18', time: '19:00', guests: 4, table: 8,
  customer: { name: 'Demo Guest', phone: '000 000 0000' },
  items: [{ id: 'plov', quantity: 1 }, { id: 'achichuk', quantity: 2 }],
};
const morning = Date.parse('2026-12-18T09:00:00+05:00');
const atDinner = Date.parse('2026-12-18T19:00:00+05:00');

test('Friday dinner for four confirms one plov and two salads with an 18:00 kitchen start', () => {
  assert.match(formatDate(friday.date, 'en'), /^Fri/);
  const reservation = confirm(friday, [], morning);
  assert.equal(reservation.status, 'confirmed');
  assert.ok(reservation.confirmationNumber);
  const [ticket] = kitchenOrders([reservation], morning);
  assert.equal(ticket.time, '19:00');
  assert.equal(ticket.table, 8);
  assert.equal(ticket.guests, 4);
  assert.deepEqual(ticket.preOrder.items, friday.items);
  assert.equal(ticket.preOrder.cookingStartTime, '18:00');
  assert.equal(money(total(ticket.preOrder.items)), '75,000 UZS');
});

test('catalog prices, quantities, preparation time and localized descriptions', () => {
  assert.equal(catalog.plov.price, 45000);
  assert.equal(catalog.plov.preparationTime, 60);
  assert.equal(catalog.achichuk.price, 15000);
  assert.equal(catalog.shashlik.price, 30000);
  assert.equal(total([{ id: 'plov', quantity: 2 }]), 90000);
  assert.equal(total(friday.items.map(item => ({ ...item, quantity: 1 }))), 60000);
  assert.equal(total([]), 0);
  for (const id of dishIds) {
    for (const lang of ['en', 'ru', 'uz']) {
      assert.ok(catalog[id].name[lang] && catalog[id].description[lang]);
    }
  }
});

test('Tashkent date rolls over at 19:00 UTC independently of the device time zone', () => {
  assert.equal(today(Date.parse('2026-12-17T18:59:59Z')), '2026-12-17');
  assert.equal(today(Date.parse('2026-12-17T19:00:00Z')), friday.date);
  assert.equal(arrival(friday), atDinner);
  assert.equal(defaultVisit(atDinner).date, '2026-12-19');
});

test('only future half-hour starts from 11:00 through 21:30 are valid', () => {
  assert.equal(slots.length, 22);
  assert.equal(slots[0], '11:00');
  assert.equal(slots.at(-1), '21:30');
  for (const time of slots) {
    assert.match(time, /:(00|30)$/);
    assert.ok(validVisit({ ...friday, time }, morning));
  }
  for (const time of ['10:30', '11:15', '22:00', '23:00']) {
    assert.equal(confirm({ ...friday, time }, [], morning), 'invalidVisit');
  }
  assert.equal(confirm(friday, [], atDinner), 'invalidVisit');
  assert.equal(confirm(friday, [], atDinner + 1), 'invalidVisit');
  assert.equal(validVisit({ ...friday, date: '2027-02-30' }, morning), false);
});

test('capacity, occupied tables and impossible parties are checked before saving', () => {
  assert.equal(tables.length, 12);
  assert.equal(tableState(2, friday, []), 'occupied');
  assert.equal(tableState(10, friday, []), 'unsuitable');
  for (const table of [2, 10, 13]) {
    assert.equal(confirm({ ...friday, table }, [], morning), 'unavailable');
  }
  for (const guests of [0, 1.5, 9]) {
    assert.equal(confirm({ ...friday, guests }, [], morning), 'invalidVisit');
  }
  assert.deepEqual(alternatives({ ...friday, guests: 9 }, [], morning), []);
});

test('Saturday at 19:00 is full and the nearest suggestions are bookable', () => {
  const saturday = { ...friday, date: '2026-12-19' };
  assert.deepEqual(availableTables(saturday, []), []);
  const times = alternatives(saturday, [], morning);
  assert.deepEqual(times.slice(0, 2), ['17:30', '20:30']);
  for (const time of times) {
    assert.equal(confirm({ ...saturday, time }, [], morning).status, 'confirmed');
  }
});

test('a visit blocks overlaps in both directions but allows adjacent visits', () => {
  const booked = [confirm(friday, [], morning)];
  for (const time of ['18:00', '18:30', '19:00', '19:30', '20:00']) {
    assert.equal(confirm({ ...friday, time }, booked, morning), 'unavailable');
  }
  for (const time of ['17:30', '20:30']) {
    assert.equal(confirm({ ...friday, time }, booked, morning).status, 'confirmed');
  }
  const other = confirm({ ...friday, table: 7 }, booked, morning);
  assert.equal(other.status, 'confirmed');
  assert.notEqual(other.confirmationNumber, booked[0].confirmationNumber);
});

test('120 minutes allows food, 119 minutes allows only a table', () => {
  const deadline = atDinner - 120 * 60_000;
  const late = deadline + 60_000;
  assert.ok(canPreorder(friday, deadline));
  assert.ok(confirm(friday, [], deadline).preOrder);
  assert.equal(confirm(friday, [], late), 'cutoff');
  const tableOnly = confirm({ ...friday, items: [] }, [], late);
  assert.equal(tableOnly.status, 'confirmed');
  assert.equal(tableOnly.preOrder, undefined);
  assert.deepEqual(kitchenOrders([tableOnly], late), []);
});

test('invalid contact information and order lines cannot be confirmed', () => {
  for (const change of [{ name: ' ' }, { phone: '123' }, { phone: '12345ab678' }]) {
    const customer = { ...friday.customer, ...change };
    assert.equal(confirm({ ...friday, customer }, [], morning), 'invalidContact');
  }
  for (const item of [{ id: 'missing', quantity: 1 }, { id: 'plov', quantity: 0 }, { id: 'tea', quantity: 1.5 }]) {
    assert.equal(confirm({ ...friday, items: [item] }, [], morning), 'invalidOrder');
  }
});

test('arrival moves the reservation to Past, closes cancellation and clears the kitchen', () => {
  const booking = confirm(friday, [], morning);
  assert.equal(bookingGroup(booking, morning), 'upcoming');
  assert.equal(bookingGroup(booking, atDinner), 'past');
  assert.equal(cancel(booking, atDinner).status, 'confirmed');
  assert.deepEqual(kitchenOrders([booking], atDinner), []);
});

// Recreate the app store against the same in-memory key/value storage to simulate a restart.
function memoryStorage() {
  const records = new Map();
  return {
    writes: 0,
    async getItem(key) { return records.get(key) ?? null; },
    async setItem(key, value) {
      this.writes++;
      records.set(key, value);
    },
  };
}

function reserveFriday(data) {
  const booking = confirm(friday, data.bookings, morning);
  if (typeof booking === 'string') return data;
  return { ...data, bookings: [...data.bookings, booking] };
}

test('language, favorites, reference and cancellation survive simulated restarts', async () => {
  const storage = memoryStorage();
  const first = createStore(storage);
  for (const [lang, label] of [['en', 'Menu'], ['ru', 'Меню'], ['uz', 'Menyu']]) {
    await first.save(data => ({ ...data, lang, favorites: ['plov'] }));
    const saved = await createStore(storage).load();
    assert.equal(translate(saved.lang, 'menu'), label);
  }
  const { bookings: [original] } = await first.save(reserveFriday);
  const second = createStore(storage);
  const restored = await second.load();
  assert.deepEqual(restored.favorites, ['plov']);
  assert.equal(restored.lang, 'uz');
  assert.deepEqual(restored.bookings, [original]);
  assert.equal(tableState(8, friday, restored.bookings), 'occupied');
  await second.save(data => ({ ...data, bookings: [cancel(data.bookings[0], morning)] }));
  const { bookings } = await createStore(storage).load();
  assert.equal(bookings[0].confirmationNumber, original.confirmationNumber);
  assert.equal(bookingGroup(bookings[0], morning), 'cancelled');
  assert.equal(tableState(8, friday, bookings), 'available');
  assert.deepEqual(kitchenOrders(bookings, morning), []);
});

test('two concurrent attempts validate against the latest booking and save once', async () => {
  const storage = memoryStorage();
  const store = createStore(storage);
  const [first, second] = await Promise.all([store.save(reserveFriday), store.save(reserveFriday)]);
  assert.deepEqual(second, first);
  assert.equal(storage.writes, 1);
  assert.equal((await createStore(storage).load()).bookings.length, 1);
});

test('earlier guest preferences survive the first booking', async () => {
  const storage = memoryStorage();
  const preferences = { lang: 'uz', favorites: ['plov'], autoplay: false };
  await storage.setItem(storageKey, JSON.stringify(preferences));
  const store = createStore(storage);
  assert.deepEqual(await store.load(), { ...preferences, bookings: [] });
  await store.save(reserveFriday);
  const { bookings, ...saved } = await store.load();
  assert.equal(bookings.length, 1);
  assert.deepEqual(saved, preferences);
});

test('two open stores preserve each other’s bookings, cancellations and settings', async () => {
  const storage = memoryStorage();
  const guest = createStore(storage);
  const settings = createStore(storage);
  await Promise.all([guest.load(), settings.load()]);
  const original = await guest.save(reserveFriday);
  const changed = await settings.save(data => ({ ...data, lang: 'ru' }));
  assert.deepEqual(changed.bookings, original.bookings);
  await guest.save(data => ({ ...data, bookings: [cancel(data.bookings[0], morning)] }));
  await settings.save(data => ({ ...data, favorites: ['tea'] }));
  const saved = await guest.load();
  assert.equal(saved.lang, 'ru');
  assert.deepEqual(saved.favorites, ['tea']);
  assert.equal(saved.bookings[0].status, 'cancelled');
});

test('competing stores cannot both confirm the same table', async () => {
  const storage = memoryStorage();
  const first = createStore(storage);
  const second = createStore(storage);
  const results = [];
  function attempt(data) {
    const booking = confirm(friday, data.bookings, morning);
    results.push(typeof booking === 'string' ? booking : booking.status);
    if (typeof booking === 'string') return data;
    return { ...data, bookings: [...data.bookings, booking] };
  }
  await Promise.all([first.save(attempt), second.save(attempt)]);
  assert.deepEqual(results, ['confirmed', 'unavailable']);
  assert.equal(storage.writes, 1);
  assert.equal((await first.load()).bookings.length, 1);
});

test('a failed read prevents overwriting the saved booking and allows retry', async () => {
  const storage = memoryStorage();
  const store = createStore(storage);
  const original = await store.save(reserveFriday);
  const read = storage.getItem;
  storage.getItem = async () => { throw new Error('Read failed'); };
  const changeLanguage = data => ({ ...data, lang: 'uz' });
  await assert.rejects(store.load(), /Read failed/);
  await assert.rejects(store.save(changeLanguage), /Read failed/);
  assert.equal(storage.writes, 1);
  storage.getItem = read;
  await store.save(changeLanguage);
  assert.deepEqual(await store.load(), { ...original, lang: 'uz' });
});

test('invalid storage is never silently replaced with empty bookings', async () => {
  const storage = memoryStorage();
  const store = createStore(storage);
  for (const value of ['{', '{"favorites":[],"bookings":null}']) {
    await storage.setItem(storageKey, value);
    await assert.rejects(store.load());
    await assert.rejects(store.save(reserveFriday));
    assert.equal(await storage.getItem(storageKey), value);
  }
});

test('a failed save rejects, leaves no booking and allows retry', async () => {
  const storage = memoryStorage();
  const store = createStore(storage);
  const write = storage.setItem;
  storage.setItem = async () => { throw new Error('Storage full'); };
  await assert.rejects(store.save(reserveFriday), /Storage full/);
  assert.deepEqual((await createStore(storage).load()).bookings, []);
  storage.setItem = write;
  const saved = await store.save(reserveFriday);
  assert.equal(saved.bookings.length, 1);
  assert.equal((await createStore(storage).load()).bookings.length, 1);
});
