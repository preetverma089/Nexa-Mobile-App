import React, { useEffect, useRef } from 'react';
import { View, Pressable, StyleSheet, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../theme/ThemeProvider';
import Icon from '../components/common/Icon';
import Badge from '../components/common/Badge';
import { useSelector } from 'react-redux';
import { selectTotalUnreadCount } from '../redux/slices/chatSlice';
import { selectUnreadNotificationCount } from '../redux/slices/notificationSlice';

const ICONS = {
  HomeTab: { name: 'home', activeName: 'home' },
  ChatsTab: { name: 'message-circle', activeName: 'message-circle' },
  NotificationsTab: { name: 'heart', activeName: 'heart' },
  ProfileTab: { name: 'user', activeName: 'user' },
};

function TabIcon({ route, focused, color }) {
  const meta = ICONS[route.name];
  const unread = useSelector((state) =>
    route.name === 'ChatsTab'
      ? selectTotalUnreadCount(state)
      : route.name === 'NotificationsTab'
      ? selectUnreadNotificationCount(state)
      : 0,
  );

  return (
    <View>
      <Icon name={meta.name} size={23} color={color} />
      {unread > 0 && <Badge count={unread} style={styles.tabBadge} />}
    </View>
  );
}

function AnimatedTabButton({ children, onPress, accessibilityState }) {
  const scale = useRef(new Animated.Value(1)).current;
  const focused = accessibilityState?.selected;

  useEffect(() => {
    Animated.spring(scale, { toValue: focused ? 1.08 : 1, useNativeDriver: true, speed: 20, bounciness: 8 }).start();
  }, [focused, scale]);

  return (
    <Pressable onPress={onPress} style={styles.tabButton}>
      <Animated.View style={{ transform: [{ scale }] }}>{children}</Animated.View>
    </Pressable>
  );
}

export default function CustomTabBar({ state, descriptors, navigation }) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrapper, { paddingBottom: insets.bottom || 12 }]} pointerEvents="box-none">
      <View
        style={[
          styles.bar,
          { backgroundColor: theme.colors.tabBarBackground, ...theme.shadows.lg },
        ]}
      >
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;
          const isCreate = route.name === 'CreateTab';

          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          if (isCreate) {
            return (
              <Pressable key={route.key} onPress={onPress} style={styles.fabWrap}>
                <LinearGradient colors={theme.gradients.primary} style={styles.fab}>
                  <Icon name="plus" size={26} color="#FFFFFF" />
                </LinearGradient>
              </Pressable>
            );
          }

          const color = isFocused ? theme.colors.primary : theme.colors.tabBarInactive;

          return (
            <AnimatedTabButton key={route.key} onPress={onPress} accessibilityState={{ selected: isFocused }}>
              <TabIcon route={route} focused={isFocused} color={color} />
              {isFocused && <View style={[styles.activeDot, { backgroundColor: theme.colors.primary }]} />}
            </AnimatedTabButton>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '92%',
    height: 64,
    borderRadius: 32,
  },
  tabButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 48,
    height: 48,
  },
  tabBadge: {
    position: 'absolute',
    top: -6,
    right: -10,
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginTop: 4,
    alignSelf: 'center',
  },
  fabWrap: {
    top: -22,
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
});
