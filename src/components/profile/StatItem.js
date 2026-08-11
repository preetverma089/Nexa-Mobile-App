import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import { formatCount } from '../../utils/formatTime';

export default function StatItem({ label, value, onPress }) {
  const theme = useTheme();
  return (
    <Pressable onPress={onPress} style={styles.wrap}>
      <Text style={[styles.value, { color: theme.colors.text }]}>{formatCount(value)}</Text>
      <Text style={[styles.label, { color: theme.colors.textSecondary }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    flex: 1,
  },
  value: {
    fontSize: 17,
    fontWeight: '700',
  },
  label: {
    fontSize: 12.5,
    marginTop: 2,
  },
});
