import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import Icon from './Icon';

export default function ActionSheetItem({ icon, family, label, onPress, destructive = false }) {
  const theme = useTheme();
  const color = destructive ? theme.colors.error : theme.colors.text;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && { opacity: 0.6 }]}
    >
      <Icon name={icon} family={family} size={20} color={color} />
      <Text style={[styles.label, { color }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 16,
  },
  label: {
    fontSize: 15.5,
    fontWeight: '500',
  },
});
