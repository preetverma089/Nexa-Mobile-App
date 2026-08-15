import React, { createContext, useCallback, useContext, useReducer } from 'react';
import { storyService } from '../services/api';

// ----- Action types -----
export const STORY_ACTIONS = {
  FETCH_START: 'STORY/FETCH_START',
  FETCH_SUCCESS: 'STORY/FETCH_SUCCESS',
  CREATE_SUCCESS: 'STORY/CREATE_SUCCESS',
  MARK_SEEN_SUCCESS: 'STORY/MARK_SEEN_SUCCESS',
};

const initialState = {
  stories: [],
  status: 'idle',
  myStories: [],
};

// ----- Reducer -----
function storyReducer(state, action) {
  switch (action.type) {
    case STORY_ACTIONS.FETCH_START:
      return { ...state, status: 'loading' };
    case STORY_ACTIONS.FETCH_SUCCESS:
      return { ...state, status: 'succeeded', stories: action.payload };
    case STORY_ACTIONS.CREATE_SUCCESS:
      return { ...state, myStories: [...state.myStories, action.payload] };
    case STORY_ACTIONS.MARK_SEEN_SUCCESS:
      return {
        ...state,
        stories: state.stories.map((story) =>
          story.id === action.payload.storyId ? { ...story, seen: true } : story,
        ),
      };
    default:
      return state;
  }
}

// ----- Context -----
const StoryContext = createContext(null);

export function StoryProvider({ children }) {
  const [state, dispatch] = useReducer(storyReducer, initialState);

  const fetchStories = useCallback(async () => {
    dispatch({ type: STORY_ACTIONS.FETCH_START });
    const data = await storyService.getStories();
    dispatch({ type: STORY_ACTIONS.FETCH_SUCCESS, payload: data });
  }, []);

  const createStory = useCallback(async (payload) => {
    const data = await storyService.createStory(payload);
    dispatch({ type: STORY_ACTIONS.CREATE_SUCCESS, payload: data });
    return data;
  }, []);

  const markStorySeen = useCallback(async (storyId) => {
    const data = await storyService.markSeen(storyId);
    dispatch({ type: STORY_ACTIONS.MARK_SEEN_SUCCESS, payload: data });
  }, []);

  const value = { ...state, fetchStories, createStory, markStorySeen };

  return <StoryContext.Provider value={value}>{children}</StoryContext.Provider>;
}

export function useStory() {
  const ctx = useContext(StoryContext);
  if (!ctx) throw new Error('useStory must be used within StoryProvider');
  return ctx;
}
