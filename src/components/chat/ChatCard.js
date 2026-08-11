import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import { formatChatListTime } from '../../utils/formatTime';
import Avatar from '../common/Avatar';
import Icon from '../common/Icon';
import Badge from '../common/Badge';

export default function ChatCard({ conversation, title, avatar, isOnline, isGroup, onPress, onLongPress }) {
  const theme = useTheme();
  const isTyping = conversation.isTyping;

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: theme.colors.cardAlt }]}
    >
      <Avatar uri={avatar} name={title} size={56} showOnline={!isGroup} isOnline={isOnline} />
      <View style={styles.middle}>
        <View style={styles.topRow}>
          <View style={styles.titleRow}>
            {conversation.isPinned && (
              <Icon name="pin" size={12} color={theme.colors.textSecondary} style={{ marginRight: 4 }} />
            )}
            <Text numberOfLines={1} style={[styles.title, { color: theme.colors.text }]}>
              {title}
            </Text>
          </View>
          <Text style={[styles.time, { color: conversation.unreadCount ? theme.colors.primary : theme.colors.textSecondary }]}>
            {formatChatListTime(conversation.lastMessageAt)}
          </Text>
        </View>
        <View style={styles.bottomRow}>
          {isTyping ? (
            <Text style={[styles.typing, { color: theme.colors.primary }]}>typing…</Text>
          ) : (
            <Text
              numberOfLines={1}
              style={[
                styles.message,
                { color: conversation.unreadCount ? theme.colors.text : theme.colors.textSecondary },
                conversation.unreadCount ? { fontWeight: '600' } : null,
              ]}
            >
              {conversation.lastMessage}
            </Text>
          )}
          <View style={styles.trailingIcons}>
            {conversation.isMuted && (
              <Icon name="bell-off" size={14} color={theme.colors.textSecondary} style={{ marginRight: 6 }} />
            )}
            <Badge count={conversation.unreadCount} />
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  middle: {
    flex: 1,
    marginLeft: 12,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  title: {
    fontSize: 15.5,
    fontWeight: '600',
    flexShrink: 1,
  },
  time: {
    fontSize: 12,
    marginLeft: 8,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 3,
  },
  message: {
    fontSize: 13.5,
    flex: 1,
  },
  typing: {
    fontSize: 13.5,
    fontWeight: '600',
    fontStyle: 'italic',
  },
  trailingIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
  },
});
