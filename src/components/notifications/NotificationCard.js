import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import { formatRelativeTime } from '../../utils/formatTime';
import Avatar from '../common/Avatar';
import Icon from '../common/Icon';

const ICONS = {
  like: { name: 'heart', family: 'Ionicons', color: '#EF4444' },
  comment: { name: 'chatbubble', family: 'Ionicons', color: '#3B82F6' },
  follow: { name: 'person-add', family: 'Ionicons', color: '#6C63FF' },
  message: { name: 'mail', family: 'Ionicons', color: '#22C55E' },
  mention: { name: 'at', family: 'Ionicons', color: '#8B5CF6' },
  group_invite: { name: 'people', family: 'Ionicons', color: '#6C63FF' },
  story_reaction: { name: 'flame', family: 'Ionicons', color: '#F59E0B' },
  friend_request: { name: 'person-add', family: 'Ionicons', color: '#6C63FF' },
};

export default function NotificationCard({ notification, user, onPress }) {
  const theme = useTheme();
  const iconMeta = ICONS[notification.type] || ICONS.like;

  return (
    <Pressable
      onPress={onPress}
      style={[styles.row, !notification.read && { backgroundColor: theme.colors.cardAlt }]}
    >
      <View style={styles.avatarWrap}>
        <Avatar uri={user?.avatar} name={user?.fullName} size={48} />
        <View style={[styles.iconBadge, { backgroundColor: iconMeta.color, borderColor: theme.colors.background }]}>
          <Icon name={iconMeta.name} family={iconMeta.family} size={11} color="#fff" />
        </View>
      </View>
      <View style={styles.middle}>
        <Text style={{ color: theme.colors.text, fontSize: 14 }}>
          <Text style={{ fontWeight: '700' }}>{user?.fullName || 'Someone'}</Text> {notification.message}
        </Text>
        <Text style={[styles.time, { color: theme.colors.textSecondary }]}>
          {formatRelativeTime(notification.createdAt)}
        </Text>
      </View>
      {!notification.read && <View style={[styles.unreadDot, { backgroundColor: theme.colors.primary }]} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  avatarWrap: {
    position: 'relative',
  },
  iconBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  middle: {
    flex: 1,
    marginLeft: 12,
  },
  time: {
    fontSize: 12,
    marginTop: 3,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 8,
  },
});
