import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { userService } from '../../services/api';
import { users as mockUsers } from '../../constants/mockData';

export const fetchSuggestedUsers = createAsyncThunk('user/fetchSuggested', async () =>
  userService.getSuggestedUsers(),
);

export const updateProfile = createAsyncThunk('user/updateProfile', async (payload) =>
  userService.updateProfile(payload),
);

export const toggleFollowUser = createAsyncThunk('user/toggleFollow', async (userId) =>
  userService.toggleFollow(userId),
);

const usersById = mockUsers.reduce((acc, user) => {
  acc[user.id] = user;
  return acc;
}, {});

const userSlice = createSlice({
  name: 'user',
  initialState: {
    byId: usersById,
    suggested: [],
    followingIds: [],
    status: 'idle',
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSuggestedUsers.fulfilled, (state, action) => {
        state.suggested = action.payload;
      })
      .addCase(toggleFollowUser.fulfilled, (state, action) => {
        const { userId } = action.payload;
        if (state.followingIds.includes(userId)) {
          state.followingIds = state.followingIds.filter((id) => id !== userId);
        } else {
          state.followingIds.push(userId);
        }
      });
  },
});

export const selectUserById = (state, userId) => state.user.byId[userId];
export const selectSuggestedUsers = (state) => state.user.suggested;
export const selectIsFollowing = (state, userId) => state.user.followingIds.includes(userId);

export default userSlice.reducer;
