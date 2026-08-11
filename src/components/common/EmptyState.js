import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import Icon from './Icon';
import CustomButton from './CustomButton';

export default function EmptyState({
  icon = 'inbox',
  iconFamily,
  title,
  description,
  actionLabel,
  onAction,
  style,
}) {
  const theme = useTheme();
  return (
    <View style={[styles.container, style]}>
      <View style={[styles.iconWrap, { backgroundColor: theme.colors.cardAlt }]}>
        <Icon name={icon} family={iconFamily} size={34} color={theme.colors.primary} />
      </View>
      {title ? <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text> : null}
      {description ? (
        <Text style={[styles.description, { color: theme.colors.textSecondary }]}>{description}</Text>
      ) : null}
      {actionLabel ? (
        <CustomButton title={actionLabel} onPress={onAction} fullWidth={false} style={styles.action} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 48,
  },
  iconWrap: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 6,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  action: {
    marginTop: 20,
    paddingHorizontal: 28,
  },
});
