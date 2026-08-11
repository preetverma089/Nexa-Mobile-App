import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../theme/ThemeProvider';
import Avatar from '../common/Avatar';
import CustomButton from '../common/CustomButton';
import IconButton from '../common/IconButton';
import StatItem from './StatItem';

export default function ProfileHeader({
  user,
  isOwnProfile,
  isFollowing,
  onEditProfile,
  onFollowToggle,
  onMessage,
  onMorePress,
  onStatsPress,
}) {
  const theme = useTheme();

  return (
    <View>
      <View style={styles.coverWrap}>
        {user.cover ? (
          <Image source={{ uri: user.cover }} style={styles.cover} />
        ) : (
          <LinearGradient colors={theme.gradients.primary} style={styles.cover} />
        )}
        <LinearGradient colors={theme.gradients.overlay} style={StyleSheet.absoluteFill} />
      </View>

      <View style={styles.body}>
        <View style={styles.avatarRow}>
          <Avatar uri={user.avatar} name={user.fullName} size={92} style={styles.avatar} ring />
          <View style={styles.statsRow}>
            <StatItem label="Posts" value={user.posts} />
            <StatItem label="Followers" value={user.followers} onPress={onStatsPress} />
            <StatItem label="Following" value={user.following} onPress={onStatsPress} />
          </View>
        </View>

        <View style={styles.nameRow}>
          <Text style={[styles.fullName, { color: theme.colors.text }]}>{user.fullName}</Text>
          {user.isVerified && <Text style={styles.verified}> ✓</Text>}
        </View>
        <Text style={[styles.username, { color: theme.colors.textSecondary }]}>@{user.username}</Text>
        {user.bio ? <Text style={[styles.bio, { color: theme.colors.text }]}>{user.bio}</Text> : null}
        {(user.location || user.website) && (
          <View style={styles.metaRow}>
            {user.location ? (
              <Text style={[styles.metaText, { color: theme.colors.textSecondary }]}>📍 {user.location}</Text>
            ) : null}
            {user.website ? (
              <Text style={[styles.metaText, { color: theme.colors.primary }]}>🔗 {user.website}</Text>
            ) : null}
          </View>
        )}

        <View style={styles.actionsRow}>
          {isOwnProfile ? (
            <CustomButton title="Edit Profile" variant="secondary" onPress={onEditProfile} style={{ flex: 1 }} />
          ) : (
            <>
              <CustomButton
                title={isFollowing ? 'Following' : 'Follow'}
                variant={isFollowing ? 'secondary' : 'primary'}
                onPress={onFollowToggle}
                style={{ flex: 1 }}
              />
              <CustomButton title="Message" variant="secondary" onPress={onMessage} style={{ flex: 1 }} />
              <IconButton name="more-horizontal" variant="filled" onPress={onMorePress} />
            </>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  coverWrap: {
    height: 130,
    width: '100%',
  },
  cover: {
    width: '100%',
    height: '100%',
  },
  body: {
    paddingHorizontal: 16,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginTop: -46,
  },
  avatar: {
    borderWidth: 4,
    borderColor: 'transparent',
    borderRadius: 50,
  },
  statsRow: {
    flex: 1,
    flexDirection: 'row',
    marginLeft: 12,
    marginBottom: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  fullName: {
    fontSize: 18,
    fontWeight: '700',
  },
  verified: {
    color: '#6C63FF',
    fontWeight: '700',
  },
  username: {
    fontSize: 13.5,
    marginTop: 2,
  },
  bio: {
    fontSize: 14,
    lineHeight: 20,
    marginTop: 10,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    marginTop: 8,
  },
  metaText: {
    fontSize: 12.5,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
    marginBottom: 6,
  },
});
