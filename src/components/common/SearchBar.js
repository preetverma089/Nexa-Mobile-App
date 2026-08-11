import React from 'react';
import { View, TextInput, Pressable, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import Icon from './Icon';

export default function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search',
  onSubmitEditing,
  autoFocus = false,
  onCancel,
  style,
}) {
  const theme = useTheme();
  return (
    <View style={[styles.row, style]}>
      <View style={[styles.wrap, { backgroundColor: theme.colors.inputBackground, borderRadius: theme.radius.round }]}>
        <Icon name="search" size={18} color={theme.colors.textSecondary} />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.textSecondary}
          style={[styles.input, { color: theme.colors.text }]}
          autoFocus={autoFocus}
          onSubmitEditing={onSubmitEditing}
          returnKeyType="search"
        />
        {value?.length > 0 && (
          <Pressable onPress={() => onChangeText('')} hitSlop={8}>
            <Icon name="x-circle" size={17} color={theme.colors.textSecondary} />
          </Pressable>
        )}
      </View>
      {onCancel ? (
        <Pressable onPress={onCancel} hitSlop={8} style={styles.cancelBtn}>
          <Text style={[styles.cancelText, { color: theme.colors.primary }]}>Cancel</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  wrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    height: 44,
    gap: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    height: 44,
  },
  cancelBtn: {
    paddingLeft: 12,
  },
  cancelText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
