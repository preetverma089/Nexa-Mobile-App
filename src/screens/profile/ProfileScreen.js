import React, { useMemo, useState } from 'react';
import { ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';

import { ROUTES } from '../../constants/routes';
import { currentUser, posts as allPosts } from '../../constants/mockData';
import { selectUserById, selectIsFollowing, toggleFollowUser } from '../../redux/slices/userSlice';
import { startConversation } from '../../redux/slices/chatSlice';

import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import IconButton from '../../components/common/IconButton';
import EmptyState from '../../components/common/EmptyState';
import BottomSheet from '../../components/common/BottomSheet';
import ActionSheetItem from '../../components/common/ActionSheetItem';
import ProfileHeader from '../../components/profile/ProfileHeader';
import ProfileTabs from '../../components/profile/ProfileTabs';
import MediaGrid from '../../components/feed/MediaGrid';

export default function ProfileScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();
  const userId = route.params?.userId;
  const isOwnProfile = !userId;

  const otherUser = useSelector((state) => (userId ? selectUserById(state, userId) : null));
  const isFollowing = useSelector((state) => (userId ? selectIsFollowing(state, userId) : false));
  const user = isOwnProfile ? currentUser : otherUser;

  const [activeTab, setActiveTab] = useState('posts');
  const [sheetVisible, setSheetVisible] = useState(false);

  const userPosts = useMemo(
    () => allPosts.filter((p) => p.userId === (isOwnProfile ? 'u0' : userId)),
    [isOwnProfile, userId],
  );
  const savedPosts = useSelector((state) => (isOwnProfile ? state.feed.posts.filter((p) => p.isSaved) : []));

  const gridItems = (activeTab === 'saved' ? savedPosts : userPosts).map((p) => ({
    id: p.id,
    uri: p.images[0],
    images: p.images,
  }));

  const handleMessage = async () => {
    const conversation = await dispatch(startConversation(userId)).unwrap();
    navigation.navigate(ROUTES.CHAT_ROOM, { conversationId: conversation.id });
  };

  if (!user) {
    return (
      <ScreenContainer>
        <Header title="Profile" showBack />
        <EmptyState icon="user" title="User not found" />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer edges={['top']}>
      <Header
        title={user.username}
        showBack={!isOwnProfile}
        right={
          isOwnProfile ? (
            <IconButton name="settings" onPress={() => navigation.navigate(ROUTES.SETTINGS)} />
          ) : (
            <IconButton name="more-horizontal" onPress={() => setSheetVisible(true)} />
          )
        }
      />
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <ProfileHeader
          user={user}
          isOwnProfile={isOwnProfile}
          isFollowing={isFollowing}
          onEditProfile={() => navigation.navigate(ROUTES.EDIT_PROFILE)}
          onFollowToggle={() => dispatch(toggleFollowUser(userId))}
          onMessage={handleMessage}
          onMorePress={() => setSheetVisible(true)}
        />
        <ProfileTabs activeTab={activeTab} onChange={setActiveTab} />
        <MediaGrid
          items={gridItems}
          ListEmptyComponent={
            <EmptyState
              icon={activeTab === 'saved' ? 'bookmark' : 'image'}
              title={activeTab === 'saved' ? 'No saved posts' : 'No posts yet'}
            />
          }
        />
      </ScrollView>

      <BottomSheet visible={sheetVisible} onClose={() => setSheetVisible(false)}>
        <ActionSheetItem icon="flag" label="Report user" destructive onPress={() => setSheetVisible(false)} />
        <ActionSheetItem icon="user-x" label="Block user" destructive onPress={() => setSheetVisible(false)} />
        <ActionSheetItem icon="link" label="Copy profile link" onPress={() => setSheetVisible(false)} />
      </BottomSheet>
    </ScreenContainer>
  );
}
