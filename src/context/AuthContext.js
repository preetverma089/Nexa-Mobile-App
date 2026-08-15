import React, { createContext, useCallback, useContext, useEffect, useReducer } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authService } from '../services/api';

const TOKEN_KEY = '@nexachat/auth_token';
const USER_KEY = '@nexachat/auth_user';
const ONBOARDED_KEY = '@nexachat/has_onboarded';

// ----- Action types -----
export const AUTH_ACTIONS = {
  HYDRATE: 'AUTH/HYDRATE',
  COMPLETE_ONBOARDING: 'AUTH/COMPLETE_ONBOARDING',
  AUTH_START: 'AUTH/AUTH_START',
  AUTH_SUCCESS: 'AUTH/AUTH_SUCCESS',
  AUTH_FAILURE: 'AUTH/AUTH_FAILURE',
  CLEAR_ERROR: 'AUTH/CLEAR_ERROR',
  LOGOUT: 'AUTH/LOGOUT',
};

const initialState = {
  isAuthenticated: false,
  user: null,
  token: null,
  hasOnboarded: false,
  isHydrated: false,
  status: 'idle', // idle | loading | succeeded | failed
  error: null,
  isloading: true
};

// ----- Reducer -----
function authReducer(state, action) {
  switch (action.type) {
    case AUTH_ACTIONS.HYDRATE:
      return {
        ...state,
        token: action.payload.token,
        user: action.payload.user,
        isAuthenticated: Boolean(action.payload.token),
        hasOnboarded: action.payload.hasOnboarded,
        isHydrated: true,
        isloading: false,
      };
    case AUTH_ACTIONS.COMPLETE_ONBOARDING:
      return { ...state, hasOnboarded: true };
    case AUTH_ACTIONS.AUTH_START:
      return { ...state, status: 'loading', error: null };
    case AUTH_ACTIONS.AUTH_SUCCESS:
      return {
        ...state,
        status: 'succeeded',
        isAuthenticated: true,
        isloading: false,
        user: action.payload.user,
        token: action.payload.token,
      };
    case AUTH_ACTIONS.AUTH_FAILURE:
      return { ...state, status: 'failed', error: action.payload };
    case AUTH_ACTIONS.CLEAR_ERROR:
      return { ...state, error: null };
    case AUTH_ACTIONS.LOGOUT:
      return { ...state, isAuthenticated: false, user: null, token: null, status: 'idle' };
    default:
      return state;
  }
}

const persistSession = async (user, token) => {
  await AsyncStorage.setItem(TOKEN_KEY, token);
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
};

// ----- Context -----
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const loadStoredAuth = useCallback(async () => {
    const [token, userJson, onboarded] = await Promise.all([
      AsyncStorage.getItem(TOKEN_KEY),
      AsyncStorage.getItem(USER_KEY),
      AsyncStorage.getItem(ONBOARDED_KEY),
    ]);
    dispatch({
      type: AUTH_ACTIONS.HYDRATE,
      payload: {
        token: token || null,
        user: userJson ? JSON.parse(userJson) : null,
        hasOnboarded: onboarded === 'true',
      },
    });
  }, []);

  useEffect(() => {
    loadStoredAuth();
  }, [loadStoredAuth]);

  const completeOnboarding = useCallback(async () => {
    await AsyncStorage.setItem(ONBOARDED_KEY, 'true');
    dispatch({ type: AUTH_ACTIONS.COMPLETE_ONBOARDING });
  }, []);

  const login = useCallback(async (payload) => {
    dispatch({ type: AUTH_ACTIONS.AUTH_START });
    try {
      const { data: { _id: id, accessToken: token, fullName, email, role } } = await authService.login(payload);
      const user = {
        id, fullName, email, role
      }
      await persistSession(user, token);
      // if (payload.rememberMe) await persistSession(user, token); 
      console.log(user, token)
      dispatch({ type: AUTH_ACTIONS.AUTH_SUCCESS, payload: { user, token } });
      return { user, token };
    } catch (err) {
      const message = err.message || 'Login failed';
      dispatch({ type: AUTH_ACTIONS.AUTH_FAILURE, payload: message });
      throw new Error(message);
    }
  }, []);

  const loginWithProvider = useCallback(async (provider) => {
    dispatch({ type: AUTH_ACTIONS.AUTH_START });
    try {
      const { user, token } = await authService.loginWithProvider(provider);
      await persistSession(user, token);
      dispatch({ type: AUTH_ACTIONS.AUTH_SUCCESS, payload: { user, token } });
      return { user, token };
    } catch (err) {
      const message = err.message || 'Login failed';
      dispatch({ type: AUTH_ACTIONS.AUTH_FAILURE, payload: message });
      throw new Error(message);
    }
  }, []);

  const signup = useCallback(async (payload) => {
    dispatch({ type: AUTH_ACTIONS.AUTH_START });
    try {
      const { user } = await authService.signup(payload);
      dispatch({ type: AUTH_ACTIONS.AUTH_SUCCESS, payload: { user, token: null } });
      return { user };
    } catch (err) {
      console.log('signup failed - full backend error:', JSON.stringify(err, null, 2));
      const message = err.message || err.errors || 'Signup failed';
      dispatch({ type: AUTH_ACTIONS.AUTH_FAILURE, payload: message });
      throw new Error(message);
    }
  }, []);

  const logout = useCallback(async () => {
    // await authService.logout();
    await AsyncStorage.removeMany([TOKEN_KEY, USER_KEY]);
    dispatch({ type: AUTH_ACTIONS.LOGOUT });
  }, []);

  const clearAuthError = useCallback(() => {
    dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR });
  }, []);

  const value = {
    ...state,
    loadStoredAuth,
    completeOnboarding,
    login,
    loginWithProvider,
    signup,
    logout,
    clearAuthError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
