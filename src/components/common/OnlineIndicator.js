import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';

export default function OnlineIndicator({ isOnline, size = 12, style }) {
  const theme = useTheme();
  return (
    <View
      style={[
        styles.dot,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: isOnline ? theme.colors.online : theme.colors.offline,
          borderColor: theme.colors.surface,
          borderWidth: Math.max(2, size * 0.18),
        },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  dot: {},
});
