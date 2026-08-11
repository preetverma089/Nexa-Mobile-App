import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import Icon from './Icon';

export default function Checkbox({ checked, onToggle, size = 22, style }) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onToggle}
      hitSlop={8}
      style={[
        styles.box,
        {
          width: size,
          height: size,
          borderRadius: 6,
          borderWidth: 1.5,
          borderColor: checked ? theme.colors.primary : theme.colors.border,
          backgroundColor: checked ? theme.colors.primary : 'transparent',
        },
        style,
      ]}
    >
      {checked ? <Icon name="check" size={size * 0.65} color={theme.colors.white} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
