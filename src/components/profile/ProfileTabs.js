import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import Icon from '../common/Icon';

const TABS = [
  { key: 'posts', icon: 'grid', family: 'Feather' },
  { key: 'photos', icon: 'image', family: 'Feather' },
  { key: 'saved', icon: 'bookmark', family: 'Feather' },
];

export default function ProfileTabs({ activeTab, onChange }) {
  const theme = useTheme();
  return (
    <View style={[styles.row, { borderColor: theme.colors.divider }]}>
      {TABS.map((tab) => {
        const isActive = tab.key === activeTab;
        return (
          <Pressable
            key={tab.key}
            onPress={() => onChange(tab.key)}
            style={[styles.tab, isActive && { borderBottomColor: theme.colors.primary, borderBottomWidth: 2 }]}
          >
            <Icon name={tab.icon} family={tab.family} size={20} color={isActive ? theme.colors.primary : theme.colors.textSecondary} />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    marginTop: 16,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
  },
});
