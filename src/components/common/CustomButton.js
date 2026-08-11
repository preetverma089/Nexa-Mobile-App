import React, { useRef } from 'react';
import { Pressable, Text, StyleSheet, Animated, ActivityIndicator, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../theme/ThemeProvider';

const SIZE_STYLES = {
  sm: { height: 40, fontSize: 14, paddingHorizontal: 16 },
  md: { height: 50, fontSize: 15, paddingHorizontal: 20 },
  lg: { height: 56, fontSize: 16, paddingHorizontal: 24 },
};

export default function CustomButton({
  title,
  onPress,
  variant = 'primary', // primary | secondary | outline | ghost | danger
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  fullWidth = true,
  style,
  textStyle,
}) {
  const theme = useTheme();
  const scale = useRef(new Animated.Value(1)).current;
  const sizing = SIZE_STYLES[size] || SIZE_STYLES.md;
  const isDisabled = disabled || loading;

  const animateTo = (value) => {
    Animated.spring(scale, { toValue: value, useNativeDriver: true, speed: 40, bounciness: 6 }).start();
  };

  const containerStyle = [
    styles.base,
    {
      height: sizing.height,
      paddingHorizontal: sizing.paddingHorizontal,
      borderRadius: theme.radius.round,
      opacity: isDisabled ? 0.55 : 1,
      alignSelf: fullWidth ? 'stretch' : 'flex-start',
    },
    variant === 'secondary' && { backgroundColor: theme.colors.cardAlt },
    variant === 'outline' && {
      backgroundColor: 'transparent',
      borderWidth: 1.5,
      borderColor: theme.colors.primary,
    },
    variant === 'ghost' && { backgroundColor: 'transparent' },
    variant === 'danger' && { backgroundColor: theme.colors.error },
    style,
  ];

  const textColor =
    variant === 'primary' || variant === 'danger'
      ? theme.colors.white
      : variant === 'outline'
      ? theme.colors.primary
      : theme.colors.text;

  const label = (
    <View style={styles.content}>
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <>
          {icon}
          <Text style={[styles.text, { fontSize: sizing.fontSize, color: textColor }, textStyle]}>{title}</Text>
        </>
      )}
    </View>
  );

  return (
    <Animated.View style={{ transform: [{ scale }], alignSelf: fullWidth ? 'stretch' : 'flex-start' }}>
      <Pressable
        onPress={onPress}
        disabled={isDisabled}
        onPressIn={() => animateTo(0.96)}
        onPressOut={() => animateTo(1)}
        accessibilityRole="button"
      >
        {variant === 'primary' && !isDisabled ? (
          <LinearGradient
            colors={theme.gradients.primary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={containerStyle}
          >
            {label}
          </LinearGradient>
        ) : (
          <View style={containerStyle}>{label}</View>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  text: {
    fontWeight: '600',
  },
});
