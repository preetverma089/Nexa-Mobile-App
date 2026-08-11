import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { messageService } from '../../services/api';
import { updateLastMessage } from './chatSlice';

export const fetchMessages = createAsyncThunk('message/fetchMessages', async (conversationId) => {
  const messages = await messageService.getMessages(conversationId);
  return { conversationId, messages };
});

export const sendMessage = createAsyncThunk(
  'message/sendMessage',
  async ({ conversationId, type, ...payload }, { dispatch }) => {
    const message = await messageService.sendMessage({ conversationId, type, ...payload });
    dispatch(
      updateLastMessage({
        conversationId,
        text: type === 'text' ? payload.text : previewForType(type),
        type,
        isOwn: true,
      }),
    );
    // Simulate delivered -> read receipts, structured so a socket 'message:status' event
    // can drive this dispatch instead once real-time is wired up.
    setTimeout(() => {
      dispatch(updateMessageStatus({ conversationId, messageId: message.id, status: 'delivered' }));
    }, 900);
    setTimeout(() => {
      dispatch(updateMessageStatus({ conversationId, messageId: message.id, status: 'read' }));
    }, 2200);
    return message;
  },
);

function previewForType(type) {
  switch (type) {
    case 'image':
      return '📷 Photo';
    case 'voice':
      return '🎤 Voice message';
    case 'document':
      return '📄 Document';
    case 'location':
      return '📍 Location';
    default:
      return '';
  }
}

const messageSlice = createSlice({
  name: 'message',
  initialState: {
    byConversation: {},
    status: {},
  },
  reducers: {
    updateMessageStatus: (state, action) => {
      const { conversationId, messageId, status } = action.payload;
      const list = state.byConversation[conversationId];
      const message = list?.find((m) => m.id === messageId);
      if (message) message.status = status;
    },
    addReaction: (state, action) => {
      const { conversationId, messageId, emoji, userId } = action.payload;
      const message = state.byConversation[conversationId]?.find((m) => m.id === messageId);
      if (message) {
        message.reactions = message.reactions || [];
        message.reactions.push({ emoji, userId });
      }
    },
    deleteMessage: (state, action) => {
      const { conversationId, messageId } = action.payload;
      if (state.byConversation[conversationId]) {
        state.byConversation[conversationId] = state.byConversation[conversationId].filter(
          (m) => m.id !== messageId,
        );
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMessages.pending, (state, action) => {
        state.status[action.meta.arg] = 'loading';
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.status[action.payload.conversationId] = 'succeeded';
        state.byConversation[action.payload.conversationId] = action.payload.messages;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        const { conversationId } = action.payload;
        if (!state.byConversation[conversationId]) state.byConversation[conversationId] = [];
        state.byConversation[conversationId].push(action.payload);
      });
  },
});

export const { updateMessageStatus, addReaction, deleteMessage } = messageSlice.actions;

export const selectMessagesForConversation = (state, conversationId) =>
  state.message.byConversation[conversationId] || [];
export const selectMessagesStatus = (state, conversationId) =>
  state.message.status[conversationId] || 'idle';

export default messageSlice.reducer;
