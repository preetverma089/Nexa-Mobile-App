import { palette, gradients } from '../constants/colors';
import { spacing, radius } from '../constants/spacing';
import typography from '../constants/typography';
import { shadows } from '../constants/shadows';

export const lightTheme = {
  dark: false,
  colors: {
    primary: palette.primary,
    primaryLight: palette.primaryLight,
    primaryDark: palette.primaryDark,
    secondary: palette.secondary,
    accent: palette.accent,
    error: palette.error,
    warning: palette.warning,
    info: palette.info,
    online: palette.online,
    offline: palette.offline,

    background: palette.background,
    surface: palette.white,
    card: palette.white,
    cardAlt: palette.gray50,
    text: palette.text,
    textSecondary: palette.textSecondary,
    textInverse: palette.white,
    border: palette.gray200,
    divider: palette.gray100,
    overlay: 'rgba(16,17,20,0.55)',
    inputBackground: palette.gray50,
    skeleton: palette.gray200,
    skeletonHighlight: palette.gray100,
    tabBarBackground: palette.white,
    tabBarInactive: palette.textSecondary,
    white: palette.white,
    black: palette.black,
    bubbleSent: palette.primary,
    bubbleReceived: palette.white,
    bubbleSentText: palette.white,
    bubbleReceivedText: palette.text,
    statusBar: 'dark-content',
  },
  gradients,
  spacing,
  radius,
  typography,
  shadows,
};

export default lightTheme;
