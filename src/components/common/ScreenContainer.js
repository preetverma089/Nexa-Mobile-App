import React from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeProvider';

export default function ScreenContainer({
  children,
  edges = ['top', 'bottom'],
  style,
  avoidKeyboard = false,
  background,
}) {
  const theme = useTheme();
  const content = (
    <SafeAreaView
      edges={edges}
      style={[styles.flex, { backgroundColor: background || theme.colors.background }, style]}
    >
      {children}
    </SafeAreaView>
  );

  if (!avoidKeyboard) return content;

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      {content}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
});
