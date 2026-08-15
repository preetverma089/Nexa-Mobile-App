import React, { createContext, useCallback, useContext, useReducer } from 'react';
import { userService } from '../services/api';
import { users as mockUsers } from '../constants/mockData';

// ----- Action types -----
export const USER_ACTIONS = {
  FETCH_SUGGESTED_SUCCESS: 'USER/FETCH_SUGGESTED_SUCCESS',
  TOGGLE_FOLLOW_SUCCESS: 'USER/TOGGLE_FOLLOW_SUCCESS',
};

const usersById = mockUsers.reduce((acc, user) => {
  acc[user.id] = user;
  return acc;
}, {});

const initialState = {
  byId: usersById,
  suggested: [],
  followingIds: [],
  status: 'idle',
};

// ----- Reducer -----
function userReducer(state, action) {
  switch (action.type) {
    case USER_ACTIONS.FETCH_SUGGESTED_SUCCESS:
      return { ...state, suggested: action.payload };
    case USER_ACTIONS.TOGGLE_FOLLOW_SUCCESS: {
      const { userId } = action.payload;
      const isFollowing = state.followingIds.includes(userId);
      return {
        ...state,
        followingIds: isFollowing
          ? state.followingIds.filter((id) => id !== userId)
          : [...state.followingIds, userId],
      };
    }
    default:
      return state;
  }
}

// ----- Context -----
const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [state, dispatch] = useReducer(userReducer, initialState);

  const fetchSuggestedUsers = useCallback(async () => {
    const data = await userService.getSuggestedUsers();
    dispatch({ type: USER_ACTIONS.FETCH_SUGGESTED_SUCCESS, payload: data });
    return data;
  }, []);

  const updateProfile = useCallback(async (payload) => userService.updateProfile(payload), []);

  const toggleFollowUser = useCallback(async (userId) => {
    const data = await userService.toggleFollow(userId);
    dispatch({ type: USER_ACTIONS.TOGGLE_FOLLOW_SUCCESS, payload: data });
    return data;
  }, []);

  const selectUserById = useCallback((userId) => state.byId[userId], [state.byId]);
  const selectIsFollowing = useCallback((userId) => state.followingIds.includes(userId), [state.followingIds]);

  const value = {
    ...state,
    fetchSuggestedUsers,
    updateProfile,
    toggleFollowUser,
    selectUserById,
    selectIsFollowing,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within UserProvider');
  return ctx;
}
