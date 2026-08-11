import React from 'react';
import { View, Text, Pressable, Switch, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import Icon from './Icon';

export default function SettingsRow({
  icon,
  iconFamily,
  iconColor,
  label,
  description,
  type = 'nav', // nav | toggle
  value,
  onToggle,
  onPress,
  danger = false,
}) {
  const theme = useTheme();
  const content = (
    <View style={styles.row}>
      {icon ? (
        <View style={[styles.iconWrap, { backgroundColor: danger ? `${theme.colors.error}1A` : theme.colors.cardAlt }]}>
          <Icon name={icon} family={iconFamily} size={17} color={danger ? theme.colors.error : iconColor || theme.colors.primary} />
        </View>
      ) : null}
      <View style={{ flex: 1, marginLeft: icon ? 12 : 0 }}>
        <Text style={[styles.label, { color: danger ? theme.colors.error : theme.colors.text }]}>{label}</Text>
        {description ? <Text style={[styles.description, { color: theme.colors.textSecondary }]}>{description}</Text> : null}
      </View>
      {type === 'toggle' ? (
        <Switch
          value={value}
          onValueChange={onToggle}
          trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
          thumbColor="#fff"
        />
      ) : (
        <Icon name="chevron-right" size={18} color={theme.colors.textSecondary} />
      )}
    </View>
  );

  if (type === 'toggle') return content;

  return (
    <Pressable onPress={onPress} style={({ pressed }) => pressed && { opacity: 0.6 }}>
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  iconWrap: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 15,
    fontWeight: '500',
  },
  description: {
    fontSize: 12,
    marginTop: 2,
  },
});
