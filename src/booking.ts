import { catalog, dishIds, type OrderItem } from './catalog.ts';
import type { Language } from './strings';

export type Visit = { date: string; time: string; guests: number };
export type Customer = { name: string; phone: string };
export type Table = { number: number; seats: number };
export type PreOrder = { items: OrderItem[]; cookingStartTime: string };
export type Booking = Visit & {
  confirmationNumber: string;
  table: number;
  customer: Customer;
  status: 'requested' | 'confirmed' | 'cancelled';
  preOrder?: PreOrder;
};

const minute = 60_000;
const duration = 90;
const deadline = 120;
const seats = [4, 4, 4, 8, 4, 4, 4, 4, 4, 2, 2, 2];
export const tables: Table[] = seats.map((capacity, i) => ({ number: i + 1, seats: capacity }));

function clock(minutes: number) {
  const hours = Math.floor(minutes / 60);
  return String(hours).padStart(2, '0') + ':' + String(minutes % 60).padStart(2, '0');
}

function minutes(time: string) {
  const [hour, min] = time.split(':').map(Number);
  return hour * 60 + min;
}

// The last seating leaves a full 90 minutes before closing.
export const slots = Array.from({ length: 22 }, (_, i) => clock(11 * 60 + i * 30));

export function today(now: number) {
  // Tashkent is UTC+05:00 year round, independent of the guest's device zone.
  return new Date(now + 5 * 60 * minute).toISOString().slice(0, 10);
}

export function arrival(visit: Visit) {
  return Date.parse(visit.date + 'T' + visit.time + ':00+05:00');
}

export function defaultVisit(now: number): Visit {
  const visit = { date: today(now), time: '19:00', guests: 4 };
  if (!canPreorder(visit, now)) visit.date = today(now + 24 * 60 * minute);
  return visit;
}

const weekdays = {
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  ru: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
  uz: ['Yak', 'Du', 'Se', 'Chor', 'Pay', 'Ju', 'Shan'],
};
const months = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  ru: ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
  uz: ['yan', 'fev', 'mar', 'apr', 'may', 'iyun', 'iyul', 'avg', 'sen', 'okt', 'noy', 'dek'],
};

export function formatDate(date: string, lang: Language) {
  const day = new Date(date + 'T00:00:00Z');
  const wd = weekdays[lang][day.getUTCDay()];
  const month = months[lang][day.getUTCMonth()];
  return wd + ', ' + day.getUTCDate() + ' ' + month + ' ' + day.getUTCFullYear();
}

export function validVisit(visit: Visit, now: number) {
  const start = arrival(visit);
  return start > now && slots.includes(visit.time) && today(start) === visit.date &&
    Number.isInteger(visit.guests) && visit.guests > 0 && visit.guests <= Math.max(...seats);
}

export function canPreorder(visit: Visit, now: number) {
  return arrival(visit) - now >= deadline * minute;
}

function overlaps(first: string, second: string) {
  return Math.abs(minutes(first) - minutes(second)) < duration;
}

function exampleOccupied(number: number, visit: Visit) {
  const saturday = new Date(visit.date + 'T00:00:00Z').getUTCDay() === 6;
  if (overlaps(visit.time, '19:00')) return saturday || [2, 9, 11].includes(number);
  return overlaps(visit.time, '13:00') && [1, 4, 6].includes(number);
}

export function tableState(number: number, visit: Visit, bookings: Booking[]) {
  const table = tables.find(t => t.number === number);
  if (!table || table.seats < visit.guests) return 'unsuitable';
  const conflict = bookings.some(b =>
    b.status === 'confirmed' && b.table === number && b.date === visit.date &&
    overlaps(b.time, visit.time)
  );
  if (conflict || exampleOccupied(number, visit)) return 'occupied';
  return 'available';
}

export function availableTables(visit: Visit, bookings: Booking[]) {
  return tables.filter(t => tableState(t.number, visit, bookings) === 'available');
}

export function alternatives(visit: Visit, bookings: Booking[], now: number) {
  const distance = (time: string) => Math.abs(minutes(time) - minutes(visit.time));
  return slots.filter(time => {
    const candidate = { ...visit, time };
    return time !== visit.time && validVisit(candidate, now) && availableTables(candidate, bookings).length > 0;
  }).sort((a, b) => distance(a) - distance(b)).slice(0, 4);
}

export function cookingStartTime(time: string, items: OrderItem[]) {
  const longest = Math.max(0, ...items.map(item => catalog[item.id].preparationTime));
  return clock(minutes(time) - longest);
}

export function bookingGroup(booking: Booking, now: number) {
  if (booking.status === 'cancelled') return 'cancelled';
  return arrival(booking) > now ? 'upcoming' : 'past';
}

export function kitchenOrders(bookings: Booking[], now: number) {
  return bookings.filter(b => b.status === 'confirmed' && b.preOrder && arrival(b) > now)
    .sort((a, b) => arrival(a) - arrival(b));
}

export function validContact({ name, phone }: Customer) {
  const digits = phone.replace(/\D/g, '');
  return name.trim().length > 0 && /^\+?[\d ()-]+$/.test(phone.trim()) &&
    digits.length >= 7 && digits.length <= 15;
}

// The simulated kitchen accepts a complete ticket, without a separate stored queue.
function kitchenAccepts(request: Booking, order: PreOrder) {
  return request.status === 'requested' && order.items.length > 0 &&
    order.items.every(item => dishIds.includes(item.id) && Number.isSafeInteger(item.quantity) && item.quantity > 0) &&
    order.cookingStartTime <= request.time;
}

export type Draft = Visit & { table: number; items: OrderItem[]; customer: Customer };
export type BookingError = 'invalidVisit' | 'unavailable' | 'cutoff' | 'invalidContact' | 'invalidOrder';

export function confirm(draft: Draft, bookings: Booking[], now: number): Booking | BookingError {
  if (!validVisit(draft, now)) return 'invalidVisit';
  if (tableState(draft.table, draft, bookings) !== 'available') return 'unavailable';
  if (!validContact(draft.customer)) return 'invalidContact';
  if (draft.items.length && !canPreorder(draft, now)) return 'cutoff';

  const { items, ...details } = draft;
  const request: Booking = {
    ...details, status: 'requested',
    confirmationNumber: 'DX-' + String(bookings.length + 1).padStart(5, '0'),
  };
  if (items.length) {
    if (items.some(item => !dishIds.includes(item.id))) return 'invalidOrder';
    const ticket = { items, cookingStartTime: cookingStartTime(draft.time, items) };
    if (!kitchenAccepts(request, ticket)) return 'invalidOrder';
    request.preOrder = ticket;
  }
  return { ...request, status: 'confirmed' };
}

export function cancel(booking: Booking, now: number): Booking {
  if (booking.status !== 'confirmed' || arrival(booking) <= now) return booking;
  return { ...booking, status: 'cancelled' };
}
