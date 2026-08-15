import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ROUTES } from '../constants/routes';
import SplashScreen from '../screens/auth/SplashScreen';
import OnboardingScreen from '../screens/auth/OnboardingScreen';
import AuthNavigator from './AuthNavigator';
import MainTabNavigator from './MainTabNavigator';

import PostDetailsScreen from '../screens/home/PostDetailsScreen';
import CommentsScreen from '../screens/home/CommentsScreen';
import HashtagFeedScreen from '../screens/home/HashtagFeedScreen';
import StoryViewerScreen from '../screens/story/StoryViewerScreen';
import CreateStoryScreen from '../screens/story/CreateStoryScreen';
import SearchScreen from '../screens/search/SearchScreen';
import DiscoverScreen from '../screens/search/DiscoverScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import EditProfileScreen from '../screens/profile/EditProfileScreen';

import ChatRoomScreen from '../screens/chat/ChatRoomScreen';
import NewChatScreen from '../screens/chat/NewChatScreen';
import NewGroupScreen from '../screens/chat/NewGroupScreen';
import GroupInfoScreen from '../screens/chat/GroupInfoScreen';
import ChatMediaScreen from '../screens/chat/ChatMediaScreen';
import AudioCallScreen from '../screens/call/AudioCallScreen';
import VideoCallScreen from '../screens/call/VideoCallScreen';

import CreatePostScreen from '../screens/create/CreatePostScreen';
import MediaPickerScreen from '../screens/create/MediaPickerScreen';
import EditMediaScreen from '../screens/create/EditMediaScreen';
import PostDetailsFormScreen from '../screens/create/PostDetailsFormScreen';

import SettingsScreen from '../screens/settings/SettingsScreen';
import SettingsAccountScreen from '../screens/settings/SettingsAccountScreen';
import SettingsNotificationsScreen from '../screens/settings/SettingsNotificationsScreen';
import SettingsPrivacyScreen from '../screens/settings/SettingsPrivacyScreen';
import SettingsAppearanceScreen from '../screens/settings/SettingsAppearanceScreen';
import SettingsChatScreen from '../screens/settings/SettingsChatScreen';
import SettingsSecurityScreen from '../screens/settings/SettingsSecurityScreen';
import SettingsHelpScreen from '../screens/settings/SettingsHelpScreen';
import BlockedUsersScreen from '../screens/settings/BlockedUsersScreen';
import ActiveSessionsScreen from '../screens/settings/ActiveSessionsScreen';

import { useAuth } from '../context/AuthContext';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { isAuthenticated, isHydrated, hasOnboarded } = useAuth();

  console.log('AUTH STATE:', { isHydrated, hasOnboarded, isAuthenticated });

  if (!isHydrated) {
    return <SplashScreen />;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!hasOnboarded ? (
        <Stack.Screen name={ROUTES.ONBOARDING} component={OnboardingScreen} />
      ) : !isAuthenticated ? (
        <Stack.Screen name={ROUTES.AUTH} component={AuthNavigator} />
      ) : (
        <>
          <Stack.Screen name={ROUTES.MAIN} component={MainTabNavigator} />

          <Stack.Screen name={ROUTES.POST_DETAILS} component={PostDetailsScreen} />
          <Stack.Screen name={ROUTES.COMMENTS} component={CommentsScreen} options={{ presentation: 'modal' }} />
          <Stack.Screen name={ROUTES.HASHTAG_FEED} component={HashtagFeedScreen} />
          <Stack.Screen
            name={ROUTES.STORY_VIEWER}
            component={StoryViewerScreen}
            options={{ animation: 'fade', presentation: 'transparentModal' }}
          />
          <Stack.Screen name={ROUTES.CREATE_STORY} component={CreateStoryScreen} options={{ presentation: 'fullScreenModal' }} />
          <Stack.Screen name={ROUTES.SEARCH} component={SearchScreen} />
          <Stack.Screen name={ROUTES.DISCOVER} component={DiscoverScreen} />
          <Stack.Screen name={ROUTES.USER_PROFILE} component={ProfileScreen} />
          <Stack.Screen name={ROUTES.MY_PROFILE} component={ProfileScreen} />
          <Stack.Screen name={ROUTES.EDIT_PROFILE} component={EditProfileScreen} />

          <Stack.Screen name={ROUTES.CHAT_ROOM} component={ChatRoomScreen} />
          <Stack.Screen name={ROUTES.NEW_CHAT} component={NewChatScreen} options={{ presentation: 'modal' }} />
          <Stack.Screen name={ROUTES.NEW_GROUP} component={NewGroupScreen} options={{ presentation: 'modal' }} />
          <Stack.Screen name={ROUTES.GROUP_INFO} component={GroupInfoScreen} />
          <Stack.Screen name={ROUTES.CHAT_MEDIA} component={ChatMediaScreen} />
          <Stack.Screen name={ROUTES.AUDIO_CALL} component={AudioCallScreen} options={{ presentation: 'fullScreenModal' }} />
          <Stack.Screen name={ROUTES.VIDEO_CALL} component={VideoCallScreen} options={{ presentation: 'fullScreenModal' }} />

          <Stack.Screen name={ROUTES.CREATE_POST} component={CreatePostScreen} options={{ presentation: 'fullScreenModal' }} />
          <Stack.Screen name={ROUTES.MEDIA_PICKER} component={MediaPickerScreen} />
          <Stack.Screen name={ROUTES.EDIT_MEDIA} component={EditMediaScreen} />
          <Stack.Screen name={ROUTES.POST_DETAILS_FORM} component={PostDetailsFormScreen} />

          <Stack.Screen name={ROUTES.SETTINGS} component={SettingsScreen} />
          <Stack.Screen name={ROUTES.SETTINGS_ACCOUNT} component={SettingsAccountScreen} />
          <Stack.Screen name={ROUTES.SETTINGS_NOTIFICATIONS} component={SettingsNotificationsScreen} />
          <Stack.Screen name={ROUTES.SETTINGS_PRIVACY} component={SettingsPrivacyScreen} />
          <Stack.Screen name={ROUTES.SETTINGS_APPEARANCE} component={SettingsAppearanceScreen} />
          <Stack.Screen name={ROUTES.SETTINGS_CHAT} component={SettingsChatScreen} />
          <Stack.Screen name={ROUTES.SETTINGS_SECURITY} component={SettingsSecurityScreen} />
          <Stack.Screen name={ROUTES.SETTINGS_HELP} component={SettingsHelpScreen} />
          <Stack.Screen name={ROUTES.BLOCKED_USERS} component={BlockedUsersScreen} />
          <Stack.Screen name={ROUTES.ACTIVE_SESSIONS} component={ActiveSessionsScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}