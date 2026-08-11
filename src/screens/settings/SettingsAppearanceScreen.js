import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { useTheme } from '../../theme/ThemeProvider';
import { setThemeMode, selectThemeMode } from '../../redux/slices/themeSlice';

import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import Icon from '../../components/common/Icon';

const OPTIONS = [
  { key: 'light', label: 'Light', icon: 'sun', description: 'Bright appearance' },
  { key: 'dark', label: 'Dark', icon: 'moon', description: 'Easy on the eyes at night' },
  { key: 'system', label: 'System Default', icon: 'smartphone', description: 'Match your device settings' },
];

export default function SettingsAppearanceScreen() {
  const theme = useTheme();
  const dispatch = useDispatch();
  const mode = useSelector(selectThemeMode);

  return (
    <ScreenContainer>
      <Header title="Appearance" showBack />
      <View style={styles.content}>
        {OPTIONS.map((option) => {
          const active = mode === option.key;
          return (
            <Pressable
              key={option.key}
              onPress={() => dispatch(setThemeMode(option.key))}
              style={[
                styles.card,
                { backgroundColor: theme.colors.card, borderColor: active ? theme.colors.primary : theme.colors.border },
              ]}
            >
              <View style={[styles.iconWrap, { backgroundColor: theme.colors.cardAlt }]}>
                <Icon name={option.icon} size={20} color={theme.colors.primary} />
              </View>
              <View style={{ flex: 1, marginLeft: 14 }}>
                <Text style={[styles.label, { color: theme.colors.text }]}>{option.label}</Text>
                <Text style={[styles.description, { color: theme.colors.textSecondary }]}>{option.description}</Text>
              </View>
              <View
                style={[
                  styles.radio,
                  { borderColor: active ? theme.colors.primary : theme.colors.border },
                ]}
              >
                {active && <View style={[styles.radioDot, { backgroundColor: theme.colors.primary }]} />}
              </View>
            </Pressable>
          );
        })}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1.5,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
  },
  description: {
    fontSize: 12.5,
    marginTop: 2,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
});
