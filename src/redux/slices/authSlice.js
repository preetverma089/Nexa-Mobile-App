import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authService } from '../../services/api';

const TOKEN_KEY = '@nexachat/auth_token';
const USER_KEY = '@nexachat/auth_user';
const ONBOARDED_KEY = '@nexachat/has_onboarded';

export const loadStoredAuth = createAsyncThunk('auth/loadStored', async () => {
  const [token, userJson, onboarded] = await Promise.all([
    AsyncStorage.getItem(TOKEN_KEY),
    AsyncStorage.getItem(USER_KEY),
    AsyncStorage.getItem(ONBOARDED_KEY),
  ]);
  return {
    token: token || null,
    user: userJson ? JSON.parse(userJson) : null,
    hasOnboarded: onboarded === 'true',
  };
});

export const completeOnboarding = createAsyncThunk('auth/completeOnboarding', async () => {
  await AsyncStorage.setItem(ONBOARDED_KEY, 'true');
  return true;
});

const persistSession = async (user, token) => {
  await AsyncStorage.setItem(TOKEN_KEY, token);
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const login = createAsyncThunk('auth/login', async (payload, { rejectWithValue }) => {
  try {
    const { user, token } = await authService.login(payload);
    if (payload.rememberMe) await persistSession(user, token);
    return { user, token };
  } catch (err) {
    return rejectWithValue(err.message || 'Login failed');
  }
});

export const loginWithProvider = createAsyncThunk(
  'auth/loginWithProvider',
  async (provider, { rejectWithValue }) => {
    try {
      const { user, token } = await authService.loginWithProvider(provider);
      await persistSession(user, token);
      return { user, token };
    } catch (err) {
      return rejectWithValue(err.message || 'Login failed');
    }
  },
);

export const signup = createAsyncThunk('auth/signup', async (payload, { rejectWithValue }) => {
  try {
    const { user } = await authService.signup(payload);
    return { user };
  } catch (err) {
    console.log('signup failed - full backend error:', JSON.stringify(err, null, 2));
    return rejectWithValue(err.message || err.errors || 'Signup failed');
  }
});

export const logout = createAsyncThunk('auth/logout', async () => {
  await authService.logout();
  await AsyncStorage.multiRemove([TOKEN_KEY, USER_KEY]);
  return true;
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isAuthenticated: false,
    user: null,
    token: null,
    hasOnboarded: false,
    isHydrated: false,
    status: 'idle', // idle | loading | succeeded | failed
    error: null,
  },
  reducers: {
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadStoredAuth.fulfilled, (state, action) => {
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.isAuthenticated = Boolean(action.payload.token);
        state.hasOnboarded = action.payload.hasOnboarded;
        state.isHydrated = true;
      })
      .addCase(completeOnboarding.fulfilled, (state) => {
        state.hasOnboarded = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.status = 'idle';
      })
      .addMatcher(
        (action) =>
          [login.pending.type, signup.pending.type, loginWithProvider.pending.type].includes(action.type),
        (state) => {
          state.status = 'loading';
          state.error = null;
        },
      )
      .addMatcher(
        (action) =>
          [login.fulfilled.type, signup.fulfilled.type, loginWithProvider.fulfilled.type].includes(
            action.type,
          ),
        (state, action) => {
          state.status = 'succeeded';
          state.isAuthenticated = true;
          state.user = action.payload.user;
          state.token = action.payload.token;
        },
      )
      .addMatcher(
        (action) =>
          [login.rejected.type, signup.rejected.type, loginWithProvider.rejected.type].includes(
            action.type,
          ),
        (state, action) => {
          state.status = 'failed';
          state.error = action.payload || 'Something went wrong';
        },
      );
  },
});

export const { clearAuthError } = authSlice.actions;

export const selectAuth = (state) => state.auth;
export const selectCurrentUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;

export default authSlice.reducer;
