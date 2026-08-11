import React from 'react';
import { View, Image, StyleSheet, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../theme/ThemeProvider';
import OnlineIndicator from './OnlineIndicator';

const SIZES = { xs: 28, sm: 36, md: 44, lg: 56, xl: 72, xxl: 96 };

export default function Avatar({
  uri,
  name = '',
  size = 'md',
  isOnline,
  showOnline = false,
  ring = false,
  ringColors,
  style,
}) {
  const theme = useTheme();
  const dimension = typeof size === 'number' ? size : SIZES[size] || SIZES.md;
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const content = (
    <View
      style={[
        styles.wrap,
        { width: dimension, height: dimension, borderRadius: dimension / 2, backgroundColor: theme.colors.cardAlt },
      ]}
    >
      {uri ? (
        <Image source={{ uri }} style={{ width: dimension, height: dimension, borderRadius: dimension / 2 }} />
      ) : (
        <Text style={[styles.initials, { fontSize: dimension * 0.36, color: theme.colors.primary }]}>
          {initials || '?'}
        </Text>
      )}
    </View>
  );

  return (
    <View style={[{ width: dimension, height: dimension }, style]}>
      {ring ? (
        <LinearGradient
          colors={ringColors || theme.gradients.story}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            styles.ring,
            { width: dimension + 6, height: dimension + 6, borderRadius: (dimension + 6) / 2, top: -3, left: -3 },
          ]}
        >
          <View
            style={[
              styles.ringInner,
              {
                width: dimension,
                height: dimension,
                borderRadius: dimension / 2,
                backgroundColor: theme.colors.surface,
              },
            ]}
          >
            {content}
          </View>
        </LinearGradient>
      ) : (
        content
      )}
      {showOnline && (
        <OnlineIndicator
          isOnline={isOnline}
          size={Math.max(10, dimension * 0.24)}
          style={styles.onlineBadge}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  initials: {
    fontWeight: '700',
  },
  ring: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  onlineBadge: {
    position: 'absolute',
    right: -1,
    bottom: -1,
  },
});
