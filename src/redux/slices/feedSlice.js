import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { feedService } from '../../services/api';

export const fetchFeed = createAsyncThunk('feed/fetchFeed', async (params) =>
  feedService.getFeed(params),
);

export const toggleLikePost = createAsyncThunk('feed/toggleLike', async (postId) =>
  feedService.toggleLike(postId),
);

export const toggleSavePost = createAsyncThunk('feed/toggleSave', async (postId) =>
  feedService.toggleSave(postId),
);

export const createPost = createAsyncThunk('feed/createPost', async (payload) =>
  feedService.createPost(payload),
);

const feedSlice = createSlice({
  name: 'feed',
  initialState: {
    posts: [],
    status: 'idle', // idle | loading | succeeded | failed | refreshing
    hasMore: true,
    error: null,
  },
  reducers: {
    incrementCommentCount: (state, action) => {
      const post = state.posts.find((p) => p.id === action.payload);
      if (post) post.comments += 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFeed.pending, (state, action) => {
        state.status = action.meta.arg?.isRefresh ? 'refreshing' : 'loading';
      })
      .addCase(fetchFeed.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.hasMore = action.payload.hasMore;
        state.posts =
          action.payload.page === 1 ? action.payload.posts : [...state.posts, ...action.payload.posts];
      })
      .addCase(fetchFeed.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(toggleLikePost.fulfilled, (state, action) => {
        const post = state.posts.find((p) => p.id === action.payload.postId);
        if (post) {
          post.isLiked = !post.isLiked;
          post.likes += post.isLiked ? 1 : -1;
        }
      })
      .addCase(toggleSavePost.fulfilled, (state, action) => {
        const post = state.posts.find((p) => p.id === action.payload.postId);
        if (post) post.isSaved = !post.isSaved;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.posts.unshift(action.payload);
      });
  },
});

export const { incrementCommentCount } = feedSlice.actions;

export const selectFeedPosts = (state) => state.feed.posts;
export const selectFeedStatus = (state) => state.feed.status;
export const selectSavedPosts = (state) => state.feed.posts.filter((p) => p.isSaved);

export default feedSlice.reducer;
