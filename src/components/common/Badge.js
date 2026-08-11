import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';

export default function Badge({ count, max = 99, style, color }) {
  const theme = useTheme();
  if (!count) return null;
  const label = count > max ? `${max}+` : `${count}`;

  return (
    <View style={[styles.badge, { backgroundColor: color || theme.colors.primary }, style]}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    paddingHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
});
