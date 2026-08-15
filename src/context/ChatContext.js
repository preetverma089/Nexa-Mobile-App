import React, { createContext, useCallback, useContext, useReducer } from 'react';
import { chatService } from '../services/api';

// ----- Action types -----
export const CHAT_ACTIONS = {
  FETCH_CONVERSATIONS_START: 'CHAT/FETCH_CONVERSATIONS_START',
  FETCH_CONVERSATIONS_SUCCESS: 'CHAT/FETCH_CONVERSATIONS_SUCCESS',
  FETCH_CONTACTS_SUCCESS: 'CHAT/FETCH_CONTACTS_SUCCESS',
  FETCH_GROUPS_SUCCESS: 'CHAT/FETCH_GROUPS_SUCCESS',
  START_CONVERSATION_SUCCESS: 'CHAT/START_CONVERSATION_SUCCESS',
  CREATE_GROUP_SUCCESS: 'CHAT/CREATE_GROUP_SUCCESS',
  PIN_CONVERSATION_SUCCESS: 'CHAT/PIN_CONVERSATION_SUCCESS',
  MUTE_CONVERSATION_SUCCESS: 'CHAT/MUTE_CONVERSATION_SUCCESS',
  LEAVE_GROUP_SUCCESS: 'CHAT/LEAVE_GROUP_SUCCESS',
  SET_TYPING: 'CHAT/SET_TYPING',
  MARK_CONVERSATION_READ: 'CHAT/MARK_CONVERSATION_READ',
  UPDATE_LAST_MESSAGE: 'CHAT/UPDATE_LAST_MESSAGE',
};

const initialState = {
  conversations: [],
  contacts: [],
  groups: [],
  status: 'idle',
  typingByConversation: {},
};

// ----- Reducer -----
function chatReducer(state, action) {
  switch (action.type) {
    case CHAT_ACTIONS.FETCH_CONVERSATIONS_START:
      return { ...state, status: 'loading' };
    case CHAT_ACTIONS.FETCH_CONVERSATIONS_SUCCESS:
      return { ...state, status: 'succeeded', conversations: action.payload };
    case CHAT_ACTIONS.FETCH_CONTACTS_SUCCESS:
      return { ...state, contacts: action.payload };
    case CHAT_ACTIONS.FETCH_GROUPS_SUCCESS:
      return { ...state, groups: action.payload };
    case CHAT_ACTIONS.START_CONVERSATION_SUCCESS: {
      const exists = state.conversations.some(
        (c) => c.type === 'direct' && c.userId === action.payload.userId,
      );
      return exists ? state : { ...state, conversations: [action.payload, ...state.conversations] };
    }
    case CHAT_ACTIONS.CREATE_GROUP_SUCCESS:
      return {
        ...state,
        conversations: [action.payload.conversation, ...state.conversations],
        groups: [action.payload.group, ...state.groups],
      };
    case CHAT_ACTIONS.PIN_CONVERSATION_SUCCESS:
      return {
        ...state,
        conversations: state.conversations.map((c) =>
          c.id === action.payload.conversationId ? { ...c, isPinned: !c.isPinned } : c,
        ),
      };
    case CHAT_ACTIONS.MUTE_CONVERSATION_SUCCESS:
      return {
        ...state,
        conversations: state.conversations.map((c) =>
          c.id === action.payload.conversationId ? { ...c, isMuted: !c.isMuted } : c,
        ),
      };
    case CHAT_ACTIONS.LEAVE_GROUP_SUCCESS:
      return {
        ...state,
        groups: state.groups.filter((g) => g.id !== action.payload.groupId),
        conversations: state.conversations.filter((c) => c.groupId !== action.payload.groupId),
      };
    case CHAT_ACTIONS.SET_TYPING:
      return {
        ...state,
        typingByConversation: {
          ...state.typingByConversation,
          [action.payload.conversationId]: action.payload.isTyping,
        },
      };
    case CHAT_ACTIONS.MARK_CONVERSATION_READ:
      return {
        ...state,
        conversations: state.conversations.map((c) =>
          c.id === action.payload ? { ...c, unreadCount: 0 } : c,
        ),
      };
    case CHAT_ACTIONS.UPDATE_LAST_MESSAGE: {
      const { conversationId, text, type, isOwn } = action.payload;
      return {
        ...state,
        conversations: state.conversations.map((c) =>
          c.id === conversationId
            ? {
                ...c,
                lastMessage: text,
                lastMessageType: type,
                lastMessageAt: new Date().toISOString(),
                unreadCount: isOwn ? c.unreadCount : c.unreadCount + 1,
              }
            : c,
        ),
      };
    }
    default:
      return state;
  }
}

// ----- Context -----
const ChatContext = createContext(null);

export function ChatProvider({ children }) {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  const fetchConversations = useCallback(async () => {
    dispatch({ type: CHAT_ACTIONS.FETCH_CONVERSATIONS_START });
    const data = await chatService.getConversations();
    dispatch({ type: CHAT_ACTIONS.FETCH_CONVERSATIONS_SUCCESS, payload: data });
  }, []);

  const fetchContacts = useCallback(async () => {
    const data = await chatService.getContacts();
    dispatch({ type: CHAT_ACTIONS.FETCH_CONTACTS_SUCCESS, payload: data });
  }, []);

  const fetchGroups = useCallback(async () => {
    const data = await chatService.getGroups();
    dispatch({ type: CHAT_ACTIONS.FETCH_GROUPS_SUCCESS, payload: data });
  }, []);

  const startConversation = useCallback(async (userId) => {
    const data = await chatService.createConversation(userId);
    dispatch({ type: CHAT_ACTIONS.START_CONVERSATION_SUCCESS, payload: data });
    return data;
  }, []);

  const createGroupChat = useCallback(async (payload) => {
    const data = await chatService.createGroup(payload);
    dispatch({ type: CHAT_ACTIONS.CREATE_GROUP_SUCCESS, payload: data });
    return data;
  }, []);

  const pinConversation = useCallback(async (conversationId) => {
    const data = await chatService.pinConversation(conversationId);
    dispatch({ type: CHAT_ACTIONS.PIN_CONVERSATION_SUCCESS, payload: data });
  }, []);

  const muteConversation = useCallback(async (conversationId) => {
    const data = await chatService.muteConversation(conversationId);
    dispatch({ type: CHAT_ACTIONS.MUTE_CONVERSATION_SUCCESS, payload: data });
  }, []);

  const leaveGroup = useCallback(async (groupId) => {
    const data = await chatService.leaveGroup(groupId);
    dispatch({ type: CHAT_ACTIONS.LEAVE_GROUP_SUCCESS, payload: data });
  }, []);

  const setTyping = useCallback((conversationId, isTyping) => {
    dispatch({ type: CHAT_ACTIONS.SET_TYPING, payload: { conversationId, isTyping } });
  }, []);

  const markConversationRead = useCallback((conversationId) => {
    dispatch({ type: CHAT_ACTIONS.MARK_CONVERSATION_READ, payload: conversationId });
  }, []);

  const updateLastMessage = useCallback((payload) => {
    dispatch({ type: CHAT_ACTIONS.UPDATE_LAST_MESSAGE, payload });
  }, []);

  const selectConversationById = useCallback(
    (id) => state.conversations.find((c) => c.id === id),
    [state.conversations],
  );
  const selectGroupById = useCallback((groupId) => state.groups.find((g) => g.id === groupId), [state.groups]);
  const selectIsTyping = useCallback(
    (conversationId) => Boolean(state.typingByConversation[conversationId]),
    [state.typingByConversation],
  );
  const selectTotalUnreadCount = useCallback(
    () => state.conversations.reduce((sum, c) => sum + c.unreadCount, 0),
    [state.conversations],
  );

  const value = {
    ...state,
    fetchConversations,
    fetchContacts,
    fetchGroups,
    startConversation,
    createGroupChat,
    pinConversation,
    muteConversation,
    leaveGroup,
    setTyping,
    markConversationRead,
    updateLastMessage,
    selectConversationById,
    selectGroupById,
    selectIsTyping,
    selectTotalUnreadCount,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChat must be used within ChatProvider');
  return ctx;
}
