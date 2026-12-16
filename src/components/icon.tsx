import { Image } from 'expo-image';
import { colors } from '@/theme';

const images = {
  next: require('@/assets/icons/next.svg'),
  back: require('@/assets/icons/back.svg'),
  down: require('@/assets/icons/down.svg'),
  clock: require('@/assets/icons/clock.svg'),
  search: require('@/assets/icons/search.svg'),
  cart: require('@/assets/icons/cart.svg'),
  heartFull: require('@/assets/icons/heartFull.svg'),
  check: require('@/assets/icons/check.svg'),
  guests: require('@/assets/icons/guests.svg'),
  trash: require('@/assets/icons/trash.svg'),
  table: require('@/assets/icons/table.svg'),
  plus: require('@/assets/icons/plus.svg'),
  minus: require('@/assets/icons/minus.svg'),
  hamburger: require('@/assets/icons/hamburger.svg'),
  about: require('@/assets/icons/about.svg'),
  bookings: require('@/assets/icons/bookings.svg'),
  home: require('@/assets/icons/home.svg'),
  help: require('@/assets/icons/help.svg'),
  settings: require('@/assets/icons/settings.svg'),
  language: require('@/assets/icons/language.svg'),
  heart: require('@/assets/icons/heart.svg'),
  menu: require('@/assets/icons/menu.svg'),
  kitchen: require('@/assets/icons/kitchen.svg'),
  close: require('@/assets/icons/close.svg'),
};

export type IconName = keyof typeof images;

export function Icon({ name, size = 22, color = colors.burgundy }: { name: IconName; size?: number; color?: string }) {
  return <Image aria-hidden source={images[name]} tintColor={color} style={{ width: size, height: size }} />;
}
