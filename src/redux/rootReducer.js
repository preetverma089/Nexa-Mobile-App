import { combineReducers } from '@reduxjs/toolkit';

import authReducer from './slices/authSlice';
import userReducer from './slices/userSlice';
import feedReducer from './slices/feedSlice';
import storyReducer from './slices/storySlice';
import chatReducer from './slices/chatSlice';
import messageReducer from './slices/messageSlice';
import notificationReducer from './slices/notificationSlice';
import themeReducer from './slices/themeSlice';
import settingsReducer from './slices/settingsSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  user: userReducer,
  feed: feedReducer,
  story: storyReducer,
  chat: chatReducer,
  message: messageReducer,
  notification: notificationReducer,
  theme: themeReducer,
  settings: settingsReducer,
});

export default rootReducer;
