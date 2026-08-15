import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { useColorScheme } from 'react-native';
import { DefaultTheme, DarkTheme } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { lightTheme } from './lightTheme';
import { darkTheme } from './darkTheme';

const STORAGE_KEY = '@nexachat/theme_mode';

// ----- Action types -----
export const THEME_ACTIONS = {
  HYDRATE: 'THEME/HYDRATE',
  SET_MODE: 'THEME/SET_MODE',
};

const initialState = {
  mode: 'system', // 'light' | 'dark' | 'system'
  hydrated: false,
};

// ----- Reducer -----
function themeReducer(state, action) {
  switch (action.type) {
    case THEME_ACTIONS.HYDRATE:
      return { ...state, mode: action.payload, hydrated: true };
    case THEME_ACTIONS.SET_MODE:
      return { ...state, mode: action.payload };
    default:
      return state;
  }
}

const AppThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [state, dispatch] = useReducer(themeReducer, initialState);
  const systemScheme = useColorScheme();

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((stored) => {
      dispatch({ type: THEME_ACTIONS.HYDRATE, payload: stored || 'system' });
    });
  }, []);

  const setThemeMode = useCallback(async (mode) => {
    await AsyncStorage.setItem(STORAGE_KEY, mode);
    dispatch({ type: THEME_ACTIONS.SET_MODE, payload: mode });
  }, []);

  const isDark = state.mode === 'system' ? systemScheme === 'dark' : state.mode === 'dark';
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
    () => ({ theme, isDark, mode: state.mode, navigationTheme, setThemeMode }),
    [theme, isDark, state.mode, navigationTheme, setThemeMode],
  );

  return <AppThemeContext.Provider value={value}>{children}</AppThemeContext.Provider>;
}

export function useAppTheme() {
  const ctx = useContext(AppThemeContext);
  if (!ctx) throw new Error('useAppTheme must be used within ThemeProvider');
  return ctx;
}

export function useTheme() {
  return useAppTheme().theme;
}

export default ThemeProvider;
