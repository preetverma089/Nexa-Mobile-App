import React, { createContext, useCallback, useContext, useReducer } from 'react';
import { messageService } from '../services/api';
import { useChat } from './ChatContext';

// ----- Action types -----
export const MESSAGE_ACTIONS = {
  FETCH_START: 'MESSAGE/FETCH_START',
  FETCH_SUCCESS: 'MESSAGE/FETCH_SUCCESS',
  SEND_SUCCESS: 'MESSAGE/SEND_SUCCESS',
  UPDATE_STATUS: 'MESSAGE/UPDATE_STATUS',
  ADD_REACTION: 'MESSAGE/ADD_REACTION',
  DELETE_MESSAGE: 'MESSAGE/DELETE_MESSAGE',
};

const initialState = {
  byConversation: {},
  status: {},
};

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

// ----- Reducer -----
function messageReducer(state, action) {
  switch (action.type) {
    case MESSAGE_ACTIONS.FETCH_START:
      return { ...state, status: { ...state.status, [action.payload]: 'loading' } };
    case MESSAGE_ACTIONS.FETCH_SUCCESS:
      return {
        ...state,
        status: { ...state.status, [action.payload.conversationId]: 'succeeded' },
        byConversation: { ...state.byConversation, [action.payload.conversationId]: action.payload.messages },
      };
    case MESSAGE_ACTIONS.SEND_SUCCESS: {
      const { conversationId } = action.payload;
      const existing = state.byConversation[conversationId] || [];
      return {
        ...state,
        byConversation: { ...state.byConversation, [conversationId]: [...existing, action.payload] },
      };
    }
    case MESSAGE_ACTIONS.UPDATE_STATUS: {
      const { conversationId, messageId, status } = action.payload;
      const list = state.byConversation[conversationId];
      if (!list) return state;
      return {
        ...state,
        byConversation: {
          ...state.byConversation,
          [conversationId]: list.map((m) => (m.id === messageId ? { ...m, status } : m)),
        },
      };
    }
    case MESSAGE_ACTIONS.ADD_REACTION: {
      const { conversationId, messageId, emoji, userId } = action.payload;
      const list = state.byConversation[conversationId];
      if (!list) return state;
      return {
        ...state,
        byConversation: {
          ...state.byConversation,
          [conversationId]: list.map((m) =>
            m.id === messageId ? { ...m, reactions: [...(m.reactions || []), { emoji, userId }] } : m,
          ),
        },
      };
    }
    case MESSAGE_ACTIONS.DELETE_MESSAGE: {
      const { conversationId, messageId } = action.payload;
      const list = state.byConversation[conversationId];
      if (!list) return state;
      return {
        ...state,
        byConversation: {
          ...state.byConversation,
          [conversationId]: list.filter((m) => m.id !== messageId),
        },
      };
    }
    default:
      return state;
  }
}

// ----- Context -----
const MessageContext = createContext(null);

export function MessageProvider({ children }) {
  const [state, dispatch] = useReducer(messageReducer, initialState);
  const { updateLastMessage } = useChat();

  const fetchMessages = useCallback(async (conversationId) => {
    dispatch({ type: MESSAGE_ACTIONS.FETCH_START, payload: conversationId });
    const messages = await messageService.getMessages(conversationId);
    dispatch({ type: MESSAGE_ACTIONS.FETCH_SUCCESS, payload: { conversationId, messages } });
  }, []);

  const updateMessageStatus = useCallback((payload) => {
    dispatch({ type: MESSAGE_ACTIONS.UPDATE_STATUS, payload });
  }, []);

  const sendMessage = useCallback(
    async ({ conversationId, type, ...payload }) => {
      const message = await messageService.sendMessage({ conversationId, type, ...payload });
      dispatch({ type: MESSAGE_ACTIONS.SEND_SUCCESS, payload: message });

      updateLastMessage({
        conversationId,
        text: type === 'text' ? payload.text : previewForType(type),
        type,
        isOwn: true,
      });

      // Simulate delivered -> read receipts, structured so a socket 'message:status' event
      // can drive this dispatch instead once real-time is wired up.
      setTimeout(() => {
        updateMessageStatus({ conversationId, messageId: message.id, status: 'delivered' });
      }, 900);
      setTimeout(() => {
        updateMessageStatus({ conversationId, messageId: message.id, status: 'read' });
      }, 2200);

      return message;
    },
    [updateLastMessage, updateMessageStatus],
  );

  const addReaction = useCallback((payload) => {
    dispatch({ type: MESSAGE_ACTIONS.ADD_REACTION, payload });
  }, []);

  const deleteMessage = useCallback((payload) => {
    dispatch({ type: MESSAGE_ACTIONS.DELETE_MESSAGE, payload });
  }, []);

  const selectMessagesForConversation = useCallback(
    (conversationId) => state.byConversation[conversationId] || [],
    [state.byConversation],
  );
  const selectMessagesStatus = useCallback(
    (conversationId) => state.status[conversationId] || 'idle',
    [state.status],
  );

  const value = {
    ...state,
    fetchMessages,
    sendMessage,
    updateMessageStatus,
    addReaction,
    deleteMessage,
    selectMessagesForConversation,
    selectMessagesStatus,
  };

  return <MessageContext.Provider value={value}>{children}</MessageContext.Provider>;
}

export function useMessage() {
  const ctx = useContext(MessageContext);
  if (!ctx) throw new Error('useMessage must be used within MessageProvider');
  return ctx;
}
