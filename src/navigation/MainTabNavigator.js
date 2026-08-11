import React from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { ROUTES } from '../constants/routes';
import CustomTabBar from './CustomTabBar';
import FeedScreen from '../screens/home/FeedScreen';
import ChatListScreen from '../screens/chat/ChatListScreen';
import NotificationsScreen from '../screens/notifications/NotificationsScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';

const Tab = createBottomTabNavigator();

function CreatePlaceholder() {
  return <View />;
}

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tab.Screen name={ROUTES.HOME_TAB} component={FeedScreen} />
      <Tab.Screen name={ROUTES.CHATS_TAB} component={ChatListScreen} />
      <Tab.Screen
        name={ROUTES.CREATE_TAB}
        component={CreatePlaceholder}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            e.preventDefault();
            navigation.navigate(ROUTES.CREATE_POST);
          },
        })}
      />
      <Tab.Screen name={ROUTES.NOTIFICATIONS_TAB} component={NotificationsScreen} />
      <Tab.Screen name={ROUTES.PROFILE_TAB} component={ProfileScreen} />
    </Tab.Navigator>
  );
}
