import React from 'react';
import { FlatList } from 'react-native';
import { useSelector } from 'react-redux';
import { useNavigation, useRoute } from '@react-navigation/native';

import { selectFeedPosts } from '../../redux/slices/feedSlice';
import { selectUserById } from '../../redux/slices/userSlice';
import { ROUTES } from '../../constants/routes';

import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import EmptyState from '../../components/common/EmptyState';
import PostCard from '../../components/feed/PostCard';

function HashtagPost({ post, navigation }) {
  const user = useSelector((state) => selectUserById(state, post.userId));
  if (!user) return null;
  return (
    <PostCard
      post={post}
      user={user}
      onOpenComments={() => navigation.navigate(ROUTES.COMMENTS, { postId: post.id })}
      onOpenShare={() => {}}
      onOpenMore={() => {}}
    />
  );
}

export default function HashtagFeedScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const tag = route.params?.tag || '#trending';
  const posts = useSelector(selectFeedPosts).filter((p) => p.hashtags?.includes(tag));

  return (
    <ScreenContainer>
      <Header title={tag} showBack />
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <HashtagPost post={item} navigation={navigation} />}
        ListEmptyComponent={
          <EmptyState icon="hash" title="No posts yet" description={`Nothing tagged ${tag} yet.`} />
        }
      />
    </ScreenContainer>
  );
}
