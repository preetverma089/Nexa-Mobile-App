import React from 'react';
import { View } from 'react-native';
import { useSelector } from 'react-redux';
import { useNavigation, useRoute } from '@react-navigation/native';

import { selectFeedPosts } from '../../redux/slices/feedSlice';
import { selectUserById } from '../../redux/slices/userSlice';
import { ROUTES } from '../../constants/routes';

import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import EmptyState from '../../components/common/EmptyState';
import PostCard from '../../components/feed/PostCard';

export default function PostDetailsScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const postId = route.params?.postId;
  const post = useSelector((state) => selectFeedPosts(state).find((p) => p.id === postId));
  const user = useSelector((state) => (post ? selectUserById(state, post.userId) : null));

  return (
    <ScreenContainer>
      <Header title="Post" showBack />
      {post && user ? (
        <View>
          <PostCard
            post={post}
            user={user}
            onOpenComments={() => navigation.navigate(ROUTES.COMMENTS, { postId: post.id })}
            onOpenShare={() => {}}
            onOpenMore={() => {}}
          />
        </View>
      ) : (
        <EmptyState icon="image" title="Post not found" description="This post may have been removed." />
      )}
    </ScreenContainer>
  );
}
