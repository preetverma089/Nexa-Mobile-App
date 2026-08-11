import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

export default function StoryProgressBar({ count, activeIndex, duration = 5000, paused, onComplete }) {
  const progress = useRef(new Animated.Value(0)).current;
  const animRef = useRef(null);

  useEffect(() => {
    progress.setValue(0);
    animRef.current = Animated.timing(progress, {
      toValue: 1,
      duration,
      useNativeDriver: false,
    });
    if (!paused) animRef.current.start(({ finished }) => finished && onComplete?.());
    return () => animRef.current?.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, duration]);

  useEffect(() => {
    if (paused) {
      animRef.current?.stop();
    } else {
      animRef.current = Animated.timing(progress, {
        toValue: 1,
        duration: duration * (1 - progress.__getValue()),
        useNativeDriver: false,
      });
      animRef.current.start(({ finished }) => finished && onComplete?.());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused]);

  return (
    <View style={styles.row}>
      {Array.from({ length: count }).map((_, index) => (
        <View key={index} style={styles.track}>
          <Animated.View
            style={[
              styles.fill,
              {
                width:
                  index < activeIndex
                    ? '100%'
                    : index === activeIndex
                    ? progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] })
                    : '0%',
              },
            ]}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 4,
    paddingHorizontal: 8,
  },
  track: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.35)',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
  },
});
