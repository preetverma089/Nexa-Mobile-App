import React from 'react';
import { View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

import { useFeed } from '../../context/FeedContext';
import { useUser } from '../../context/UserContext';
import { ROUTES } from '../../constants/routes';

import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import EmptyState from '../../components/common/EmptyState';
import PostCard from '../../components/feed/PostCard';

export default function PostDetailsScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const postId = route.params?.postId;
  const { posts } = useFeed();
  const { selectUserById } = useUser();
  const post = posts.find((p) => p.id === postId);
  const user = post ? selectUserById(post.userId) : null;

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
