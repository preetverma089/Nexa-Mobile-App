import React, { useImperativeHandle, forwardRef, useRef } from 'react';
import { Animated, StyleSheet } from 'react-native';
import Icon from '../common/Icon';

const LikeBurst = forwardRef((props, ref) => {
  const scale = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useImperativeHandle(ref, () => ({
    play: () => {
      scale.setValue(0);
      opacity.setValue(1);
      Animated.sequence([
        Animated.spring(scale, { toValue: 1.15, useNativeDriver: true, speed: 16, bounciness: 12 }),
        Animated.timing(scale, { toValue: 1, duration: 100, useNativeDriver: true }),
        Animated.delay(250),
        Animated.timing(opacity, { toValue: 0, duration: 220, useNativeDriver: true }),
      ]).start();
    },
  }));

  return (
    <Animated.View pointerEvents="none" style={[styles.container, { opacity, transform: [{ scale }] }]}>
      <Icon name="heart" family="Ionicons" size={96} color="#FFFFFF" />
    </Animated.View>
  );
});

export default LikeBurst;

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
