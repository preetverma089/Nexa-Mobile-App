import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Easing } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';

export function SkeletonBlock({ width = '100%', height = 16, radius = 8, style }) {
  const theme = useTheme();
  const opacity = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 700, easing: Easing.ease, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.5, duration: 700, easing: Easing.ease, useNativeDriver: true }),
      ]),
    );
    anim.start();
    return () => anim.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius: radius,
          backgroundColor: theme.colors.skeleton,
          opacity,
        },
        style,
      ]}
    />
  );
}

export function PostCardSkeleton() {
  const theme = useTheme();
  return (
    <View style={[styles.postCard, { backgroundColor: theme.colors.card }]}>
      <View style={styles.postHeader}>
        <SkeletonBlock width={44} height={44} radius={22} />
        <View style={{ marginLeft: 10, flex: 1 }}>
          <SkeletonBlock width="40%" height={13} style={{ marginBottom: 6 }} />
          <SkeletonBlock width="25%" height={11} />
        </View>
      </View>
      <SkeletonBlock width="100%" height={360} radius={16} style={{ marginTop: 12 }} />
      <View style={{ marginTop: 12, gap: 6 }}>
        <SkeletonBlock width="90%" height={12} />
        <SkeletonBlock width="60%" height={12} />
      </View>
    </View>
  );
}

export function ChatCardSkeleton() {
  return (
    <View style={styles.chatCard}>
      <SkeletonBlock width={52} height={52} radius={26} />
      <View style={{ marginLeft: 12, flex: 1 }}>
        <SkeletonBlock width="50%" height={14} style={{ marginBottom: 8 }} />
        <SkeletonBlock width="75%" height={12} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  postCard: {
    padding: 14,
    marginBottom: 10,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chatCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
});

export default SkeletonBlock;
