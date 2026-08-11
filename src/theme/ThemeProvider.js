import React, { createContext, useContext, useEffect, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { DefaultTheme, DarkTheme } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';

import { lightTheme } from './lightTheme';
import { darkTheme } from './darkTheme';
import { hydrateThemeMode, selectThemeMode } from '../redux/slices/themeSlice';

const ThemeContext = createContext(lightTheme);

export function ThemeProvider({ children }) {
  const dispatch = useDispatch();
  const systemScheme = useColorScheme();
  const mode = useSelector(selectThemeMode);

  useEffect(() => {
    dispatch(hydrateThemeMode());
  }, [dispatch]);

  const isDark = mode === 'system' ? systemScheme === 'dark' : mode === 'dark';
  const theme = isDark ? darkTheme : lightTheme;

  const navigationTheme = useMemo(() => {
    const base = isDark ? DarkTheme : DefaultTheme;
    return {
      ...base,
      dark: isDark,
      colors: {
        ...base.colors,
        primary: theme.colors.primary,
        background: theme.colors.background,
        card: theme.colors.surface,
        text: theme.colors.text,
        border: theme.colors.border,
        notification: theme.colors.error,
      },
    };
  }, [isDark, theme]);

  const value = useMemo(
    () => ({ theme, isDark, mode, navigationTheme }),
    [theme, isDark, mode, navigationTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  return useContext(ThemeContext);
}

export function useTheme() {
  return useContext(ThemeContext).theme;
}

export default ThemeProvider;
