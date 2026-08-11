import { resolveMock } from './mockUtils';
import { notifications as mockNotifications } from '../../constants/mockData';

export const notificationService = {
  async getNotifications() {
    // const { data } = await apiClient.get('/notifications');
    return resolveMock(mockNotifications, { delay: 500 });
  },

  async markAllRead() {
    // await apiClient.post('/notifications/read-all');
    return resolveMock({ success: true }, { delay: 200 });
  },

  async markRead(notificationId) {
    return resolveMock({ notificationId }, { delay: 150 });
  },
};

export default notificationService;
