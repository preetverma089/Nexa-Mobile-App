import { resolveMock } from './mockUtils';
import { messagesByConversation } from '../../constants/mockData';

export const messageService = {
  async getMessages(conversationId) {
    // const { data } = await apiClient.get(`/conversations/${conversationId}/messages`);
    return resolveMock(messagesByConversation[conversationId] || [], { delay: 450 });
  },

  async sendMessage({ conversationId, type = 'text', ...payload }) {
    // const { data } = await apiClient.post(`/conversations/${conversationId}/messages`, { type, ...payload });
    // This is structured so a Socket.IO emit('message:send', payload) can replace it later
    // without changing anything on the UI/redux side.
    return resolveMock(
      {
        id: `m${Date.now()}`,
        conversationId,
        senderId: 'u0',
        type,
        status: 'sent',
        createdAt: new Date().toISOString(),
        ...payload,
      },
      { delay: 250 },
    );
  },

  async markAsRead(conversationId) {
    // await apiClient.post(`/conversations/${conversationId}/read`);
    return resolveMock({ conversationId }, { delay: 100 });
  },

  async deleteMessage(messageId) {
    return resolveMock({ messageId }, { delay: 200 });
  },

  async addReaction({ messageId, emoji }) {
    return resolveMock({ messageId, emoji }, { delay: 150 });
  },
};

export default messageService;
