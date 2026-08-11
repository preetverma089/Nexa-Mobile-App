import React, { useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { useTheme } from '../../theme/ThemeProvider';
import { toggleLikePost, toggleSavePost } from '../../redux/slices/feedSlice';
import { formatRelativeTime, formatCount } from '../../utils/formatTime';
import { ROUTES } from '../../constants/routes';
import Avatar from '../common/Avatar';
import Icon from '../common/Icon';
import ImageCarousel from './ImageCarousel';
import LikeBurst from './LikeBurst';

export default function PostCard({ post, user, onOpenComments, onOpenShare, onOpenMore }) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const likeBurstRef = useRef(null);
  const heartScale = useRef(new Animated.Value(1)).current;
  const [imagesExpanded] = useState(true);

  const handleLike = () => {
    dispatch(toggleLikePost(post.id));
    Animated.sequence([
      Animated.spring(heartScale, { toValue: 1.3, useNativeDriver: true, speed: 24, bounciness: 14 }),
      Animated.spring(heartScale, { toValue: 1, useNativeDriver: true, speed: 24, bounciness: 8 }),
    ]).start();
  };

  const handleDoubleTap = () => {
    if (!post.isLiked) dispatch(toggleLikePost(post.id));
    likeBurstRef.current?.play();
  };

  const goToProfile = () => navigation.navigate(ROUTES.USER_PROFILE, { userId: user.id });

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.card }]}>
      <View style={styles.header}>
        <Pressable style={styles.headerLeft} onPress={goToProfile}>
          <Avatar uri={user.avatar} name={user.fullName} size={44} showOnline isOnline={user.isOnline} />
          <View style={{ marginLeft: 10 }}>
            <View style={styles.nameRow}>
              <Text style={[styles.username, { color: theme.colors.text }]}>{user.username}</Text>
              {user.isVerified && <Icon name="checkmark-circle" family="Ionicons" size={14} color={theme.colors.primary} style={{ marginLeft: 4 }} />}
            </View>
            <Text style={[styles.meta, { color: theme.colors.textSecondary }]}>
              {formatRelativeTime(post.createdAt)}
              {post.location ? ` · ${post.location}` : ''}
            </Text>
          </View>
        </Pressable>
        <Pressable hitSlop={10} onPress={onOpenMore}>
          <Icon name="more-horizontal" size={20} color={theme.colors.textSecondary} />
        </Pressable>
      </View>

      {imagesExpanded && (
        <View style={styles.mediaWrap}>
          <ImageCarousel images={post.images} onDoubleTap={handleDoubleTap} />
          <LikeBurst ref={likeBurstRef} />
        </View>
      )}

      <View style={styles.actionsRow}>
        <View style={styles.actionsLeft}>
          <Pressable onPress={handleLike} hitSlop={8} style={styles.actionBtn}>
            <Animated.View style={{ transform: [{ scale: heartScale }] }}>
              <Icon
                name={post.isLiked ? 'heart' : 'heart-outline'}
                family="Ionicons"
                size={25}
                color={post.isLiked ? theme.colors.error : theme.colors.text}
              />
            </Animated.View>
          </Pressable>
          <Pressable onPress={onOpenComments} hitSlop={8} style={styles.actionBtn}>
            <Icon name="message-circle" size={23} color={theme.colors.text} />
          </Pressable>
          <Pressable onPress={onOpenShare} hitSlop={8} style={styles.actionBtn}>
            <Icon name="send" size={22} color={theme.colors.text} />
          </Pressable>
        </View>
        <Pressable onPress={() => dispatch(toggleSavePost(post.id))} hitSlop={8}>
          <Icon
            name={post.isSaved ? 'bookmark' : 'bookmark-outline'}
            family="Ionicons"
            size={23}
            color={theme.colors.text}
          />
        </Pressable>
      </View>

      <View style={styles.content}>
        <Text style={[styles.likes, { color: theme.colors.text }]}>{formatCount(post.likes)} likes</Text>
        <Text style={[styles.caption, { color: theme.colors.text }]}>
          <Text style={styles.username}>{user.username}</Text> {post.caption}
        </Text>
        {post.hashtags?.length > 0 && (
          <Text style={[styles.hashtags, { color: theme.colors.primary }]}>{post.hashtags.join('  ')}</Text>
        )}
        {post.comments > 0 && (
          <Pressable onPress={onOpenComments}>
            <Text style={[styles.viewComments, { color: theme.colors.textSecondary }]}>
              View all {formatCount(post.comments)} comments
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 10,
    paddingTop: 12,
    paddingBottom: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    marginBottom: 10,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  username: {
    fontSize: 14,
    fontWeight: '700',
  },
  meta: {
    fontSize: 12,
    marginTop: 2,
  },
  mediaWrap: {
    width: '100%',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingTop: 12,
  },
  actionsLeft: {
    flexDirection: 'row',
  },
  actionBtn: {
    marginRight: 16,
  },
  content: {
    paddingHorizontal: 14,
    marginTop: 8,
  },
  likes: {
    fontSize: 13.5,
    fontWeight: '700',
    marginBottom: 4,
  },
  caption: {
    fontSize: 13.5,
    lineHeight: 19,
  },
  hashtags: {
    fontSize: 13,
    marginTop: 4,
    fontWeight: '500',
  },
  viewComments: {
    fontSize: 13,
    marginTop: 6,
  },
});
