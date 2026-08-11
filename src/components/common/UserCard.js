import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import Avatar from './Avatar';
import CustomButton from './CustomButton';
import Icon from './Icon';

export default function UserCard({ user, onPress, rightElement, showFollowButton, isFollowing, onFollowToggle, subtitle }) {
  const theme = useTheme();
  return (
    <Pressable onPress={onPress} style={styles.row}>
      <Avatar uri={user.avatar} name={user.fullName} size={50} showOnline isOnline={user.isOnline} />
      <View style={styles.middle}>
        <View style={styles.nameRow}>
          <Text style={[styles.username, { color: theme.colors.text }]} numberOfLines={1}>
            {user.username}
          </Text>
          {user.isVerified && (
            <Icon name="checkmark-circle" family="Ionicons" size={13} color={theme.colors.primary} style={{ marginLeft: 4 }} />
          )}
        </View>
        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]} numberOfLines={1}>
          {subtitle || user.fullName}
        </Text>
      </View>
      {showFollowButton ? (
        <CustomButton
          title={isFollowing ? 'Following' : 'Follow'}
          variant={isFollowing ? 'secondary' : 'primary'}
          size="sm"
          fullWidth={false}
          onPress={onFollowToggle}
          style={styles.followBtn}
        />
      ) : (
        rightElement
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  middle: {
    flex: 1,
    marginLeft: 12,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  username: {
    fontSize: 14.5,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  followBtn: {
    paddingHorizontal: 18,
  },
});
