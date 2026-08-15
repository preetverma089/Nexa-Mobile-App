import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../theme/ThemeProvider';
import { ROUTES } from '../../constants/routes';
import { useChat } from '../../context/ChatContext';
import { useUser } from '../../context/UserContext';

import ScreenContainer from '../../components/common/ScreenContainer';
import SearchBar from '../../components/common/SearchBar';
import IconButton from '../../components/common/IconButton';
import EmptyState from '../../components/common/EmptyState';
import { ChatCardSkeleton } from '../../components/common/SkeletonLoader';
import BottomSheet from '../../components/common/BottomSheet';
import ActionSheetItem from '../../components/common/ActionSheetItem';
import ChatCard from '../../components/chat/ChatCard';

function ConversationRow({ conversation, navigation, onLongPress }) {
  const { selectGroupById } = useChat();
  const { selectUserById } = useUser();
  const user = conversation.type === 'direct' ? selectUserById(conversation.userId) : null;
  const group = conversation.type === 'group' ? selectGroupById(conversation.groupId) : null;

  const title = conversation.type === 'group' ? group?.name : user?.fullName;
  const avatar = conversation.type === 'group' ? group?.avatar : user?.avatar;

  return (
    <ChatCard
      conversation={conversation}
      title={title || 'Unknown'}
      avatar={avatar}
      isOnline={user?.isOnline}
      isGroup={conversation.type === 'group'}
      onPress={() =>
        navigation.navigate(ROUTES.CHAT_ROOM, { conversationId: conversation.id })
      }
      onLongPress={() => onLongPress(conversation)}
    />
  );
}

export default function ChatListScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const { conversations, status, fetchConversations, pinConversation, muteConversation } = useChat();
  const [query, setQuery] = useState('');
  const [sheetConversation, setSheetConversation] = useState(null);

  useEffect(() => {
    fetchConversations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sorted = useMemo(() => {
    const list = [...conversations];
    list.sort((a, b) => {
      if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
      return new Date(b.lastMessageAt) - new Date(a.lastMessageAt);
    });
    return list;
  }, [conversations]);

  const filtered = query
    ? sorted.filter((c) => c.lastMessage?.toLowerCase().includes(query.toLowerCase()))
    : sorted;

  return (
    <ScreenContainer edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Chats</Text>
        <View style={styles.headerActions}>
          <IconButton name="filter" onPress={() => {}} />
          <IconButton name="edit" onPress={() => navigation.navigate(ROUTES.NEW_CHAT)} />
        </View>
      </View>

      <SearchBar value={query} onChangeText={setQuery} placeholder="Search chats" style={styles.searchBar} />

      {status === 'loading' ? (
        <View>
          <ChatCardSkeleton />
          <ChatCardSkeleton />
          <ChatCardSkeleton />
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ConversationRow conversation={item} navigation={navigation} onLongPress={setSheetConversation} />
          )}
          contentContainerStyle={{ paddingBottom: 100 }}
          ListEmptyComponent={
            <EmptyState
              icon="message-circle"
              title="No conversations yet"
              description="Start a new chat to begin messaging."
              actionLabel="New Chat"
              onAction={() => navigation.navigate(ROUTES.NEW_CHAT)}
            />
          }
        />
      )}

      <BottomSheet visible={Boolean(sheetConversation)} onClose={() => setSheetConversation(null)}>
        <ActionSheetItem
          icon="pin"
          label={sheetConversation?.isPinned ? 'Unpin chat' : 'Pin chat'}
          onPress={() => {
            pinConversation(sheetConversation.id);
            setSheetConversation(null);
          }}
        />
        <ActionSheetItem
          icon="bell-off"
          label={sheetConversation?.isMuted ? 'Unmute chat' : 'Mute chat'}
          onPress={() => {
            muteConversation(sheetConversation.id);
            setSheetConversation(null);
          }}
        />
        <ActionSheetItem icon="check-circle" label="Mark as read" onPress={() => setSheetConversation(null)} />
        <ActionSheetItem icon="trash-2" label="Delete chat" destructive onPress={() => setSheetConversation(null)} />
      </BottomSheet>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 4,
  },
  searchBar: {
    paddingHorizontal: 16,
    marginBottom: 8,
  },
});
