import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { storyService } from '../../services/api';

export const fetchStories = createAsyncThunk('story/fetchStories', async () =>
  storyService.getStories(),
);

export const createStory = createAsyncThunk('story/createStory', async (payload) =>
  storyService.createStory(payload),
);

export const markStorySeen = createAsyncThunk('story/markSeen', async (storyId) =>
  storyService.markSeen(storyId),
);

const storySlice = createSlice({
  name: 'story',
  initialState: {
    stories: [],
    status: 'idle',
    myStories: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStories.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchStories.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.stories = action.payload;
      })
      .addCase(createStory.fulfilled, (state, action) => {
        state.myStories.push(action.payload);
      })
      .addCase(markStorySeen.fulfilled, (state, action) => {
        const story = state.stories.find((s) => s.id === action.payload.storyId);
        if (story) story.seen = true;
      });
  },
});

export const selectStories = (state) => state.story.stories;
export const selectMyStories = (state) => state.story.myStories;

export default storySlice.reducer;
