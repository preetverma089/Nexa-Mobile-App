import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';

function Dot({ delay, color }) {
  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(translateY, { toValue: -4, duration: 260, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 0, duration: 260, useNativeDriver: true }),
        Animated.delay(400 - delay),
      ]),
    );
    anim.start();
    return () => anim.stop();
  }, [translateY, delay]);

  return (
    <Animated.View
      style={[styles.dot, { backgroundColor: color, transform: [{ translateY }] }]}
    />
  );
}

export default function TypingIndicator({ style, bubble = true }) {
  const theme = useTheme();
  const content = (
    <View style={styles.row}>
      <Dot delay={0} color={theme.colors.textSecondary} />
      <Dot delay={120} color={theme.colors.textSecondary} />
      <Dot delay={240} color={theme.colors.textSecondary} />
    </View>
  );

  if (!bubble) return content;

  return (
    <View
      style={[
        styles.bubble,
        { backgroundColor: theme.colors.bubbleReceived, borderRadius: theme.radius.lg },
        style,
      ]}
    >
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    alignSelf: 'flex-start',
  },
  row: {
    flexDirection: 'row',
    gap: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
});
