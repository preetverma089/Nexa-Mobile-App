import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';

import { ROUTES } from '../../constants/routes';
import { loadStoredAuth } from '../../redux/slices/authSlice';
import { hydrateSettings } from '../../redux/slices/settingsSlice';

export default function SplashScreen({ navigation }) {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  const scale = useRef(new Animated.Value(0.7)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 8, bounciness: 10 }),
      Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();

    dispatch(loadStoredAuth());
    dispatch(hydrateSettings());
  }, [dispatch, scale, opacity]);

  useEffect(() => {
    if (!auth.isHydrated) return;
    const timer = setTimeout(() => {
      if (!auth.hasOnboarded) {
        navigation.replace(ROUTES.ONBOARDING);
      } else if (!auth.isAuthenticated) {
        navigation.replace(ROUTES.AUTH);
      } else {
        navigation.replace(ROUTES.MAIN);
      }
    }, 900);
    return () => clearTimeout(timer);
  }, [auth.isHydrated, auth.hasOnboarded, auth.isAuthenticated, navigation]);

  return (
    <LinearGradient colors={['#6C63FF', '#8B5CF6']} style={styles.container}>
      <Animated.View style={{ transform: [{ scale }], opacity, alignItems: 'center' }}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoMark}>N</Text>
        </View>
        <Text style={styles.appName}>NexaChat</Text>
        <Text style={styles.tagline}>Connect. Share. Belong.</Text>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoCircle: {
    width: 88,
    height: 88,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  logoMark: {
    fontSize: 44,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  tagline: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 6,
  },
});
