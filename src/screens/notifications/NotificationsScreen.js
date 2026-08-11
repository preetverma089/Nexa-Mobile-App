import React, { useEffect, useMemo } from 'react';
import { View, Text, SectionList, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import dayjs from 'dayjs';

import { useTheme } from '../../theme/ThemeProvider';
import { ROUTES } from '../../constants/routes';
import {
  fetchNotifications,
  markAllNotificationsRead,
  markNotificationRead,
  selectNotifications,
} from '../../redux/slices/notificationSlice';
import { selectUserById } from '../../redux/slices/userSlice';

import ScreenContainer from '../../components/common/ScreenContainer';
import EmptyState from '../../components/common/EmptyState';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import NotificationCard from '../../components/notifications/NotificationCard';

function NotificationRow({ notification, navigation, dispatch }) {
  const user = useSelector((state) => selectUserById(state, notification.userId));

  const handlePress = () => {
    dispatch(markNotificationRead(notification.id));
    if (notification.type === 'message') {
      navigation.navigate(ROUTES.CHATS_TAB);
    } else if (notification.postId) {
      navigation.navigate(ROUTES.POST_DETAILS, { postId: notification.postId });
    } else if (notification.type === 'follow' || notification.type === 'friend_request') {
      navigation.navigate(ROUTES.USER_PROFILE, { userId: notification.userId });
    }
  };

  return <NotificationCard notification={notification} user={user} onPress={handlePress} />;
}

function groupBySection(items) {
  const today = [];
  const yesterday = [];
  const earlier = [];
  items.forEach((item) => {
    const date = dayjs(item.createdAt);
    if (date.isSame(dayjs(), 'day')) today.push(item);
    else if (date.isSame(dayjs().subtract(1, 'day'), 'day')) yesterday.push(item);
    else earlier.push(item);
  });
  const sections = [];
  if (today.length) sections.push({ title: 'Today', data: today });
  if (yesterday.length) sections.push({ title: 'Yesterday', data: yesterday });
  if (earlier.length) sections.push({ title: 'Earlier', data: earlier });
  return sections;
}

export default function NotificationsScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const notifications = useSelector(selectNotifications);
  const status = useSelector((state) => state.notification.status);

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  const sections = useMemo(() => groupBySection(notifications), [notifications]);

  return (
    <ScreenContainer edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Notifications</Text>
        <Text style={{ color: theme.colors.primary, fontWeight: '600', fontSize: 13 }} onPress={() => dispatch(markAllNotificationsRead())}>
          Mark all read
        </Text>
      </View>

      {status === 'loading' ? (
        <LoadingSpinner fullscreen />
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          renderSectionHeader={({ section }) => (
            <Text style={[styles.sectionHeader, { color: theme.colors.textSecondary, backgroundColor: theme.colors.background }]}>
              {section.title}
            </Text>
          )}
          renderItem={({ item }) => <NotificationRow notification={item} navigation={navigation} dispatch={dispatch} />}
          ListEmptyComponent={
            <EmptyState icon="bell" title="No notifications" description="When something happens, you'll see it here." />
          }
          contentContainerStyle={{ paddingBottom: 100, flexGrow: 1 }}
          stickySectionHeadersEnabled
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
  },
  sectionHeader: {
    fontSize: 12.5,
    fontWeight: '700',
    paddingHorizontal: 16,
    paddingVertical: 8,
    letterSpacing: 0.5,
  },
});
