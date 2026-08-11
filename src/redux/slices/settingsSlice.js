import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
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

export const hydrateSettings = createAsyncThunk('settings/hydrate', async () => {
  const stored = await AsyncStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : defaultSettings;
});

const persist = async (settings) => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState: defaultSettings,
  reducers: {
    toggleSetting: (state, action) => {
      const { group, key } = action.payload;
      state[group][key] = !state[group][key];
      persist(state);
    },
    setSettingValue: (state, action) => {
      const { group, key, value } = action.payload;
      state[group][key] = value;
      persist(state);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(hydrateSettings.fulfilled, (state, action) => {
      Object.assign(state, action.payload);
    });
  },
});

export const { toggleSetting, setSettingValue } = settingsSlice.actions;

export const selectSettings = (state) => state.settings;

export default settingsSlice.reducer;
