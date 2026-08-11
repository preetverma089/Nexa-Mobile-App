import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';

export default function LoadingSpinner({ size = 'large', fullscreen = false, color }) {
  const theme = useTheme();
  if (fullscreen) {
    return (
      <View style={[styles.fullscreen, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size={size} color={color || theme.colors.primary} />
      </View>
    );
  }
  return <ActivityIndicator size={size} color={color || theme.colors.primary} />;
}

const styles = StyleSheet.create({
  fullscreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
