import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { notificationService } from '../../services/api';

export const fetchNotifications = createAsyncThunk('notification/fetch', async () =>
  notificationService.getNotifications(),
);

export const markAllNotificationsRead = createAsyncThunk('notification/markAllRead', async () =>
  notificationService.markAllRead(),
);

const notificationSlice = createSlice({
  name: 'notification',
  initialState: {
    items: [],
    status: 'idle',
  },
  reducers: {
    markNotificationRead: (state, action) => {
      const item = state.items.find((n) => n.id === action.payload);
      if (item) item.read = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(markAllNotificationsRead.fulfilled, (state) => {
        state.items.forEach((n) => {
          n.read = true;
        });
      });
  },
});

export const { markNotificationRead } = notificationSlice.actions;

export const selectNotifications = (state) => state.notification.items;
export const selectUnreadNotificationCount = (state) =>
  state.notification.items.filter((n) => !n.read).length;

export default notificationSlice.reducer;
