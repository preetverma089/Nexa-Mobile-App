import { palette, gradients } from '../constants/colors';
import { spacing, radius } from '../constants/spacing';
import typography from '../constants/typography';
import { shadows } from '../constants/shadows';

export const darkTheme = {
  dark: true,
  colors: {
    primary: palette.primaryLight,
    primaryLight: palette.primaryLight,
    primaryDark: palette.primaryDark,
    secondary: palette.secondary,
    accent: palette.accent,
    error: '#F87171',
    warning: palette.warning,
    info: '#60A5FA',
    online: palette.online,
    offline: '#6B7280',

    background: palette.darkBackground,
    surface: '#17181C',
    card: '#1B1C21',
    cardAlt: '#212228',
    text: '#F5F6F8',
    textSecondary: '#9497A1',
    textInverse: palette.text,
    border: '#2A2B32',
    divider: '#232429',
    overlay: 'rgba(0,0,0,0.65)',
    inputBackground: '#1E1F25',
    skeleton: '#232429',
    skeletonHighlight: '#2C2D34',
    tabBarBackground: '#141519',
    tabBarInactive: '#75778080',
    white: palette.white,
    black: palette.black,
    bubbleSent: palette.primary,
    bubbleReceived: '#212228',
    bubbleSentText: palette.white,
    bubbleReceivedText: '#F5F6F8',
    statusBar: 'light-content',
  },
  gradients,
  spacing,
  radius,
  typography,
  shadows,
};

export default darkTheme;
