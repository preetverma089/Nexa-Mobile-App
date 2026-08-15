import React, { createContext, useCallback, useContext, useReducer } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@nexachat/settings';

const defaultSettings = {
  notifications: {
    pushEnabled: true,
    messages: true,
    likes: true,
    comments: true,
    followers: true,
    stories: true,
  },
  privacy: {
    privateAccount: false,
    showOnlineStatus: true,
    readReceipts: true,
    showLastSeen: true,
  },
  chat: {
    enterToSend: false,
    autoDownloadMedia: true,
    wallpaper: 'default',
    fontSize: 'medium', // small | medium | large
  },
};

// ----- Action types -----
export const SETTINGS_ACTIONS = {
  HYDRATE: 'SETTINGS/HYDRATE',
  TOGGLE: 'SETTINGS/TOGGLE',
  SET_VALUE: 'SETTINGS/SET_VALUE',
};

// ----- Reducer -----
function settingsReducer(state, action) {
  switch (action.type) {
    case SETTINGS_ACTIONS.HYDRATE:
      return { ...state, ...action.payload };
    case SETTINGS_ACTIONS.TOGGLE: {
      const { group, key } = action.payload;
      return { ...state, [group]: { ...state[group], [key]: !state[group][key] } };
    }
    case SETTINGS_ACTIONS.SET_VALUE: {
      const { group, key, value } = action.payload;
      return { ...state, [group]: { ...state[group], [key]: value } };
    }
    default:
      return state;
  }
}

const persist = async (settings) => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
};

// ----- Context -----
const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [state, dispatch] = useReducer(settingsReducer, defaultSettings);

  const hydrateSettings = useCallback(async () => {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    dispatch({ type: SETTINGS_ACTIONS.HYDRATE, payload: stored ? JSON.parse(stored) : defaultSettings });
  }, []);

  const toggleSetting = useCallback((group, key) => {
    dispatch({ type: SETTINGS_ACTIONS.TOGGLE, payload: { group, key } });
  }, []);

  const setSettingValue = useCallback((group, key, value) => {
    dispatch({ type: SETTINGS_ACTIONS.SET_VALUE, payload: { group, key, value } });
  }, []);

  // Persist to AsyncStorage whenever settings change (mirrors the previous
  // slice's behavior of writing on every toggle/set).
  const wrappedToggleSetting = useCallback(
    (group, key) => {
      const next = { ...state, [group]: { ...state[group], [key]: !state[group][key] } };
      persist(next);
      toggleSetting(group, key);
    },
    [state, toggleSetting],
  );

  const wrappedSetSettingValue = useCallback(
    (group, key, value) => {
      const next = { ...state, [group]: { ...state[group], [key]: value } };
      persist(next);
      setSettingValue(group, key, value);
    },
    [state, setSettingValue],
  );

  const value = {
    ...state,
    hydrateSettings,
    toggleSetting: wrappedToggleSetting,
    setSettingValue: wrappedSetSettingValue,
  };

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
}
