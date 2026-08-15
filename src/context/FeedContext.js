import React, { createContext, useCallback, useContext, useReducer } from 'react';
import { feedService } from '../services/api';

// ----- Action types -----
export const FEED_ACTIONS = {
  FETCH_START: 'FEED/FETCH_START',
  FETCH_SUCCESS: 'FEED/FETCH_SUCCESS',
  FETCH_FAILURE: 'FEED/FETCH_FAILURE',
  TOGGLE_LIKE_SUCCESS: 'FEED/TOGGLE_LIKE_SUCCESS',
  TOGGLE_SAVE_SUCCESS: 'FEED/TOGGLE_SAVE_SUCCESS',
  CREATE_POST_SUCCESS: 'FEED/CREATE_POST_SUCCESS',
  INCREMENT_COMMENT_COUNT: 'FEED/INCREMENT_COMMENT_COUNT',
};

const initialState = {
  posts: [],
  status: 'idle', // idle | loading | succeeded | failed | refreshing
  hasMore: true,
  error: null,
};

// ----- Reducer -----
function feedReducer(state, action) {
  switch (action.type) {
    case FEED_ACTIONS.FETCH_START:
      return { ...state, status: action.payload?.isRefresh ? 'refreshing' : 'loading' };
    case FEED_ACTIONS.FETCH_SUCCESS:
      return {
        ...state,
        status: 'succeeded',
        hasMore: action.payload.hasMore,
        posts: action.payload.page === 1 ? action.payload.posts : [...state.posts, ...action.payload.posts],
      };
    case FEED_ACTIONS.FETCH_FAILURE:
      return { ...state, status: 'failed', error: action.payload };
    case FEED_ACTIONS.TOGGLE_LIKE_SUCCESS:
      return {
        ...state,
        posts: state.posts.map((post) => {
          if (post.id !== action.payload.postId) return post;
          const isLiked = !post.isLiked;
          return { ...post, isLiked, likes: post.likes + (isLiked ? 1 : -1) };
        }),
      };
    case FEED_ACTIONS.TOGGLE_SAVE_SUCCESS:
      return {
        ...state,
        posts: state.posts.map((post) =>
          post.id === action.payload.postId ? { ...post, isSaved: !post.isSaved } : post,
        ),
      };
    case FEED_ACTIONS.CREATE_POST_SUCCESS:
      return { ...state, posts: [action.payload, ...state.posts] };
    case FEED_ACTIONS.INCREMENT_COMMENT_COUNT:
      return {
        ...state,
        posts: state.posts.map((post) =>
          post.id === action.payload ? { ...post, comments: post.comments + 1 } : post,
        ),
      };
    default:
      return state;
  }
}

// ----- Context -----
const FeedContext = createContext(null);

export function FeedProvider({ children }) {
  const [state, dispatch] = useReducer(feedReducer, initialState);

  const fetchFeed = useCallback(async (params = {}) => {
    dispatch({ type: FEED_ACTIONS.FETCH_START, payload: params });
    try {
      const data = await feedService.getFeed(params);
      dispatch({ type: FEED_ACTIONS.FETCH_SUCCESS, payload: data });
    } catch (err) {
      dispatch({ type: FEED_ACTIONS.FETCH_FAILURE, payload: err.message });
    }
  }, []);

  const toggleLikePost = useCallback(async (postId) => {
    const data = await feedService.toggleLike(postId);
    dispatch({ type: FEED_ACTIONS.TOGGLE_LIKE_SUCCESS, payload: data });
  }, []);

  const toggleSavePost = useCallback(async (postId) => {
    const data = await feedService.toggleSave(postId);
    dispatch({ type: FEED_ACTIONS.TOGGLE_SAVE_SUCCESS, payload: data });
  }, []);

  const createPost = useCallback(async (payload) => {
    const data = await feedService.createPost(payload);
    dispatch({ type: FEED_ACTIONS.CREATE_POST_SUCCESS, payload: data });
    return data;
  }, []);

  const incrementCommentCount = useCallback((postId) => {
    dispatch({ type: FEED_ACTIONS.INCREMENT_COMMENT_COUNT, payload: postId });
  }, []);

  const selectSavedPosts = useCallback(() => state.posts.filter((p) => p.isSaved), [state.posts]);

  const value = {
    ...state,
    fetchFeed,
    toggleLikePost,
    toggleSavePost,
    createPost,
    incrementCommentCount,
    selectSavedPosts,
  };

  return <FeedContext.Provider value={value}>{children}</FeedContext.Provider>;
}

export function useFeed() {
  const ctx = useContext(FeedContext);
  if (!ctx) throw new Error('useFeed must be used within FeedProvider');
  return ctx;
}
