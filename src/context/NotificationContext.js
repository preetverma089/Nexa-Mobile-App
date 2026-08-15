import React, { createContext, useCallback, useContext, useReducer } from 'react';
import { notificationService } from '../services/api';

// ----- Action types -----
export const NOTIFICATION_ACTIONS = {
  FETCH_START: 'NOTIFICATION/FETCH_START',
  FETCH_SUCCESS: 'NOTIFICATION/FETCH_SUCCESS',
  MARK_ALL_READ: 'NOTIFICATION/MARK_ALL_READ',
  MARK_READ: 'NOTIFICATION/MARK_READ',
};

const initialState = {
  items: [],
  status: 'idle',
};

// ----- Reducer -----
function notificationReducer(state, action) {
  switch (action.type) {
    case NOTIFICATION_ACTIONS.FETCH_START:
      return { ...state, status: 'loading' };
    case NOTIFICATION_ACTIONS.FETCH_SUCCESS:
      return { ...state, status: 'succeeded', items: action.payload };
    case NOTIFICATION_ACTIONS.MARK_ALL_READ:
      return { ...state, items: state.items.map((n) => ({ ...n, read: true })) };
    case NOTIFICATION_ACTIONS.MARK_READ:
      return {
        ...state,
        items: state.items.map((n) => (n.id === action.payload ? { ...n, read: true } : n)),
      };
    default:
      return state;
  }
}

// ----- Context -----
const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [state, dispatch] = useReducer(notificationReducer, initialState);

  const fetchNotifications = useCallback(async () => {
    dispatch({ type: NOTIFICATION_ACTIONS.FETCH_START });
    const data = await notificationService.getNotifications();
    dispatch({ type: NOTIFICATION_ACTIONS.FETCH_SUCCESS, payload: data });
  }, []);

  const markAllNotificationsRead = useCallback(async () => {
    await notificationService.markAllRead();
    dispatch({ type: NOTIFICATION_ACTIONS.MARK_ALL_READ });
  }, []);

  const markNotificationRead = useCallback((notificationId) => {
    dispatch({ type: NOTIFICATION_ACTIONS.MARK_READ, payload: notificationId });
  }, []);

  const selectUnreadNotificationCount = useCallback(
    () => state.items.filter((n) => !n.read).length,
    [state.items],
  );

  const value = {
    ...state,
    fetchNotifications,
    markAllNotificationsRead,
    markNotificationRead,
    selectUnreadNotificationCount,
  };

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}

export function useNotification() {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotification must be used within NotificationProvider');
  return ctx;
}
