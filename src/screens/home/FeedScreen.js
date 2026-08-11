import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, RefreshControl, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';

import { useTheme } from '../../theme/ThemeProvider';
import { ROUTES } from '../../constants/routes';
import { fetchFeed, selectFeedPosts, selectFeedStatus } from '../../redux/slices/feedSlice';
import { fetchStories, selectStories } from '../../redux/slices/storySlice';
import { selectUserById } from '../../redux/slices/userSlice';
import { currentUser } from '../../constants/mockData';

import ScreenContainer from '../../components/common/ScreenContainer';
import Avatar from '../../components/common/Avatar';
import IconButton from '../../components/common/IconButton';
import EmptyState from '../../components/common/EmptyState';
import { PostCardSkeleton } from '../../components/common/SkeletonLoader';
import BottomSheet from '../../components/common/BottomSheet';
import ActionSheetItem from '../../components/common/ActionSheetItem';
import StoryCard from '../../components/story/StoryCard';
import PostCard from '../../components/feed/PostCard';

function FeedHeader({ theme, navigation }) {
  return (
    <View style={styles.header}>
      <Text style={[styles.logo, { color: theme.colors.primary }]}>NexaChat</Text>
      <View style={styles.headerActions}>
        <IconButton name="search" onPress={() => navigation.navigate(ROUTES.SEARCH)} />
        <IconButton name="bell" onPress={() => navigation.navigate(ROUTES.NOTIFICATIONS_TAB)} />
        <Pressable onPress={() => navigation.navigate(ROUTES.PROFILE_TAB)}>
          <Avatar uri={currentUser.avatar} name={currentUser.fullName} size={32} />
        </Pressable>
      </View>
    </View>
  );
}

function StoriesBar({ theme, navigation, stories }) {
  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={stories}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.storiesList}
      ListHeaderComponent={
        <StoryCard
          user={currentUser}
          isYourStory
          seen
          onPress={() => navigation.navigate(ROUTES.CREATE_STORY)}
          onAddPress={() => navigation.navigate(ROUTES.CREATE_STORY)}
        />
      }
      renderItem={({ item, index }) => (
        <StoryItem story={item} navigation={navigation} stories={stories} index={index} />
      )}
    />
  );
}

function StoryItem({ story, navigation, stories, index }) {
  const user = useSelector((state) => selectUserById(state, story.userId));
  if (!user) return null;
  return (
    <StoryCard
      user={user}
      seen={story.seen}
      onPress={() => navigation.navigate(ROUTES.STORY_VIEWER, { stories, startIndex: index })}
    />
  );
}

function FeedPostItem({ post, navigation, onOpenMore }) {
  const user = useSelector((state) => selectUserById(state, post.userId));
  if (!user) return null;
  return (
    <PostCard
      post={post}
      user={user}
      onOpenComments={() => navigation.navigate(ROUTES.COMMENTS, { postId: post.id })}
      onOpenShare={() => onOpenMore(post, 'share')}
      onOpenMore={() => onOpenMore(post, 'more')}
    />
  );
}

export default function FeedScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const posts = useSelector(selectFeedPosts);
  const status = useSelector(selectFeedStatus);
  const stories = useSelector(selectStories);
  const [sheet, setSheet] = useState({ visible: false, post: null, mode: null });

  useEffect(() => {
    dispatch(fetchFeed({ page: 1 }));
    dispatch(fetchStories());
  }, [dispatch]);

  const handleRefresh = useCallback(() => {
    dispatch(fetchFeed({ page: 1, isRefresh: true }));
  }, [dispatch]);

  const handleOpenMore = (post, mode) => setSheet({ visible: true, post, mode });
  const closeSheet = () => setSheet({ visible: false, post: null, mode: null });

  return (
    <ScreenContainer edges={['top']}>
      <FeedHeader theme={theme} navigation={navigation} />
      {status === 'loading' ? (
        <View>
          <PostCardSkeleton />
          <PostCardSkeleton />
        </View>
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={status === 'refreshing'} onRefresh={handleRefresh} tintColor={theme.colors.primary} />
          }
          ListHeaderComponent={<StoriesBar theme={theme} navigation={navigation} stories={stories} />}
          renderItem={({ item }) => <FeedPostItem post={item} navigation={navigation} onOpenMore={handleOpenMore} />}
          ListEmptyComponent={
            <EmptyState
              icon="image"
              title="No posts yet"
              description="Follow people to see their posts show up here."
            />
          }
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      )}

      <BottomSheet visible={sheet.visible} onClose={closeSheet}>
        {sheet.mode === 'share' ? (
          <>
            <ActionSheetItem icon="send" label="Send to a friend" onPress={closeSheet} />
            <ActionSheetItem icon="link" label="Copy link" onPress={closeSheet} />
            <ActionSheetItem icon="share-2" label="Share via..." onPress={closeSheet} />
          </>
        ) : (
          <>
            <ActionSheetItem icon="bookmark" label="Save post" onPress={closeSheet} />
            <ActionSheetItem icon="user-x" label="Unfollow" onPress={closeSheet} />
            <ActionSheetItem icon="flag" label="Report post" destructive onPress={closeSheet} />
            <ActionSheetItem icon="trash-2" label="Delete post" destructive onPress={closeSheet} />
          </>
        )}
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
    height: 52,
  },
  logo: {
    fontSize: 21,
    fontWeight: '800',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  storiesList: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 4,
  },
});
