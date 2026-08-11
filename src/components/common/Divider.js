import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';

export default function Divider({ style, inset = 0 }) {
  const theme = useTheme();
  return (
    <View
      style={[
        styles.line,
        { backgroundColor: theme.colors.divider, marginLeft: inset },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  line: {
    height: StyleSheet.hairlineWidth,
    width: '100%',
  },
});
