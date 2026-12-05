// Refatorado: organização, formatação e correções de sintaxe sem alterar as regras existentes.



import { css, cubicBezier } from 'react-native-reanimated';
import { EASE } from '../../theme/tokens';

const cb = (p: readonly [number, number, number, number]) =>
  cubicBezier(p[0], p[1], p[2], p[3]);

export const EZ = {
  ez: cb(EASE.ez),
  sheet: cb(EASE.sheet),
  camera: cb(EASE.camera),
  spring: cb(EASE.spring),
  pop: cb(EASE.pop),
  pill: cb(EASE.pill),
  bounce: cb(EASE.bounce),
  slide: cubicBezier(0.6, 0, 0.4, 1),
  exit: cubicBezier(0.7, 0, 0.3, 1),
  wipe: cubicBezier(0.7, 0, 0.2, 1),
  drive: cubicBezier(0.42, 0, 0.62, 1),
  card: cubicBezier(0.34, 1.4, 0.64, 1),
};

export const kPulse = css.keyframes({
  from: {
    transform: [{ scale: 1 }],
    opacity: 0.55,
  },
  to: {
    transform: [{ scale: 3.4 }],
    opacity: 0,
  },
});

export const kSpin = css.keyframes({
  from: {
    transform: [{ rotate: '0deg' }],
  },
  to: {
    transform: [{ rotate: '360deg' }],
  },
});

export const kBob = css.keyframes({
  '0%': {
    transform: [{ translateY: 0 }],
  },
  '50%': {
    transform: [{ translateY: -7 }],
  },
  '100%': {
    transform: [{ translateY: 0 }],
  },
});

export const kblink = css.keyframes({
  '0%': {
    opacity: 0.25,
  },
  '50%': {
    opacity: 1,
  },
  '100%': {
    opacity: 0.25,
  },
});

export const kIdle = css.keyframes({
  '0%': {
    transform: [{ translateY: 0 }],
  },
  '50%': {
    transform: [{ translateY: -1.5 }],
  },
  '100%': {
    transform: [{ translateY: 0 }],
  },
});

export const kPop = css.keyframes({
  from: {
    transform: [{ scale: 0 }],
  },
  to: {
    transform: [{ scale: 1 }],
  },
});

export const kFloat = css.keyframes({
  '0%': {
    transform: [{ translateY: 0 }],
  },
  '50%': {
    transform: [{ translateY: -8 }],
  },
  '100%': {
    transform: [{ translateY: 0 }],
  },
});

export const kCaret = css.keyframes({
  '0%': {
    opacity: 1,
  },
  '50%': {
    opacity: 0,
  },
  '100%': {
    opacity: 1,
  },
});

export const kUp = css.keyframes({
  from: {
    opacity: 0,
    transform: [{ translateY: 18 }],
  },
  to: {
    opacity: 1,
    transform: [{ translateY: 0 }],
  },
});

export const kUp22 = css.keyframes({
  from: {
    opacity: 0,
    transform: [{ translateY: 22 }],
  },
  to: {
    opacity: 1,
    transform: [{ translateY: 0 }],
  },
});

export const kUp28 = css.keyframes({
  from: {
    opacity: 0,
    transform: [{ translateY: 28 }],
  },
  to: {
    opacity: 1,
    transform: [{ translateY: 0 }],
  },
});

export const kFade = css.keyframes({
  from: {
    opacity: 0,
  },
  to: {
    opacity: 1,
  },
});