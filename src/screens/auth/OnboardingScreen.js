import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Animated, useWindowDimensions, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch } from 'react-redux';

import { useTheme } from '../../theme/ThemeProvider';
import { completeOnboarding } from '../../redux/slices/authSlice';
import { ROUTES } from '../../constants/routes';
import Icon from '../../components/common/Icon';
import CustomButton from '../../components/common/CustomButton';

const SLIDES = [
  {
    key: '1',
    icon: 'people',
    title: 'Connect with Friends',
    description: 'Find the people who matter most and stay close no matter the distance.',
    gradient: ['#6C63FF', '#8B5CF6'],
  },
  {
    key: '2',
    icon: 'chatbubbles',
    title: 'Chat and Share Moments',
    description: 'Send messages, photos and stories instantly with a beautifully simple experience.',
    gradient: ['#8B5CF6', '#FF6B9D'],
  },
  {
    key: '3',
    icon: 'sparkles',
    title: 'Build Your Community',
    description: 'Create groups, grow your circle, and belong to something bigger.',
    gradient: ['#22C55E', '#6C63FF'],
  },
];

export default function OnboardingScreen({ navigation }) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { width } = useWindowDimensions();
  const listRef = useRef(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const [index, setIndex] = useState(0);

  const finish = async () => {
    await dispatch(completeOnboarding());
    navigation.replace(ROUTES.AUTH);
  };

  const handleNext = () => {
    if (index < SLIDES.length - 1) {
      listRef.current?.scrollToIndex({ index: index + 1 });
    } else {
      finish();
    }
  };

  const onScroll = Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
    useNativeDriver: false,
    listener: (e) => {
      setIndex(Math.round(e.nativeEvent.contentOffset.x / width));
    },
  });

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <SafeAreaView style={styles.topBar}>
        <View />
        {index < SLIDES.length - 1 ? (
          <Pressable onPress={finish} hitSlop={10}>
            <Text style={[styles.skip, { color: theme.colors.textSecondary }]}>Skip</Text>
          </Pressable>
        ) : (
          <View />
        )}
      </SafeAreaView>

      <Animated.FlatList
        ref={listRef}
        data={SLIDES}
        keyExtractor={(item) => item.key}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          <View style={{ width, alignItems: 'center', paddingHorizontal: 32 }}>
            <LinearGradient colors={item.gradient} style={styles.illustration}>
              <Icon name={item.icon} family="Ionicons" size={72} color="#FFFFFF" />
            </LinearGradient>
            <Text style={[styles.title, { color: theme.colors.text }]}>{item.title}</Text>
            <Text style={[styles.description, { color: theme.colors.textSecondary }]}>{item.description}</Text>
          </View>
        )}
      />

      <View style={styles.dotsRow}>
        {SLIDES.map((_, i) => {
          const dotWidth = scrollX.interpolate({
            inputRange: [width * (i - 1), width * i, width * (i + 1)],
            outputRange: [8, 22, 8],
            extrapolate: 'clamp',
          });
          const opacity = scrollX.interpolate({
            inputRange: [width * (i - 1), width * i, width * (i + 1)],
            outputRange: [0.3, 1, 0.3],
            extrapolate: 'clamp',
          });
          return (
            <Animated.View
              key={i}
              style={[styles.dot, { width: dotWidth, opacity, backgroundColor: theme.colors.primary }]}
            />
          );
        })}
      </View>

      <View style={styles.footer}>
        <CustomButton title={index === SLIDES.length - 1 ? 'Get Started' : 'Next'} onPress={handleNext} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
    height: 44,
  },
  skip: {
    fontSize: 15,
    fontWeight: '600',
  },
  illustration: {
    width: 200,
    height: 200,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    marginBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 24,
  },
});
