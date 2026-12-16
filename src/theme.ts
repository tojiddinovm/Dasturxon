import { StyleSheet } from 'react-native';

export const colors = {
  burgundy: '#8B1E22',
  cream: '#F6EDE3',
  ink: '#38251F',
  muted: '#755F52',
  paper: '#FFF9F3',
  peach: '#F4DFC9',
  divider: '#E4D3C5',
};

export const touchSize = 48;

export const shared = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  heading: {
    fontFamily: 'PlayfairDisplay',
    fontSize: 28,
    color: colors.burgundy,
    textAlign: 'center',
  },
  label: {
    fontFamily: 'Inter',
    fontSize: 18,
    color: colors.ink,
  },
  icon: {
    width: 26,
    height: 26,
  },
  iconButton: {
    width: touchSize,
    height: touchSize,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.6,
  },
});
