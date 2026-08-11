import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../theme/ThemeProvider';
import IconButton from './IconButton';

export default function Header({
  title,
  subtitle,
  showBack = false,
  onBackPress,
  left,
  right,
  transparent = false,
  titleAlign = 'center',
}) {
  const theme = useTheme();
  const navigation = useNavigation();

  const handleBack = () => {
    if (onBackPress) return onBackPress();
    if (navigation?.canGoBack()) navigation.goBack();
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: transparent ? 'transparent' : theme.colors.background,
          borderBottomColor: transparent ? 'transparent' : theme.colors.divider,
        },
      ]}
    >
      <View style={styles.side}>
        {showBack ? (
          <IconButton name="arrow-left" onPress={handleBack} color={theme.colors.text} />
        ) : (
          left
        )}
      </View>
      <View style={[styles.titleWrap, titleAlign === 'left' && styles.titleLeft]}>
        {title ? (
          <Text numberOfLines={1} style={[styles.title, { color: theme.colors.text }]}>
            {title}
          </Text>
        ) : null}
        {subtitle ? (
          <Text numberOfLines={1} style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      <View style={[styles.side, styles.rightSide]}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    paddingHorizontal: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  side: {
    minWidth: 44,
    flexDirection: 'row',
    alignItems: 'center',
  },
  rightSide: {
    justifyContent: 'flex-end',
    gap: 4,
  },
  titleWrap: {
    flex: 1,
    alignItems: 'center',
  },
  titleLeft: {
    alignItems: 'flex-start',
    paddingLeft: 4,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 12,
    marginTop: 1,
  },
});
