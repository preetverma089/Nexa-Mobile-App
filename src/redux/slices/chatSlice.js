import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { chatService } from '../../services/api';

export const fetchConversations = createAsyncThunk('chat/fetchConversations', async () =>
  chatService.getConversations(),
);

export const fetchContacts = createAsyncThunk('chat/fetchContacts', async () =>
  chatService.getContacts(),
);

export const fetchGroups = createAsyncThunk('chat/fetchGroups', async () => chatService.getGroups());

export const startConversation = createAsyncThunk('chat/startConversation', async (userId) =>
  chatService.createConversation(userId),
);

export const createGroupChat = createAsyncThunk('chat/createGroupChat', async (payload) =>
  chatService.createGroup(payload),
);

export const pinConversation = createAsyncThunk('chat/pinConversation', async (conversationId) =>
  chatService.pinConversation(conversationId),
);

export const muteConversation = createAsyncThunk('chat/muteConversation', async (conversationId) =>
  chatService.muteConversation(conversationId),
);

export const leaveGroup = createAsyncThunk('chat/leaveGroup', async (groupId) =>
  chatService.leaveGroup(groupId),
);

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    conversations: [],
    contacts: [],
    groups: [],
    status: 'idle',
    typingByConversation: {},
  },
  reducers: {
    setTyping: (state, action) => {
      const { conversationId, isTyping } = action.payload;
      state.typingByConversation[conversationId] = isTyping;
    },
    markConversationRead: (state, action) => {
      const conversation = state.conversations.find((c) => c.id === action.payload);
      if (conversation) conversation.unreadCount = 0;
    },
    updateLastMessage: (state, action) => {
      const { conversationId, text, type, isOwn } = action.payload;
      const conversation = state.conversations.find((c) => c.id === conversationId);
      if (conversation) {
        conversation.lastMessage = text;
        conversation.lastMessageType = type;
        conversation.lastMessageAt = new Date().toISOString();
        if (!isOwn) conversation.unreadCount += 1;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchConversations.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchConversations.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.conversations = action.payload;
      })
      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.contacts = action.payload;
      })
      .addCase(fetchGroups.fulfilled, (state, action) => {
        state.groups = action.payload;
      })
      .addCase(startConversation.fulfilled, (state, action) => {
        const exists = state.conversations.some(
          (c) => c.type === 'direct' && c.userId === action.payload.userId,
        );
        if (!exists) state.conversations.unshift(action.payload);
      })
      .addCase(createGroupChat.fulfilled, (state, action) => {
        state.conversations.unshift(action.payload.conversation);
        state.groups.unshift(action.payload.group);
      })
      .addCase(pinConversation.fulfilled, (state, action) => {
        const conversation = state.conversations.find((c) => c.id === action.payload.conversationId);
        if (conversation) conversation.isPinned = !conversation.isPinned;
      })
      .addCase(muteConversation.fulfilled, (state, action) => {
        const conversation = state.conversations.find((c) => c.id === action.payload.conversationId);
        if (conversation) conversation.isMuted = !conversation.isMuted;
      })
      .addCase(leaveGroup.fulfilled, (state, action) => {
        state.groups = state.groups.filter((g) => g.id !== action.payload.groupId);
        state.conversations = state.conversations.filter((c) => c.groupId !== action.payload.groupId);
      });
  },
});

export const { setTyping, markConversationRead, updateLastMessage } = chatSlice.actions;

export const selectConversations = (state) => state.chat.conversations;
export const selectContacts = (state) => state.chat.contacts;
export const selectGroups = (state) => state.chat.groups;
export const selectGroupById = (state, groupId) => state.chat.groups.find((g) => g.id === groupId);
export const selectConversationById = (state, id) => state.chat.conversations.find((c) => c.id === id);
export const selectIsTyping = (state, conversationId) =>
  Boolean(state.chat.typingByConversation[conversationId]);
export const selectTotalUnreadCount = (state) =>
  state.chat.conversations.reduce((sum, c) => sum + c.unreadCount, 0);

export default chatSlice.reducer;
