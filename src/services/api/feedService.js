import { resolveMock } from './mockUtils';
import { posts as mockPosts, hashtags } from '../../constants/mockData';

export const feedService = {
  async getFeed({ page = 1 } = {}) {
    // const { data } = await apiClient.get('/feed', { params: { page } });
    return resolveMock({ posts: mockPosts, page, hasMore: page < 2 }, { delay: 700 });
  },

  async getPost(postId) {
    // const { data } = await apiClient.get(`/posts/${postId}`);
    return resolveMock(mockPosts.find((p) => p.id === postId), { delay: 300 });
  },

  async createPost(payload) {
    // const { data } = await apiClient.post('/posts', payload);
    return resolveMock(
      {
        id: `p${Date.now()}`,
        userId: 'u0',
        likes: 0,
        comments: 0,
        shares: 0,
        isLiked: false,
        isSaved: false,
        createdAt: new Date().toISOString(),
        ...payload,
      },
      { delay: 900 },
    );
  },

  async toggleLike(postId) {
    // const { data } = await apiClient.post(`/posts/${postId}/like`);
    return resolveMock({ postId }, { delay: 150 });
  },

  async toggleSave(postId) {
    // const { data } = await apiClient.post(`/posts/${postId}/save`);
    return resolveMock({ postId }, { delay: 150 });
  },

  async getComments(postId) {
    // const { data } = await apiClient.get(`/posts/${postId}/comments`);
    return resolveMock(
      [
        { id: 'cm1', userId: 'u3', text: 'This is stunning! 😍', createdAt: new Date().toISOString() },
        { id: 'cm2', userId: 'u4', text: 'Great shot as always', createdAt: new Date().toISOString() },
        { id: 'cm3', userId: 'u7', text: 'Where was this taken?', createdAt: new Date().toISOString() },
      ],
      { delay: 400 },
    );
  },

  async addComment(postId, text) {
    // const { data } = await apiClient.post(`/posts/${postId}/comments`, { text });
    return resolveMock(
      { id: `cm${Date.now()}`, userId: 'u0', text, createdAt: new Date().toISOString() },
      { delay: 300 },
    );
  },

  async getTrendingHashtags() {
    // const { data } = await apiClient.get('/hashtags/trending');
    return resolveMock(hashtags, { delay: 350 });
  },
};

export default feedService;
