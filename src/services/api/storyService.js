import { resolveMock } from './mockUtils';
import { stories as mockStories } from '../../constants/mockData';

export const storyService = {
  async getStories() {
    // const { data } = await apiClient.get('/stories');
    return resolveMock(mockStories, { delay: 500 });
  },

  async createStory(payload) {
    // const { data } = await apiClient.post('/stories', payload);
    return resolveMock(
      {
        id: `s${Date.now()}`,
        userId: 'u0',
        seen: false,
        createdAt: new Date().toISOString(),
        items: [{ id: `s${Date.now()}-1`, type: 'image', duration: 5000, ...payload }],
      },
      { delay: 800 },
    );
  },

  async markSeen(storyId) {
    // await apiClient.post(`/stories/${storyId}/seen`);
    return resolveMock({ storyId }, { delay: 100 });
  },

  async reactToStory(storyId, emoji) {
    // await apiClient.post(`/stories/${storyId}/react`, { emoji });
    return resolveMock({ storyId, emoji }, { delay: 150 });
  },
};

export default storyService;
