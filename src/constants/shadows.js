import { Platform } from 'react-native';

const makeShadow = (elevation, opacity, radius, offsetY, color = '#17181C') =>
  Platform.select({
    ios: {
      shadowColor: color,
      shadowOffset: { width: 0, height: offsetY },
      shadowOpacity: opacity,
      shadowRadius: radius,
    },
    android: {
      elevation,
    },
    default: {},
  });

export const shadows = {
  none: {},
  xs: makeShadow(1, 0.04, 2, 1),
  sm: makeShadow(3, 0.06, 6, 2),
  md: makeShadow(6, 0.08, 12, 4),
  lg: makeShadow(10, 0.12, 20, 8),
  xl: makeShadow(16, 0.16, 28, 12),
  colored: (color) => makeShadow(10, 0.28, 16, 8, color),
};

export default shadows;
