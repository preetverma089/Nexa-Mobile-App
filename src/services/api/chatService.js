import { resolveMock } from './mockUtils';
import { conversations as mockConversations, users, groups } from '../../constants/mockData';

export const chatService = {
  async getConversations() {
    // const { data } = await apiClient.get('/conversations');
    return resolveMock(mockConversations, { delay: 500 });
  },

  async createConversation(userId) {
    // const { data } = await apiClient.post('/conversations', { userId });
    return resolveMock(
      {
        id: `c${Date.now()}`,
        type: 'direct',
        userId,
        lastMessage: '',
        lastMessageAt: new Date().toISOString(),
        unreadCount: 0,
        isPinned: false,
        isMuted: false,
        isTyping: false,
      },
      { delay: 400 },
    );
  },

  async createGroup({ name, memberIds, avatar }) {
    // const { data } = await apiClient.post('/groups', { name, memberIds, avatar });
    const groupId = `g${Date.now()}`;
    return resolveMock(
      {
        conversation: {
          id: `c${Date.now()}`,
          type: 'group',
          groupId,
          lastMessage: 'Group created',
          lastMessageAt: new Date().toISOString(),
          unreadCount: 0,
          isPinned: false,
          isMuted: false,
          isTyping: false,
        },
        group: { id: groupId, name, avatar, memberIds: [...memberIds, 'u0'], admins: ['u0'], description: '' },
      },
      { delay: 700 },
    );
  },

  async getContacts() {
    // const { data } = await apiClient.get('/contacts');
    return resolveMock(users, { delay: 400 });
  },

  async getGroups() {
    return resolveMock(groups, { delay: 400 });
  },

  async pinConversation(conversationId) {
    return resolveMock({ conversationId }, { delay: 150 });
  },

  async muteConversation(conversationId) {
    return resolveMock({ conversationId }, { delay: 150 });
  },

  async leaveGroup(groupId) {
    return resolveMock({ groupId }, { delay: 400 });
  },
};

export default chatService;
