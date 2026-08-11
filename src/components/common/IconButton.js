import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import Icon from './Icon';

export default function IconButton({
  name,
  family,
  size = 22,
  color,
  onPress,
  variant = 'plain', // plain | filled
  containerSize = 40,
  badge,
  style,
  disabled = false,
}) {
  const theme = useTheme();
  const iconColor = color || theme.colors.text;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hitSlop={8}
      style={({ pressed }) => [
        styles.base,
        {
          width: containerSize,
          height: containerSize,
          borderRadius: containerSize / 2,
          backgroundColor: variant === 'filled' ? theme.colors.cardAlt : 'transparent',
          opacity: pressed ? 0.6 : disabled ? 0.4 : 1,
        },
        style,
      ]}
    >
      <Icon name={name} family={family} size={size} color={iconColor} />
      {badge ? (
        <View style={[styles.badge, { backgroundColor: theme.colors.error, borderColor: theme.colors.surface }]} />
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 9,
    height: 9,
    borderRadius: 5,
    borderWidth: 1.5,
  },
});
