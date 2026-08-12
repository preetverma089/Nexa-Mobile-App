import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import Icon from './Icon';

export default function CustomInput({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  error,
  icon,
  iconFamily,
  keyboardType,
  autoCapitalize = 'none',
  multiline = false,
  editable = true,
  onBlur,
  onFocus,
  rightElement,
  style,
}) {
  const theme = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = secureTextEntry;

  return (
    <View style={[styles.wrap, style]}>
      {label ? <Text style={[styles.label, { color: theme.colors.textSecondary }]}>{label}</Text> : null}
      <View
        style={[
          styles.inputRow,
          {
            backgroundColor: theme.colors.inputBackground,
            borderColor: error ? theme.colors.error : isFocused ? theme.colors.primary : theme.colors.border,
            borderRadius: theme.radius.md,
            minHeight: multiline ? 100 : 52,
          },
        ]}
      >
        {icon ? (
          <Icon name={icon} family={iconFamily} size={19} color={theme.colors.textSecondary} style={styles.leftIcon} />
        ) : null}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.textSecondary}
          secureTextEntry={isPassword && !showPassword}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          multiline={multiline}
          editable={editable}
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          style={[
            styles.input,
            { color: theme.colors.text, textAlignVertical: multiline ? 'top' : 'center' },
            multiline && { paddingTop: 14 },
          ]}
        />
        {isPassword ? (
          <Pressable onPress={() => setShowPassword((v) => !v)} hitSlop={10}>
            <Icon
              name={showPassword ? 'eye-off' : 'eye'}
              size={19}
              color={theme.colors.textSecondary}
              style={styles.rightIcon}
            />
          </Pressable>
        ) : (
          rightElement
        )}
      </View>
      {error ? <Text style={[styles.error, { color: theme.colors.error }]}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    paddingHorizontal: 14,
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 14,
  },
  leftIcon: {
    marginRight: 10,
  },
  rightIcon: {
    marginLeft: 10,
  },
  error: {
    fontSize: 12,
    marginTop: 6,
    fontWeight: '500',
  },
});
