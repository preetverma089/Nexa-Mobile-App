import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@nexachat/theme_mode';

export const hydrateThemeMode = createAsyncThunk('theme/hydrate', async () => {
  const stored = await AsyncStorage.getItem(STORAGE_KEY);
  return stored || 'system';
});

export const setThemeMode = createAsyncThunk('theme/setMode', async (mode) => {
  await AsyncStorage.setItem(STORAGE_KEY, mode);
  return mode;
});

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    mode: 'system', // 'light' | 'dark' | 'system'
    hydrated: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(hydrateThemeMode.fulfilled, (state, action) => {
        state.mode = action.payload;
        state.hydrated = true;
      })
      .addCase(setThemeMode.fulfilled, (state, action) => {
        state.mode = action.payload;
      });
  },
});

export const selectThemeMode = (state) => state.theme.mode;

export default themeSlice.reducer;
