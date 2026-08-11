import { resolveMock } from './mockUtils';
import { users, findUser, currentUser } from '../../constants/mockData';

export const userService = {
  async getProfile(userId) {
    // const { data } = await apiClient.get(`/users/${userId}`);
    return resolveMock(userId ? findUser(userId) : currentUser, { delay: 400 });
  },

  async updateProfile(payload) {
    // const { data } = await apiClient.put('/users/me', payload);
    return resolveMock({ ...currentUser, ...payload }, { delay: 500 });
  },

  async searchUsers(query) {
    // const { data } = await apiClient.get('/users/search', { params: { q: query } });
    const q = query.trim().toLowerCase();
    const results = !q
      ? users
      : users.filter(
          (u) => u.username.toLowerCase().includes(q) || u.fullName.toLowerCase().includes(q),
        );
    return resolveMock(results, { delay: 350 });
  },

  async toggleFollow(userId) {
    // const { data } = await apiClient.post(`/users/${userId}/follow`);
    return resolveMock({ userId, following: true }, { delay: 250 });
  },

  async getSuggestedUsers() {
    // const { data } = await apiClient.get('/users/suggested');
    return resolveMock(users.slice(0, 6), { delay: 400 });
  },

  async blockUser(userId) {
    // await apiClient.post(`/users/${userId}/block`);
    return resolveMock({ userId, blocked: true }, { delay: 300 });
  },
};

export default userService;
